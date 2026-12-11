import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

export default function AdmissionProcessPage() {
  usePageTitle('ADMISSION PROCESS – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        {/* Top Banner */}
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{
            backgroundImage: "url('/assets/images/page-title-apply.jpg')",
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
              background: 'rgba(0,0,0,0.5)',
            }}
          ></div>
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div
              className="kingster-page-caption"
              style={{ fontSize: '1.1rem', color: '#cca43b', fontWeight: 600, marginBottom: '8px' }}
            >
              Apply for Admission
            </div>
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
              ADMISSION PROCESS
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
            style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px' }}
          >
            <div style={{ maxWidth: '850px', margin: '0 auto' }}>
              <h2
                style={{
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#192f59',
                  marginBottom: '15px',
                }}
              >
                Detail About Admission Process
              </h2>
              <div
                style={{
                  width: '50px',
                  height: '4px',
                  backgroundColor: '#0082fa',
                  marginBottom: '25px',
                }}
              ></div>

              <p
                style={{
                  fontSize: '16px',
                  lineHeight: 1.85,
                  color: '#222222',
                  marginBottom: '20px',
                }}
              >
                COTRTS-GO accepts students of all race, color, nationality, ethnic origin, gender,
                denomination and status without any discrimination.
                <br />
                In keeping with the above philosophy, we give due regard to the following:
              </p>

              <ul
                style={{
                  lineHeight: 1.85,
                  marginLeft: '20px',
                  fontSize: '15.5px',
                  color: '#222222',
                  marginBottom: '30px',
                }}
              >
                <li>
                  ● The applicant must be a born again and baptized Christian and a member in good
                  standing with his/her church with a commitment to discipleship.
                </li>
                <li>
                  ● The applicant feel the call to God’s service wherever they are placed in the
                  full time ministry or secular/market place.
                </li>
                <li>● The candidate must be able to do his/her studies in the English.</li>
              </ul>

              <h3
                style={{
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#192f59',
                  marginBottom: '15px',
                }}
              >
                Documents Required for Admission
              </h3>
              <p
                style={{
                  fontSize: '15.5px',
                  lineHeight: 1.85,
                  color: '#222222',
                  marginBottom: '10px',
                }}
              >
                The duly filled application must be uploaded along with the followings:
              </p>
              <ul
                style={{
                  lineHeight: 1.85,
                  marginLeft: '20px',
                  fontSize: '15.5px',
                  color: '#222222',
                  marginBottom: '30px',
                }}
              >
                <li>● Self – attested copies of all academic records.</li>
                <li>
                  ● A one full-page (A4 size) testimony in English, in candidates own handwriting.
                </li>
                <li>● Financial undertaking form.</li>
              </ul>

              <h3
                style={{
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#192f59',
                  marginBottom: '15px',
                }}
              >
                Admission of Transfer Students
              </h3>
              <p
                style={{
                  fontSize: '15.5px',
                  lineHeight: 1.85,
                  color: '#222222',
                  marginBottom: '10px',
                }}
              >
                Following criteria will be observed in admitting transfer students:
              </p>
              <ul
                style={{
                  lineHeight: 1.85,
                  marginLeft: '20px',
                  fontSize: '15.5px',
                  color: '#222222',
                  marginBottom: '40px',
                }}
              >
                <li>● Required academic qualifications pertaining to the course applied.</li>
                <li>● Official transcript of the academic performance from the previous institution.</li>
                <li>● Recommendation, and Confidential reports, from the Pastor of the local church.</li>
                <li>
                  ● A special character certificate and “No Objection Certificate” from the head of
                  the institution last studied.
                </li>
              </ul>

              <div style={{ textAlign: 'center' }}>
                <Link
                  to="/apply-online"
                  className="top-bar-btn-apply"
                  style={{
                    display: 'inline-block',
                    padding: '15px 40px',
                    fontSize: '16px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    borderRadius: '4px',
                  }}
                >
                  APPLY ONLINE NOW
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
