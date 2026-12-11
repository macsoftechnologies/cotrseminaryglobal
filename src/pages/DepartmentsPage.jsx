import { Link } from 'react-router-dom';
import DepartmentContactSidebar from '../components/DepartmentContactSidebar';
import usePageTitle from '../hooks/usePageTitle';

const DEPARTMENTS = [
  {
    name: 'DEPARTMENT OF OLD TESTAMENT',
    courses: ['OTC111: INTRODUCTION TO THE O T', 'OTC132: OLD TESTAMENT THEOLOGY'],
  },
  {
    name: 'DEPARTMENT OF NEW TESTAMENT',
    courses: ['NTC211: INTRODUCTION TO THE NT', 'NTC232: NEW TESTAMENT THEOLOGY'],
  },
  {
    name: 'DEPARTMENT OF THEOLOGY AND ETHICS',
    courses: [
      'TEC311: SYSTEMATIC THEOLOGY-I',
      'TEC321: SYSTEMATIC THEOLOGY- II',
      'TEC332: PERSON AND WORK OF CHRIST',
      'TEC323: CHRISTIAN ETHICS',
      'TEC324: BIBLICAL INTERPRETATION',
      'TEC335: THEOLOGIES IN THE ASIAN CONTEXT WITH SPECIAL EMPHASIS ON INDIA',
    ],
  },
  {
    name: 'DEPARTMENT OF THE HISTORY OF CHRISTIANITY',
    courses: [
      'HCC411: HISTORY OF CHRISTIANITY – I',
      'HCC421: HISTORY OF CHRISTIANITY – II',
      'HCC422: HISTORY OF CHRISTIANITY IN ASIA WITH SPECIAL EMPHASIS ON INDIA',
    ],
  },
  {
    name: 'DEPARTMENT OF CHRISTIAN MINISTRY',
    courses: ['CMC521: PASTORAL CARE AND COUNSELING', 'CMC532: PASTORAL THEOLOGY'],
  },
  {
    name: 'DEPARTMENT OF MISSIOLOGY',
    courses: ['MIC621: MISSION AND EVANGELISM', 'MIC612: COMMUNICATION'],
  },
  {
    name: 'DEPARTMENT OF RELIGION AND PHILOSOPHY',
    courses: [
      'RPC711: SURVEY OF WORLD RELIGION',
      'RPC732: MODERN RELIGIOUS AND SECULAR MOVEMENTS',
    ],
  },
  {
    name: 'GENERAL DEPARTMENT',
    courses: [
      'GDC711: INTRODUCTION TO PENTECOSTALISM',
      'GDC722: HOMILETICS',
      'GDC713: RESEARCH METHODOLOGY',
    ],
  },
];

const ELECTIVES = [
  'TEE334: CONTEMPORARY THEOLOGICAL TRENDS',
  'TEE335: INDIAN CHRISTIAN THEOLOGICAL',
  'HCE423: HISTORY OF CHRISTIAN THOUGHT',
  'MIE625: BIBLICAL THEOLOGICAL OF MISSION',
  'MIE624: CULTURAL ANTHROPOLOGY',
  'GDE716: UNDERSTANDING INDIAN SOCIETY',
  'HCE456: HISTORY OF MISSIONS',
  'HCE445: HISTORY OF PENTECOSTAL/ CHARISMATIC MOVEMENTS',
];

const MAJORS = [
  { label: 'D.MIN', to: '/doctor-of-ministry' },
  { label: 'M.DIV upgrade', to: '/master-of-divinity-b-th-upgraders' },
  { label: 'M.DIV', to: '/master-of-divinity-regular' },
  { label: 'M.A', to: '/master-of-arts' },
];

export default function DepartmentsPage() {
  usePageTitle('DEPARTMENTS – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        {/* Top Banner */}
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{
            backgroundImage: "url('/assets/images/Departments.png')",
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
              DEPARTMENTS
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
            {/* 2-Column Layout: Main content on LEFT, Sidebar on RIGHT */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
              {/* Left Main Content (67%) */}
              <div style={{ flex: '1 1 650px' }}>
                <h2
                  style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    color: '#192f59',
                    marginBottom: '25px',
                    borderBottom: '2px solid #0082fa',
                    paddingBottom: '10px',
                  }}
                >
                  M.A./ M.Div. Track Departments
                </h2>

                {DEPARTMENTS.map((dept) => (
                  <div key={dept.name} style={{ marginBottom: '25px' }}>
                    <h3
                      style={{
                        fontSize: '18px',
                        fontWeight: 700,
                        color: '#e11d48',
                        marginBottom: '10px',
                      }}
                    >
                      {dept.name}
                    </h3>
                    <ul
                      style={{
                        lineHeight: 1.8,
                        marginLeft: '20px',
                        fontSize: '15px',
                        color: '#222222',
                      }}
                    >
                      {dept.courses.map((course) => (
                        <li key={course}>{course}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div style={{ marginBottom: '30px' }}>
                  <h3
                    style={{
                      fontSize: '20px',
                      fontWeight: 700,
                      color: '#e11d48',
                      marginBottom: '10px',
                    }}
                  >
                    ELECTIVES
                  </h3>
                  <ul
                    style={{
                      lineHeight: 1.8,
                      marginLeft: '20px',
                      fontSize: '15px',
                      color: '#222222',
                    }}
                  >
                    {ELECTIVES.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Sidebar (33%) */}
              <DepartmentContactSidebar />
            </div>

            {/* Full-Width Centered Majors Section */}
            <div
              className="majors-program-boxes"
              style={{
                marginTop: '50px',
                borderTop: '2px solid #e2e8f0',
                paddingTop: '40px',
                width: '100%',
              }}
            >
              <h3
                style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  color: '#192f59',
                  marginBottom: '25px',
                  textAlign: 'center',
                }}
              >
                Majors
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '20px',
                }}
              >
                {MAJORS.map((major) => (
                  <Link
                    key={major.label}
                    to={major.to}
                    style={{
                      position: 'relative',
                      backgroundColor: '#3db166',
                      backgroundImage: "url('/assets/images/giammarco-boscaro-380907-unsplash.jpg')",
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      color: '#ffffff',
                      padding: '25px 15px',
                      textAlign: 'center',
                      borderRadius: '6px',
                      fontWeight: 700,
                      fontSize: '17px',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: '95px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 12px rgba(61,177,102,0.25)',
                      transition: 'transform 0.2s ease',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(61, 177, 102, 0.86)',
                        zIndex: 1,
                      }}
                    ></div>
                    <span style={{ position: 'relative', zIndex: 2 }}>{major.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
