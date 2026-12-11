import usePageTitle from '../hooks/usePageTitle';

export default function InternationalStudentsPage() {
  usePageTitle('INTERNATIONAL STUDENTS – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{ backgroundImage: "url('/assets/images/page-title-apply.jpg')" }}
        >
          <div className="kingster-header-transparent-substitute"></div>
          <div className="kingster-page-title-overlay"></div>
          <div className="kingster-page-title-bottom-gradient"></div>
          <div className="kingster-page-title-container kingster-container">
            <div className="kingster-page-title-content kingster-item-pdlr">
              <h1 className="kingster-page-title" style={{ color: '#ffffff' }}>
                INTERNATIONAL STUDENTS
              </h1>
            </div>
          </div>
        </div>

        <div className="kingster-page-wrapper" id="kingster-page-wrapper">
          <div className="kingster-content-container kingster-container">
            <div className="kingster-content-area kingster-item-pdlr kingster-sidebar-style-none clearfix">
              <p style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '14pt', color: '#ff0000' }}>GO Guidelines for Admission</span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                  COTRTS-GLOBAL ONLINE (COTRTS GO) programs/courses are designed for the busy lay
                  people or serious students of the Bible in active service/ministry. Students have
                  the flexibility to watch lectures, read, and study when they are free from their
                  work/service. There will be fixed dates for each week of the course to keep the
                  learner on track and not lagging.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  Realizing the need to take reliable, efficient theological training beyond the
                  boundaries of its residential campus, COTRTS GO offers a unique opportunity for
                  all Christians to thoroughly learn the Word of God. Instigated with the vision of
                  equipping all God’s people to become mature in Christ and effective in the ministry
                  of the Gospel, COTRTS GO is dedicated to imparting excellent and holistic
                  theological training irrespective of their geographical distance and limitations.
                </span>
              </p>
              <p>
                <span style={{ fontSize: '14pt' }}>
                  <strong>
                    <span style={{ color: '#0000ff' }}>Guidelines for Registration:</span>
                  </strong>
                </span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                   Students should apply online and download the Prospectus from www.
                  cotrgoseminary.com and duly filled application with the supporting documents with
                  attestation by the organizational Head/Pastor should be sent to
                  deancotrgo@gmail.com.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                   The admission committee will screen the application and will communicate the
                  decision to the students.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                   Kindly refer to the eligibility, admission criteria, and registration details in
                  the Prospectus.
                </span>
              </p>
              <p>
                <strong>
                  <span style={{ color: '#0000ff', fontSize: '14pt' }}>DOCUMENTS REQUIRED</span>
                </strong>
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                  1. Transcripts of all your Diplomas, Degrees Duly attested (scanned copy)
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  2. Certificates of all your Diplomas Duly attested (scanned copy)
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  3. One Page Testimony (how you came to Christ, your current activities in the
                  ministry, and your reason for joining theological studies)
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  4. Reference Form (Church) and Mentor Agreement form
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  5. No Objection Certificate (For those who are transferring from one college to
                  another)
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
