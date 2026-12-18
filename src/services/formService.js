const FORM_ENDPOINT = '/api/send-form.php';

export async function submitFormPayload(formElement) {
  const formData = new FormData(formElement);

  const pageTitle = document.title || 'Form Submission';
  const formType =
    pageTitle
      .replace('– COTR Seminary', '')
      .replace('COTR Global Online', '')
      .trim() || 'Website Submission';

  if (!formData.has('_formType')) {
    formData.append('_formType', formType);
  }

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || !data?.ok) {
      return {
        type: 'error',
        message:
          data?.message ||
          'We could not submit your form right now. Please try again or email drparititus@cotrglobalseminary.org.',
      };
    }

    return {
      type: 'success',
      message:
        data.message ||
        'Thank you! Your submission has been received and emailed to drparititus@cotrglobalseminary.org successfully.',
    };
  } catch {
    return {
      type: 'error',
      message:
        'Network error while submitting the form. Please try again or email drparititus@cotrglobalseminary.org.',
    };
  }
}
