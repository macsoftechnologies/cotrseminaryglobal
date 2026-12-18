<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

// Optional external config file (not tracked in git): public/api/mail-config.php
$configFile = __DIR__ . '/mail-config.php';
$externalConfig = is_file($configFile) ? (require $configFile) : [];
if (!is_array($externalConfig)) {
    $externalConfig = [];
}

$config = array_merge([
    'smtp_host'      => 'mail.cotrglobalseminary.org',
    'smtp_port'      => 465, // 465 for 'ssl', 587 for 'tls' (STARTTLS)
    'smtp_secure'    => 'ssl', // 'ssl' or 'tls'
    'smtp_user'      => 'info@cotrglobalseminary.org',
    'smtp_pass'      => 'U%6#Kj39juDGdIos',
    'mail_from'      => 'info@cotrglobalseminary.org',
    'mail_from_name' => 'COTR Global Seminary',
    'mail_to'        => 'drparititus@cotrglobalseminary.org',
    'max_file_bytes' => 8 * 1024 * 1024,  // 8 MB per file
    'max_total_bytes'=> 25 * 1024 * 1024, // 25 MB total attachments
], $externalConfig);

if ($config['smtp_pass'] === '') {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'message' => 'Mail server password is not configured yet. Please set smtp_pass in api/mail-config.php or api/send-form.php.',
    ]);
    exit;
}

// Parse fields from multipart/form-data or JSON
$fields = $_POST;
if (empty($fields)) {
    $raw = file_get_contents('php://input');
    $decoded = json_decode((string)$raw, true);
    if (is_array($decoded)) {
        $fields = $decoded;
    }
}

$formType = trim((string)($fields['_formType'] ?? $fields['form_type'] ?? 'Website Submission'));
unset($fields['_formType']);

// Extract submitter name & reply-to email across different form field names
$submitterName = 'Applicant / Visitor';
foreach (['fullName', 'name', 'firstName', 'studentName', 'pastorName', 'mentorName'] as $nameKey) {
    if (!empty($fields[$nameKey]) && is_string($fields[$nameKey])) {
        $submitterName = trim($fields[$nameKey]);
        break;
    }
}
if ($submitterName === 'Applicant / Visitor' && !empty($fields['firstName'])) {
    $submitterName = trim((string)$fields['firstName'] . ' ' . (string)($fields['lastName'] ?? ''));
}

$replyEmail = '';
foreach (['email', 'applicantEmail', 'studentEmail', 'pastorEmail', 'mentorEmail'] as $emailKey) {
    if (!empty($fields[$emailKey]) && is_string($fields[$emailKey])) {
        $candidate = trim($fields[$emailKey]);
        if (filter_var($candidate, FILTER_VALIDATE_EMAIL)) {
            $replyEmail = $candidate;
            break;
        }
    }
}
if ($replyEmail === '') {
    foreach ($fields as $k => $v) {
        if (is_string($v) && stripos((string)$k, 'email') !== false && filter_var(trim($v), FILTER_VALIDATE_EMAIL)) {
            $replyEmail = trim($v);
            break;
        }
    }
}

// Collect uploaded files
$attachments = [];
$totalAttachmentBytes = 0;

$addUploadedFile = static function (array $file) use (&$attachments, &$totalAttachmentBytes, $config): void {
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) {
        return;
    }
    if (($file['error'] ?? UPLOAD_ERR_OK) !== UPLOAD_ERR_OK) {
        throw new RuntimeException('File upload failed for ' . ($file['name'] ?? 'attachment') . ' (code ' . $file['error'] . ').');
    }
    $size = (int)($file['size'] ?? 0);
    if ($size > $config['max_file_bytes']) {
        throw new RuntimeException('File "' . ($file['name'] ?? 'attachment') . '" exceeds the 8 MB limit.');
    }
    $totalAttachmentBytes += $size;
    if ($totalAttachmentBytes > $config['max_total_bytes']) {
        throw new RuntimeException('Total attachment size exceeds 25 MB.');
    }
    $tmp = (string)($file['tmp_name'] ?? '');
    if ($tmp === '' || !is_uploaded_file($tmp)) {
        return;
    }
    $content = file_get_contents($tmp);
    if ($content === false) {
        throw new RuntimeException('Unable to read uploaded file "' . ($file['name'] ?? 'attachment') . '".');
    }
    $attachments[] = [
        'name' => basename((string)($file['name'] ?? 'attachment.bin')),
        'type' => (string)($file['type'] ?: 'application/octet-stream'),
        'data' => $content,
    ];
};

