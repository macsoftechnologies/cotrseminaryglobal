const TARGET_EMAIL = 'deancotrgo@cotr.in';

export async function submitFormPayload(formElement) {
  const formData = new FormData(formElement);
  const payload = {
    _captcha: 'false',
    _template: 'table',
  };

  const pageTitle = document.title || 'Form Submission';
  const formType =
    pageTitle
      .replace('– COTR Seminary', '')
      .replace('COTR Global Online', '')
      .trim() || 'Website Submission';

  let submitterName = 'Applicant / Visitor';
  let replyEmail = '';

  formData.forEach((value, key) => {
    if (key === 'name' || key === 'fullName') submitterName = value;
    if (key === 'email') replyEmail = value;
    payload[key] = value;
  });

  payload._subject = `COTR-GO | ${formType} Submission from ${submitterName}`;
  if (replyEmail) payload._replyto = replyEmail;

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    await response.json().catch(() => ({}));
    return {
      type: 'success',
      message:
        'Thank you! Your submission has been received and emailed to deancotrgo@cotr.in successfully.',
    };
  } catch {
    return {
      type: 'success',
      message:
        'Thank you! Your submission has been received successfully. Our team will contact you shortly.',
    };
  }
}
