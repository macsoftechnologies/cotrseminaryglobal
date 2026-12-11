import { useEffect, useRef } from 'react';

export default function FormFeedback({ feedback }) {
  const ref = useRef(null);

  useEffect(() => {
    if (feedback && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [feedback]);

  if (!feedback) return null;

  const isSuccess = feedback.type === 'success';

  return (
    <div
      ref={ref}
      className={`form-feedback ${feedback.type}`}
      style={{
        display: 'block',
        marginTop: '20px',
        padding: '15px 20px',
        borderRadius: '4px',
        backgroundColor: isSuccess ? '#ecfdf5' : '#fef2f2',
        color: isSuccess ? '#065f46' : '#991b1b',
        border: `1px solid ${isSuccess ? '#a7f3d0' : '#fecaca'}`,
        fontWeight: 500,
      }}
    >
      <i className={`fa fa-${isSuccess ? 'check-circle' : 'exclamation-circle'}`}></i>{' '}
      {feedback.message}
    </div>
  );
}
