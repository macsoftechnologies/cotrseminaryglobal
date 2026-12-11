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
              background: 'rgba(0,0,0,0.5)',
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
                    Master of Arts – 2 ½ years
                  </span>
                </p>

                <p>
                  <span style={{ color: '#ff0000', fontWeight: 700 }}>Target Group</span>
                </p>
                <p style={{ color: '#000000', marginBottom: '20px' }}>
                  Pastors, missionaries, evangelists, professionals any Christian workers, laity and
                  working people interested in theological studies.
                </p>

                <p>
                  <span style={{ color: '#ff0000', fontWeight: 700 }}>Entry requirements:</span>
                  <br />
                  <span style={{ color: '#000000' }}>graduates from recognized degree</span>
                </p>

                <p style={{ marginTop: '25px' }}>
                  <span style={{ color: '#ff0000', fontWeight: 700, fontSize: '18px' }}>
                    Academic Requirements
                  </span>
                </p>

                <p>
                  <span style={{ color: '#0000ff', fontSize: '16px', fontWeight: 700 }}>
                    M.A. – 20 Courses
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    – A student after registration into the program will complete the 20 hours of
                    lectures for each course. The lectures are recorded. Students can access at
                    their own free time.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – For each lecture, there will be a follow up assignment and that need to be
                    submitted.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – Syllabus, reading materials and assignments would be provided to the students
                    as a follow up to do the course.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – The total hour of study per subject is 120 for M. Div. and 90 for B. Th. The
                    course would include reading, writing papers, assignments and each subject will
                    have some ministry components.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – The exam will be Open Book Exam pattern. Those who fail to acquire 40 percent
                    (pass) will have to retake the exam. Those who fail in retake must redo the
                    course.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – Each student should find a mentor (living nearby) with M.Div. qualification (if
                    possible M.Th.) to discuss the subject matters and ministry/spiritual formation.
                    A qualified and experienced pastor would be more than sufficient with needed
                    theological qualification.
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – Student should complete all the course requirements such as assignments, field
                    reports and exams to complete the course.
                  </span>
                </p>

                <p style={{ marginTop: '25px' }}>
                  <span style={{ color: '#ff0000', fontWeight: 700, fontSize: '18px' }}>
                    Admission Process
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    <strong>COTRTS-GO accepts</strong> students of all race, color, nationality,
                    ethnic origin, gender, denomination and status without any discrimination.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    In keeping with the above philosophy, we give due regard to the following:
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● The applicant must be a born again and baptized Christian and a member in good
                    standing with his/her church with a commitment to discipleship.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● The applicant feel the call to God’s service wherever they are placed in the
                    full time ministry or secular/market place.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● The candidate must be able to do his/her studies in the English.
                  </span>
                </p>

                <p style={{ marginTop: '20px' }}>
                  <span style={{ color: '#0000ff', fontSize: '16px', fontWeight: 700 }}>
                    Documents Required for Admission
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    The duly filled application must be uploaded along with the followings:
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● Self – attested copies of all academic records.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    ● A one full-page (A4 size) testimony in English, in candidates own handwriting.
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
                    ● Required academic qualifications pertaining to the course applied.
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
                    ● A special character certificate and “No Objection Certificate” from the head
                    of the institution last studied.
                  </span>
                </p>

                <p style={{ marginTop: '25px' }}>
                  <span style={{ color: '#ff0000', fontWeight: 700, fontSize: '18px' }}>
                    Uniqueness
                  </span>
                </p>

                <p>
                  <span style={{ color: '#000000' }}>
                    – This program is to encourage pastors, professionals, Christian workers and
                    interested laities by equipping them with a substantiate, academic as well as
                    mission-oriented courses so that it will help them to engage within the Indian
                    Church more effectively.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    – This is not a correspondence course, rather equivalent to regular, recognized,
                    and academic degrees.
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    – Students will be provided with a compendium (compiled materials from books and
                    articles) and textbooks for each subject that can be downloaded from COTRTS- GO
                    web site
                  </span>
                  <br />
                  <span style={{ color: '#000000' }}>
                    – Academic activities and the courses are inbuilt with special emphasis on
                    Spiritual formation, ministry skill development, practical dimension and mission
                    focus.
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
