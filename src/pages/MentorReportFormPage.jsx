import FormFeedback from '../components/FormFeedback';
import useFormSubmit from '../hooks/useFormSubmit';
import usePageTitle from '../hooks/usePageTitle';

const EVALUATION_ROWS = [
  { label: 'Completion of study Material – reading and writing', key: 'comp' },
  { label: 'Discussion about Issues involved in the study', key: 'disc' },
  { label: 'Discussion about the involvement in the ministry', key: 'min' },
];

const GRADES = [
  '5 – Excellent',
  '4 – Good',
  '3 – Satisfactory',
  '2 – Below average',
  '1 – Very Poor',
];

export default function MentorReportFormPage() {
  usePageTitle('Mentor report – COTR Seminary');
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
              Mentor report
            </h1>
          </div>
        </div>

        {/* Page Content */}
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
              <div
                style={{
                  marginBottom: '30px',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '20px',
                }}
              >
                <h2
                  style={{
                    fontSize: '22px',
                    fontWeight: 700,
                    color: '#192f59',
                    lineHeight: 1.4,
                    marginBottom: '12px',
                  }}
                >
                  CHURCH ON THE ROCK THEOLOGICAL SEMINARY Global Online (COTR TS GO) Master of
                  Divinity/Master of Arts/Doctorate of Ministry MENTORS REPORT FORM
                </h2>
                <p
                  style={{
                    fontSize: '16px',
                    color: '#334155',
                    lineHeight: 1.6,
                    fontWeight: 600,
                    margin: 0,
                  }}
                >
                  This form is to be filled by the mentor at the end of each meeting, and after the
                  third meeting, the mentor can fill the columns online
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <input type="hidden" name="form_type" value="Mentor Report" />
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
                      Name <span style={{ color: '#e11d48' }}>(Required)</span>
                    </label>
                    <input type="text" name="name" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Registration No. <span style={{ color: '#e11d48' }}>(Required)</span>
                    </label>
                    <input type="text" name="regNo" className="form-control" required />
                  </div>
                </div>

                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 700,
                    color: '#192f59',
                    margin: '25px 0 15px 0',
                  }}
                >
                  Subjects being studied during this semester (list all four/five – only the first
                  semester):
                </h3>

                <div style={{ overflowX: 'auto', marginBottom: '25px' }}>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      textAlign: 'left',
                      fontSize: '14px',
                    }}
                  >
                    <thead>
                      <tr style={{ background: '#192f59', color: '#ffffff' }}>
                        <th style={{ padding: '12px', border: '1px solid #cbd5e1' }}>
                          Evaluation Area
                        </th>
                        <th
                          style={{
                            padding: '12px',
                            border: '1px solid #cbd5e1',
                            textAlign: 'center',
                          }}
                        >
                          1st Meeting
                          <br />
                          (Grade out of 5)
                        </th>
                        <th
                          style={{
                            padding: '12px',
                            border: '1px solid #cbd5e1',
                            textAlign: 'center',
                          }}
                        >
                          2nd Meeting
                          <br />
                          (Grade out of 5)
                        </th>
                        <th
                          style={{
                            padding: '12px',
                            border: '1px solid #cbd5e1',
                            textAlign: 'center',
                          }}
                        >
                          3rd Meeting
                          <br />
                          (Grade out of 5)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {EVALUATION_ROWS.map((row) => (
                        <tr key={row.key}>
                          <td
                            style={{
                              padding: '10px',
                              border: '1px solid #e2e8f0',
                              fontWeight: 600,
                            }}
                          >
                            {row.label}
                          </td>
                          {[1, 2, 3].map((m) => (
                            <td
                              key={m}
                              style={{
                                padding: '10px',
                                border: '1px solid #e2e8f0',
                                textAlign: 'center',
                              }}
                            >
                              <input
                                type="text"
                                name={`m${m}_${row.key}`}
                                style={{ width: '60px', textAlign: 'center' }}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="form-group" style={{ marginBottom: '25px' }}>
                  <label className="form-label" style={{ fontWeight: 700 }}>
                    Grade <span style={{ color: '#e11d48' }}>(Required)</span>
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      gap: '18px',
                      flexWrap: 'wrap',
                      marginTop: '6px',
                    }}
                  >
                    {GRADES.map((grade) => (
                      <label key={grade}>
                        <input type="radio" name="overallGrade" value={grade} /> {grade}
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
                      Mentor Name <span style={{ color: '#e11d48' }}>(Required)</span>
                    </label>
                    <input type="text" name="mentorName" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Designation
                    </label>
                    <input type="text" name="designation" className="form-control" />
                  </div>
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
                      Signature
                    </label>
                    <input type="text" name="signature" className="form-control" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Date <span style={{ color: '#e11d48' }}>(Required)</span>
                    </label>
                    <input type="date" name="date" className="form-control" required />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="top-bar-btn-apply"
                  style={{
                    border: 'none',
                    padding: '14px 35px',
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
