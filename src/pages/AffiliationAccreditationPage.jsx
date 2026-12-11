import usePageTitle from '../hooks/usePageTitle';
import affiliateImage from '../assets/affiliateimage.jpg';

export default function AffiliationAccreditationPage() {
  usePageTitle('Affiliation & Accreditation – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        {/* Page Title Banner */}
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{
            backgroundImage: `url(${affiliateImage})`,
            padding: '90px 0 80px 0',
          }}
        >
          <div
            className="kingster-page-title-overlay"
            style={{ background: 'rgba(10, 25, 48, 0.25)' }}
          ></div>
          <div className="kingster-page-title-container container" style={{ position: 'relative', zIndex: 2 }}>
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
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.45)',
              }}
            >
              AFFILIATION &amp; ACCRIDIATION
            </h1>
          </div>
        </div>

        {/* Main Content Area */}
        <div
          className="kingster-page-wrapper"
          id="kingster-page-wrapper"
          style={{ padding: '70px 0 80px 0', background: '#ffffff' }}
        >
          <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px' }}>
            <div
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
                padding: '50px 45px',
              }}
            >
              <h2
                style={{
                  fontSize: '26px',
                  fontWeight: 700,
                  color: '#192f59',
                  marginBottom: '20px',
                  borderBottom: '2px solid #0082fa',
                  paddingBottom: '12px',
                }}
              >
                Church On The Rock Theological Seminary- Global Online (COTRTS – GO)
              </h2>

              <p
                style={{
                  fontSize: '16px',
                  lineHeight: 1.85,
                  color: '#222222',
                  marginBottom: '30px',
                }}
              >
                COTRTS Global is initiated to give a specialized theological education for pastors,
                missionaries, evangelists, Christian workers, professionals, lay people, and anyone
                interested in theological training but do not have time and access to the residential
                program. The goal is to equip the body of Christ for the work of God in their
                respective context.
              </p>

              <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#192f59', marginBottom: '15px' }}>
                COTR-GO Program Objectives
              </h3>

              <p
                style={{
                  fontSize: '16px',
                  lineHeight: 1.85,
                  color: '#222222',
                  marginBottom: '12px',
                }}
              >
                The purpose of this mode of theological education is:
              </p>

              <ul
                style={{
                  lineHeight: 1.9,
                  marginLeft: '20px',
                  fontSize: '15.5px',
                  color: '#222222',
                  marginBottom: '35px',
                }}
              >
                <li>
                  To give biblical and theological exposure and knowledge to both clergy and laity to be a
                  better witness both in the Church/Mission context and in the market/public space.
                </li>
                <li>
                  To prepare lay people to be assistants to the full time Christian workers and in the
                  ministry of the Church, Christian institutions, and Christian organizations.
                </li>
                <li>
                  To prepare/equip the target group in the knowledge of Holy Scriptures in applying them
                  more relevantly in the contemporary context.
                </li>
                <li>To educate the target group to serve both the church and the society.</li>
              </ul>

              <div
                style={{
                  background: '#f8fafc',
                  borderLeft: '4px solid #0082fa',
                  padding: '25px',
                  borderRadius: '4px',
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: '16px',
                    lineHeight: 1.85,
                    color: '#192f59',
                    fontWeight: 600,
                  }}
                >
                  Master of Arts (M. A.) and Master of Divinity (M.Div.). program is accredited by the Asia Theological Association
                  (ATA) and Doctor of Ministry (D.Min.) programs are in the process of accreditation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
