<?php
/**
 * Copy this file to `mail-config.php` on the server (same folder as send-form.php)
 * and set the actual password for info@cotrglobalseminary.org.
 * `mail-config.php` is gitignored so credentials are never committed.
 */
return [
    'smtp_host'   => 'mail.cotrglobalseminary.org',
    'smtp_port'   => 465, // 465 for 'ssl', 587 for 'tls'
    'smtp_secure' => 'ssl',
    'smtp_user'   => 'info@cotrglobalseminary.org',
    'smtp_pass'   => 'YOUR_INFO_EMAIL_PASSWORD',
    'mail_from'   => 'info@cotrglobalseminary.org',
    'mail_to'     => 'drparititus@cotrglobalseminary.org',
];
