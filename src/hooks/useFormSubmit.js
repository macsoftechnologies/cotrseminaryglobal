import { useState } from 'react';
import { submitFormPayload } from '../services/formService';

export default function useFormSubmit() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const result = await submitFormPayload(form);
      setFeedback(result);
      if (result.type === 'success') {
        form.reset();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return { isSubmitting, feedback, handleSubmit };
}