try {
    foreach ($_FILES as $fileGroup) {
        if (!isset($fileGroup['name'])) {
            continue;
        }
        if (is_array($fileGroup['name'])) {
            $count = count($fileGroup['name']);
            for ($i = 0; $i < $count; $i++) {
                $addUploadedFile([
                    'name'     => $fileGroup['name'][$i] ?? '',
                    'type'     => $fileGroup['type'][$i] ?? 'application/octet-stream',
                    'tmp_name' => $fileGroup['tmp_name'][$i] ?? '',
                    'error'    => $fileGroup['error'][$i] ?? UPLOAD_ERR_NO_FILE,
                    'size'     => $fileGroup['size'][$i] ?? 0,
                ]);
            }
        } else {
            $addUploadedFile($fileGroup);
        }
    }
} catch (RuntimeException $e) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => $e->getMessage()]);
    exit;
}

// Build HTML & plain-text email body
$rowsHtml = '';
$rowsText = '';
foreach ($fields as $key => $value) {
    if (is_array($value)) {
        $valueStr = implode(', ', array_map(static fn($v) => (string)$v, $value));
    } else {
        $valueStr = (string)$value;
    }
    $valueStr = trim($valueStr);
    if ($valueStr === '') {
        continue;
    }
    $label = ucwords(str_replace(['_', '-'], ' ', (string)$key));
    $rowsText .= "{$label}: {$valueStr}\n";
    $rowsHtml .= '<tr>'
        . '<td style="padding:10px 14px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;color:#1e293b;width:34%;vertical-align:top;">'
        . htmlspecialchars($label, ENT_QUOTES, 'UTF-8')
        . '</td>'
        . '<td style="padding:10px 14px;border:1px solid #e2e8f0;color:#334155;vertical-align:top;">'
        . nl2br(htmlspecialchars($valueStr, ENT_QUOTES, 'UTF-8'))
        . '</td>'
        . '</tr>';
}

if ($rowsHtml === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'No form data was submitted.']);
    exit;
}

$subject = 'COTR-GO | ' . $formType . ' Submission from ' . $submitterName;
$plainBody = $subject . "\n"
    . 'Submitted via cotrglobalseminary.org on ' . date('Y-m-d H:i:s T') . "\n"
    . str_repeat('-', 50) . "\n"
    . $rowsText;

$htmlBody = '<!DOCTYPE html><html><body style="font-family:Arial,Helvetica,sans-serif;background:#f1f5f9;padding:24px;">'
    . '<div style="max-width:720px;margin:0 auto;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e2e8f0;">'
    . '<div style="background:#0f172a;color:#ffffff;padding:18px 24px;">'
    . '<h2 style="margin:0;font-size:18px;">' . htmlspecialchars($subject, ENT_QUOTES, 'UTF-8') . '</h2>'
    . '<p style="margin:6px 0 0;font-size:13px;color:#cbd5e1;">Submitted via cotrglobalseminary.org on ' . date('Y-m-d H:i:s T') . '</p>'
    . '</div>'
    . '<div style="padding:20px 24px;">'
    . '<table style="width:100%;border-collapse:collapse;font-size:14px;">' . $rowsHtml . '</table>'
    . '</div>'
    . '</div></body></html>';

// Build MIME message
$boundaryMixed = '==MIXED_' . bin2hex(random_bytes(12));
$boundaryAlt = '==ALT_' . bin2hex(random_bytes(12));
$headers = [
    'Date: ' . date('r'),
    'Message-ID: <' . bin2hex(random_bytes(12)) . '@cotrglobalseminary.org>',
    'From: ' . encodeHeader($config['mail_from_name']) . ' <' . $config['mail_from'] . '>',
    'To: <' . $config['mail_to'] . '>',
    'Subject: ' . encodeHeader($subject),
    'MIME-Version: 1.0',
];
if ($replyEmail !== '') {
    $headers[] = 'Reply-To: ' . $replyEmail;
}

$altBody = "--{$boundaryAlt}\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: quoted-printable\r\n\r\n"
    . quoted_printable_encode($plainBody) . "\r\n\r\n"
    . "--{$boundaryAlt}\r\n"
    . "Content-Type: text/html; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: quoted-printable\r\n\r\n"
    . quoted_printable_encode($htmlBody) . "\r\n\r\n"
    . "--{$boundaryAlt}--\r\n";

