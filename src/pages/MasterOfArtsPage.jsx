import DepartmentContactSidebar from '../components/DepartmentContactSidebar';
import MajorsGrid from '../components/MajorsGrid';
import usePageTitle from '../hooks/usePageTitle';

export default function MasterOfArtsPage() {
  usePageTitle('MASTER OF ARTS – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        {/* Top Banner */}
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{
            backgroundImage: "url('/assets/images/Mth.jpg')",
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
              MASTER OF ARTS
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
            style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px' }}
          >
            {/* 2-Column Layout: Main on Left, Sidebar on Right */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
              {/* Main Content */}
              <div style={{ flex: '1 1 650px' }}>
                <p>
                  <span style={{ fontSize: '18px', color: '#0000ff', fontWeight: 700 }}>
                    Master of Arts (Christian Studies) – Prospectus 2026–2027
                  </span>
                </p>

                <p style={{ color: '#000000', marginBottom: '20px' }}>
                  COTRTS Global was initiated to give a specialized theological education for
                  pastors, missionaries, evangelists, Christian workers, professionals, laypeople,
                  and anyone interested in theological training who does not have time and access
                  to the residential program. The goal is to equip the body of Christ for the work
                  of God in their respective context.
                </p>

                <p>
                  <span style={{ color: '#ff0000', fontWeight: 700, fontSize: '18px' }}>
                    Objectives
                  </span>
                </p>
                <p style={{ color: '#000000', marginBottom: '8px' }}>
                  The purpose of this mode of theological education is:
                </p>
                <p style={{ color: '#000000', marginBottom: '20px' }}>
                  ● To give biblical and theological exposure and knowledge to both clergy and
                  laity to be a better witness both in the Church/Mission context and in the
                  market/public space.
                  <br />
                  ● To prepare lay people to be assistants to the full-time Christian workers and
                  in the ministry of the Church, Christian institutions, and Christian
                  organizations.
                  <br />
                  ● To prepare/equip the target group with the knowledge of Holy Scriptures to
                  apply them more relevantly in the contemporary context.
                  <br />● To educate the target group to serve both the church and the society.
                </p>

                <p>
                  <span style={{ color: '#ff0000', fontWeight: 700 }}>Duration and Fee</span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    Master of Arts – 2 ½ years (one subject Rs.6000/=)
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    The language of instruction is English.
                  </span>
                </p>

                <p style={{ marginTop: '16px' }}>
                  <span style={{ color: '#ff0000', fontWeight: 700 }}>Entry requirements:</span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    M.A. – graduates from a recognized degree
                  </span>
                </p>

                <p style={{ marginTop: '25px' }}>
                  <span style={{ color: '#ff0000', fontWeight: 700, fontSize: '18px' }}>
                    Academic Requirements
                  </span>
                </p>

                <p>
                  <span style={{ color: '#0000ff', fontSize: '16px', fontWeight: 700 }}>
                    M.A. – 20 courses
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    – After registration into the program, a student will complete the 40 hours of
                    lectures for each course. The lectures are recorded. Students can access it in
                    their own free time.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – For each lecture, there will be a follow-up assignment, and that needs to be
                    submitted.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – Syllabus, reading materials, and assignments would be provided to the students
                    as a follow-up to do the course.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – The total hour of study per subject is 120. The course would include reading,
                    writing papers, assignments, and each subject will have some ministry
                    components.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – The exam will be an Open Book Exam pattern. Those who fail to acquire 40
                    percent (pass) will have to retake the exam. Those who fail in retake must redo
                    the course.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – Each student should find a mentor (living nearby) with M.Div. qualification (if
                    possible, M.Th.) to discuss the subject matters and ministry/spiritual
                    formation. A qualified and experienced pastor would be more than sufficient
                    with needed theological qualifications.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – To complete the course, students should meet all the course requirements, such
                    as assignments, field reports, and exams.
                  </span>
                </p>

                <p style={{ marginTop: '25px' }}>
                  <span style={{ color: '#ff0000', fontWeight: 700, fontSize: '18px' }}>
                    Admission Process
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    <strong>COTRTS-GO accepts</strong> students of all races, colors, nationalities,
                    ethnic origin, gender, denomination, and statuses without discrimination.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    In keeping with the above philosophy, we give due regard to the following:
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● The applicant must be born-again and baptized Christian, and a member in good
                    standing with their church committed to discipleship.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● The applicant feels the call to God&apos;s service wherever placed in the
                    full-time ministry or secular/marketplace.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● The candidate must be able to do their studies in English.
                  </span>
                </p>

                <p style={{ marginTop: '20px' }}>
                  <span style={{ color: '#0000ff', fontSize: '16px', fontWeight: 700 }}>
                    Documents Required for Admission
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    The duly filled application must be uploaded along with the following:
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● Self-attested copies of all academic records.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● A one full-page (A4 size) testimony in English, in the candidate&apos;s
                    handwriting.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>● Financial undertaking form.</span>
                </p>

                <p style={{ marginTop: '20px' }}>
                  <span style={{ fontSize: '16px', color: '#0000ff', fontWeight: 700 }}>
                    Admission of Transfer Students
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    Following criteria will be observed in admitting transfer students:
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● Required academic qualifications of the course applied.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● Official transcript of the academic performance from the previous institution.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● Recommendation, and Confidential reports, from the Pastor of the local church.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● A special character certificate and &ldquo;No Objection Certificate&rdquo;
                    from the head of the institution last studied.
                  </span>
                </p>

                <p style={{ marginTop: '25px' }}>
                  <span style={{ color: '#ff0000', fontWeight: 700, fontSize: '18px' }}>
                    Uniqueness
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – This program encourages pastors, professionals, Christian workers, and
                    interested laities by equipping them with substantive, academic, and
                    mission-oriented courses to help them engage within the Indian Church more
                    effectively.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    – This is not a correspondence course, relatively equivalent to regular,
                    recognized, and academic degrees.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    – Students will be provided with a compendium (compiled materials from books and
                    articles) and textbooks for each subject that can be downloaded from COTRTS-GO
                    website.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    – Academic activities and the courses are inbuilt, emphasizing spiritual
                    formation, ministry skill development, practical dimension, and mission focus.
                  </span>
                </p>
              </div>

              {/* Right Sidebar */}
              <DepartmentContactSidebar />
            </div>

            <MajorsGrid style={{ marginTop: '50px', paddingTop: '40px', marginBottom: 0 }} />
          </div>
        </div>
      </div>
    </div>
  );
}
