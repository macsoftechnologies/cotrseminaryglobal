import DepartmentContactSidebar from '../components/DepartmentContactSidebar';
import usePageTitle from '../hooks/usePageTitle';

const PEDAGOGY_POINTS = [
  'Faculty members will be available through ZOOM/ face time/ WhatsApp groups to guide the students. Further, courses will have PowerPoint presentations, short videos, or lectures by scholars and a handout/quiz for every lesson to ensure and enrich the learning.',
  'The faculty members shall carry out course development, and the video lectures are recorded in the seminary media center. The resource team meets in zoom for guidelines in recording the lectures and takes necessary actions to process the course development. These video lectures with course syllabus and requirements are uploaded to our website and made available to the students upon registration to the course. The development team functions together by periodically meeting for review and necessary follow up.',
  'The student is given guidelines to select their Mentors and the Academic team screens and approves or provides alternative Mentor.',
  'The Dean meets with the group leaders periodically and trains them, and their job descriptions are explained and receive their agreement to Mentor, the student at the time of admission.',
  'Dean receives the mentor reporting forms to assess holistic learning outcomes for students.',
  'The Mentors look after the pastoral or spiritual and non-academic life of students alongside their studies.',
  'For each course (5-10 hours) of face, time will be assigned and communicated to the students to meet with the faculty for group discussion and peer interaction.',
  'COTRTS-GO relates to the students (through their pastoral reference form) to ensure that adequate pastoral care and personal support are available to online students.',
  'COTRTS-GO provides links to the available books and articles related to the subjects. Almost all the students have adequate access to these resources. COTRTS-GO will also guide them to the nearby libraries.',
  'COTRTS-GO provides information about the availability of resources and help students to become aware of and use the range of educational resources available to them.',
];

export default function PedagogyPage() {
  usePageTitle('PEDAGOGY – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        {/* Top Banner */}
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{
            backgroundImage: "url('/assets/images/pedagogy.jpg')",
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
              PEDAGOGY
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
                <h2
                  style={{
                    fontSize: '26px',
                    fontWeight: 700,
                    color: '#192f59',
                    marginBottom: '20px',
                  }}
                >
                  COTR-GO PEDAGOGY
                </h2>
                <div
                  style={{
                    width: '50px',
                    height: '3px',
                    backgroundColor: '#0082fa',
                    marginBottom: '25px',
                  }}
                ></div>

                <div style={{ margin: '25px 0 35px 0', textAlign: 'center' }}>
                  <img
                    src="/assets/images/pedagogy.jpg"
                    alt="Pedagogy Diagram"
                    style={{
                      maxWidth: '100%',
                      borderRadius: '8px',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    }}
                  />
                </div>

                <p
                  style={{
                    fontSize: '15.5px',
                    lineHeight: 1.85,
                    color: '#000000',
                    marginBottom: '18px',
                  }}
                >
                  In recent years, attention has grown to the question of pedagogy in theological
                  training. Theological education aims to enhance the spiritual formation of theology
                  students. To fully accomplish theological education, COTR-GO incorporates faculty
                  monitoring, local mentoring as a supportive pedagogy that will promote classroom
                  experience with the spiritual formation of students.
                </p>

                <p
                  style={{
                    fontSize: '15.5px',
                    lineHeight: 1.85,
                    color: '#000000',
                    marginBottom: '18px',
                  }}
                >
                  COTR-GO, focusing on Collective, Integrative, Reflective pedagogical factors, has
                  developed proper guidelines and job descriptions for the mentors and faculty members
                  to enhance the learning.
                </p>

                {PEDAGOGY_POINTS.map((point, idx) => (
                  <p
                    key={idx}
                    style={{
                      fontSize: '15.5px',
                      lineHeight: 1.85,
                      color: '#000000',
                      marginBottom: idx === PEDAGOGY_POINTS.length - 1 ? '25px' : '15px',
                    }}
                  >
                    • {point}
                  </p>
                ))}
              </div>

              {/* Right Sidebar */}
              <DepartmentContactSidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