if (empty($attachments)) {
    $headers[] = 'Content-Type: multipart/alternative; boundary="' . $boundaryAlt . '"';
    $body = $altBody;
} else {
    $headers[] = 'Content-Type: multipart/mixed; boundary="' . $boundaryMixed . '"';
    $parts = [];
    $parts[] = "--{$boundaryMixed}\r\n"
        . 'Content-Type: multipart/alternative; boundary="' . $boundaryAlt . "\"\r\n\r\n"
        . $altBody;

    foreach ($attachments as $att) {
        $safeName = str_replace(['"', "\r", "\n"], '', $att['name']);
        $parts[] = "--{$boundaryMixed}\r\n"
            . "Content-Type: {$att['type']}; name=\"{$safeName}\"\r\n"
            . "Content-Transfer-Encoding: base64\r\n"
            . "Content-Disposition: attachment; filename=\"{$safeName}\"\r\n\r\n"
            . chunk_split(base64_encode($att['data']));
    }
    $parts[] = "--{$boundaryMixed}--\r\n";
    $body = implode("\r\n", $parts);
}

$rawMessage = implode("\r\n", $headers) . "\r\n\r\n" . $body;

try {
    sendSmtpMail($config, $rawMessage);
    echo json_encode([
        'ok' => true,
        'message' => 'Thank you! Your submission has been received and emailed to ' . $config['mail_to'] . ' successfully.',
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'message' => 'Unable to send email right now. Please try again later or contact ' . $config['mail_to'] . '.',
        'error' => $e->getMessage(),
    ]);
}

function encodeHeader(string $text): string
{
    $clean = trim(str_replace(["\r", "\n"], ' ', $text));
    if (preg_match('/[^\x20-\x7E]/', $clean)) {
        return '=?UTF-8?B?' . base64_encode($clean) . '?=';
    }
    return $clean;
}

function sendSmtpMail(array $config, string $rawMessage): void
{
    $host = (string)$config['smtp_host'];
    $port = (int)$config['smtp_port'];
    $secure = strtolower((string)$config['smtp_secure']);
    $transport = ($secure === 'ssl') ? "ssl://{$host}:{$port}" : "tcp://{$host}:{$port}";

    $ctx = stream_context_create([
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true,
        ],
    ]);

    $phpError = '';
    set_error_handler(static function (int $severity, string $message) use (&$phpError): bool {
        $phpError .= ($phpError !== '' ? ' | ' : '') . $message;
        return true;
    });
    $socket = stream_socket_client($transport, $errno, $errstr, 20, STREAM_CLIENT_CONNECT, $ctx);
    restore_error_handler();

    if (!$socket) {
        $detail = trim($errstr) !== '' ? $errstr : $phpError;
        throw new RuntimeException("SMTP connection failed ({$transport}): {$detail} ({$errno})");
    }
    stream_set_timeout($socket, 20);

    try {
        smtpExpect($socket, [220]);
        $ehloHost = $_SERVER['SERVER_NAME'] ?? 'cotrglobalseminary.org';
        smtpCommand($socket, "EHLO {$ehloHost}", [250]);

        if ($secure === 'tls') {
            smtpCommand($socket, 'STARTTLS', [220]);
            if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('Failed to enable TLS encryption.');
            }
            smtpCommand($socket, "EHLO {$ehloHost}", [250]);
        }

        smtpCommand($socket, 'AUTH LOGIN', [334]);
        smtpCommand($socket, base64_encode((string)$config['smtp_user']), [334]);
        smtpCommand($socket, base64_encode((string)$config['smtp_pass']), [235]);

        smtpCommand($socket, 'MAIL FROM:<' . $config['mail_from'] . '>', [250]);
        smtpCommand($socket, 'RCPT TO:<' . $config['mail_to'] . '>', [250, 251]);
        smtpCommand($socket, 'DATA', [354]);

        // Dot-stuff lines beginning with a period per RFC 5321
        $normalized = str_replace(["\r\n", "\r"], "\n", $rawMessage);
        $normalized = str_replace("\n.", "\n..", $normalized);
        $wireData = str_replace("\n", "\r\n", $normalized) . "\r\n.\r\n";

        fwrite($socket, $wireData);
        smtpExpect($socket, [250]);
        smtpCommand($socket, 'QUIT', [221]);
    } finally {
        fclose($socket);
    }
}

function smtpCommand($socket, string $command, array $expectedCodes): string
{
    fwrite($socket, $command . "\r\n");
    return smtpExpect($socket, $expectedCodes);
}

function smtpExpect($socket, array $expectedCodes): string
{
    $response = '';
    while (($line = fgets($socket, 515)) !== false) {
        $response .= $line;
        if (strlen($line) >= 4 && $line[3] === ' ') {
            break;
        }
    }
    if ($response === '') {
        throw new RuntimeException('Empty response from SMTP server.');
    }
    $code = (int)substr($response, 0, 3);
    if (!in_array($code, $expectedCodes, true)) {
        throw new RuntimeException('SMTP error: ' . trim($response));
    }
    return $response;
}
