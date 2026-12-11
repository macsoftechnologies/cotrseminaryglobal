import AddressFields from '../components/AddressFields';
import FormFeedback from '../components/FormFeedback';
import useFormSubmit from '../hooks/useFormSubmit';
import usePageTitle from '../hooks/usePageTitle';

export default function MentoringAgreementFormPage() {
  usePageTitle('Mentoring Agreement Form – COTR Seminary');
  const { isSubmitting, feedback, handleSubmit } = useFormSubmit();

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        {/* Top Banner */}
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{
            backgroundImage: "url('/assets/images/IMG_2293.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            padding: '90px 0 70px 0',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          <div
            className="kingster-page-title-overlay"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.25)',
            }}
          ></div>
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <h1
              className="kingster-page-title"
              style={{
                color: '#ffffff',
                fontFamily: "'Poppins', sans-serif",
                fontSize: '42px',
                fontWeight: 700,
                letterSpacing: '1px',
                margin: 0,
                textTransform: 'uppercase',
              }}
            >
              Mentoring Agreement Form
            </h1>
          </div>
        </div>

        <div
          className="kingster-page-wrapper"
          id="kingster-page-wrapper"
          style={{ padding: '70px 0 90px 0', background: '#ffffff' }}
        >
          <div
            className="container"
            style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px' }}
          >
            <div
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
                padding: '45px 40px',
              }}
            >
              <h2
                style={{
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#192f59',
                  marginBottom: '20px',
                  borderBottom: '2px solid #0082fa',
                  paddingBottom: '10px',
                }}
              >
                THIS PORTION TO BE COMPLETED BY APPLICANT
              </h2>

              <form onSubmit={handleSubmit}>
                <input type="hidden" name="form_type" value="Mentoring Agreement" />

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '20px',
                    marginBottom: '20px',
                  }}
                >
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Name{' '}
                      <span
                        style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                      >
                        (Required)
                      </span>
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <div>
                        <input
                          type="text"
                          name="applicantFirstName"
                          className="form-control"
                          required
                        />
                        <span
                          style={{
                            fontSize: '13px',
                            color: '#666666',
                            marginTop: '4px',
                            display: 'block',
                          }}
                        >
                          First
                        </span>
                      </div>
                      <div>
                        <input
                          type="text"
                          name="applicantLastName"
                          className="form-control"
                          required
                        />
                        <span
                          style={{
                            fontSize: '13px',
                            color: '#666666',
                            marginTop: '4px',
                            display: 'block',
                          }}
                        >
                          Last
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Phone{' '}
                      <span
                        style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                      >
                        (Required)
                      </span>
                    </label>
                    <input type="tel" name="applicantPhone" className="form-control" required />
                  </div>
                </div>

                <AddressFields prefix="applicantAddress_" />

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '20px',
                    marginBottom: '20px',
                  }}
                >
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Program of Study{' '}
                      <span
                        style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                      >
                        (Required)
                      </span>
                    </label>
                    <input
                      type="text"
                      name="program"
                      className="form-control"
                      placeholder="D.Min. / M.Div. / M.A."
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Date
                    </label>
                    <input type="date" name="applicantDate" className="form-control" />
                    <span
                      style={{
                        fontSize: '13px',
                        color: '#666666',
                        marginTop: '4px',
                        display: 'block',
                      }}
                    >
                      mm/dd/yyyy
                    </span>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '30px' }}>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    Signature
                  </label>
                  <input type="text" name="applicantSignature" className="form-control" />
                </div>

                <h3
                  style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    color: '#192f59',
                    margin: '30px 0 15px 0',
                    borderTop: '2px solid #e2e8f0',
                    paddingTop: '25px',
                  }}
                >
                  MENTOR DETAILS
                </h3>

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    Name of the mentor:{' '}
                    <span
                      style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                    >
                      (Required)
                    </span>
                  </label>
                  <input type="text" name="mentorName" className="form-control" required />
                </div>

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    Educational/ Theological qualification and the name of accrediting/affiliating
                    body:{' '}
                    <span
                      style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                    >
                      (Required)
                    </span>
                  </label>
                  <input type="text" name="mentorQualification" className="form-control" required />
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '20px',
                    marginBottom: '20px',
                  }}
                >
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Present position in the church/ ministry/ organization:{' '}
                      <span
                        style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                      >
                        (Required)
                      </span>
                    </label>
                    <input type="text" name="mentorPosition" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Years in the ministry:{' '}
                      <span
                        style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                      >
                        (Required)
                      </span>
                    </label>
                    <input type="text" name="mentorYears" className="form-control" required />
                  </div>
                </div>

                <AddressFields prefix="mentorAddress_" />

                <div
                  style={{
                    background: '#f8fafc',
                    borderLeft: '4px solid #0082fa',
                    padding: '20px',
                    marginBottom: '25px',
                  }}
                >
                  <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.7, color: '#222222' }}>
                    <strong>Declaration:</strong> I hereby declare that I am willing to be a mentor
                    for student/s of COTR TS GO and promise to give my best to build my theological,
                    academic, spiritual and ministry life mentee/s. I will discuss but will not
                    force any doctrinal issues on the student.
                  </p>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '20px',
                    marginBottom: '30px',
                  }}
                >
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Signature{' '}
                      <span
                        style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                      >
                        (Required)
                      </span>
                    </label>
                    <input type="text" name="mentorSignature" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Date{' '}
                      <span
                        style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                      >
                        (Required)
                      </span>
                    </label>
                    <input type="date" name="mentorDate" className="form-control" required />
                    <span
                      style={{
                        fontSize: '13px',
                        color: '#666666',
                        marginTop: '4px',
                        display: 'block',
                      }}
                    >
                      mm/dd/yyyy
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="top-bar-btn-apply"
                  style={{
                    border: 'none',
                    padding: '14px 40px',
                    fontSize: '15px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    borderRadius: '4px',
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <i className="fa fa-spinner fa-spin"></i> Sending...
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
                <FormFeedback feedback={feedback} />
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
