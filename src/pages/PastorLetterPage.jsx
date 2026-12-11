import AddressFields from '../components/AddressFields';
import FormFeedback from '../components/FormFeedback';
import useFormSubmit from '../hooks/useFormSubmit';
import usePageTitle from '../hooks/usePageTitle';

const RATINGS = ['Not observed', 'Weak', 'Fair', 'Good', 'Out'];

const SPIRITUAL_MATURITY_FIELDS = [
  { label: 'A.Relationship to Christ', name: 'relChrist[]' },
  { label: 'B.Relationship to spouse/family', name: 'relFamily[]' },
  { label: 'C.Relationship to Church body', name: 'relChurch[]' },
  { label: 'D.Relationship to Community', name: 'relCommunity[]' },
  { label: 'E. Gifts and potentials for ministry', name: 'giftsMinistry[]' },
];

const SUMMARY_OPTIONS = [
  'Highly recommend',
  'Recommended',
  'Recommend with reservation',
  'Do not recommend',
  'Contact me for further information',
];

export default function PastorLetterPage() {
  usePageTitle('Pastor Letter – COTR Seminary');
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
              Pastor Letter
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
                  marginBottom: '12px',
                  borderBottom: '2px solid #0082fa',
                  paddingBottom: '10px',
                }}
              >
                LETTER OF REFERENCE (Pastor) CONFIDENTIAL
              </h2>
              <p
                style={{
                  fontSize: '15px',
                  lineHeight: 1.8,
                  color: '#444444',
                  marginBottom: '25px',
                }}
              >
                The Admission Committee of COTRTS-GO takes very seriously the evaluation that you
                give below. Our primary concern is to admit those deemed by their spiritual mentors
                to be called by God to His Service. We keep your information confidential and ask you
                to send this filled form directly to deancotr@gmail.com
              </p>

              <form onSubmit={handleSubmit}>
                <input type="hidden" name="form_type" value="Pastor Confidential Letter" />

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="form-label" style={{ fontWeight: 700 }}>
                    1.How long have you known the applicant{' '}
                    <span
                      style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                    >
                      (Required)
                    </span>
                  </label>
                  <input type="text" name="knownDuration" className="form-control" required />
                </div>

                <div className="form-group" style={{ marginBottom: '25px' }}>
                  <label className="form-label" style={{ fontWeight: 700 }}>
                    2.How well?
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      gap: '20px',
                      flexWrap: 'wrap',
                      marginTop: '8px',
                    }}
                  >
                    {['Very well', 'Rather well', 'Casually', 'Not well'].map((val) => (
                      <label key={val}>
                        <input type="radio" name="howWell" value={val} /> {val}
                      </label>
                    ))}
                  </div>
                </div>

                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: '#192f59',
                    margin: '30px 0 15px 0',
                    borderTop: '1px solid #e2e8f0',
                    paddingTop: '20px',
                  }}
                >
                  3.Spiritual Maturity: Please check the appropriate box.
                </h3>

                {SPIRITUAL_MATURITY_FIELDS.map((field) => (
                  <div key={field.name} className="form-group" style={{ marginBottom: '20px' }}>
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      {field.label}{' '}
                      <span
                        style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                      >
                        (Required)
                      </span>
                    </label>
                    <div
                      style={{
                        display: 'flex',
                        gap: '18px',
                        flexWrap: 'wrap',
                        marginTop: '6px',
                      }}
                    >
                      {RATINGS.map((rating) => (
                        <label key={rating}>
                          <input type="checkbox" name={field.name} value={rating} /> {rating}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    Remarks{' '}
                    <span
                      style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                    >
                      (Required)
                    </span>
                  </label>
                  <input type="text" name="remarks" className="form-control" required />
                </div>

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="form-label" style={{ fontWeight: 700 }}>
                    4. What do you (or the church) identify as the applicant’s primary qualification
                    for study and ministry?{' '}
                    <span
                      style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                    >
                      (Required)
                    </span>
                  </label>
                  <textarea name="q4" className="form-control" rows="3" required></textarea>
                </div>

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="form-label" style={{ fontWeight: 700 }}>
                    5. How would the applicant respond to an academic training environment such as
                    the one at COTRTS-GOTS?{' '}
                    <span
                      style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                    >
                      (Required)
                    </span>
                  </label>
                  <textarea name="q5" className="form-control" rows="3" required></textarea>
                </div>

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="form-label" style={{ fontWeight: 700 }}>
                    6. What might be the main hindrance to the applicant’s time of study at
                    COTRTS-GO?{' '}
                    <span
                      style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                    >
                      (Required)
                    </span>
                  </label>
                  <textarea name="q6" className="form-control" rows="3" required></textarea>
                </div>

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="form-label" style={{ fontWeight: 700 }}>
                    7. Would you please list reservations you have concerning the applicant{' '}
                    <span
                      style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                    >
                      (Required)
                    </span>
                  </label>
                  <textarea name="q7" className="form-control" rows="3" required></textarea>
                </div>

                <div className="form-group" style={{ marginBottom: '25px' }}>
                  <label className="form-label" style={{ fontWeight: 700 }}>
                    8. Would you happily receive the applicant upon his completion of the course for
                    your pastorate or church staff or prefer him/her as a colleague? If not, Why?{' '}
                    <span
                      style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                    >
                      (Required)
                    </span>
                  </label>
                  <textarea name="q8" className="form-control" rows="3" required></textarea>
                </div>

                <div className="form-group" style={{ marginBottom: '25px' }}>
                  <label className="form-label" style={{ fontWeight: 700 }}>
                    Summery{' '}
                    <span
                      style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                    >
                      (Required)
                    </span>
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      marginTop: '6px',
                    }}
                  >
                    {SUMMARY_OPTIONS.map((opt) => (
                      <label key={opt}>
                        <input type="checkbox" name="summary[]" value={opt} /> {opt}
                      </label>
                    ))}
                  </div>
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
                          name="pastorFirstName"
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
                          name="pastorLastName"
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
                      Position
                    </label>
                    <input type="text" name="position" className="form-control" />
                  </div>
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
                      Church{' '}
                      <span
                        style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}
                      >
                        (Required)
                      </span>
                    </label>
                    <input type="text" name="church" className="form-control" required />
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
                    <input type="tel" name="phone" className="form-control" required />
                  </div>
                </div>

                <AddressFields prefix="pastorAddress_" />

                <div className="form-group" style={{ marginBottom: '25px' }}>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    Email
                  </label>
                  <input type="email" name="email" className="form-control" />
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
