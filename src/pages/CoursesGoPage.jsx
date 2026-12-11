import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

const COURSES = [
  {
    title: 'Doctorate of Ministry',
    subtitle: 'Doctorate of Ministry (D.Min.) – 3 to 5 years',
    image: '/assets/images/bachelorTH.jpg',
    targetGroup:
      'Christian leaders, pastors, lay leaders and professionals who wish to upgrade their theological education with a professional doctoral degree.',
    entryRequirements:
      'Those with M.Div., B.D., or M.Th. from ATA or Serampore with at least a B grade or its equivalent, and a minimum of 5 years of ministry experience.',
    to: '/doctor-of-ministry',
  },
  {
    title: 'Master of Divinity (Regular)',
    subtitle: 'Master of Divinity (Regular) – 3 ½ years',
    image: '/assets/images/IMG_2860.jpg',
    targetGroup:
      'Pastors, missionaries, evangelists, professionals any Christian workers, laity and working people interested in theological studies.',
    entryRequirements:
      'Any degree from a recognized university or its equivalent or mature candidates with a minimum of 10 years ministry experience with +2 or its equivalent. Mature candidates (above the age of 30) should write three qualifying exams to prove their competency to do M. Div.',
    to: '/master-of-divinity-regular',
  },
  {
    title: 'Master of Divinity (B.Th. Upgraders)',
    subtitle: 'Master of Divinity (B.Th. Upgraders) – 2 ½ years',
    image: '/assets/images/IMG_2805.jpg',
    targetGroup:
      'Pastors, missionaries, evangelists, professionals any Christian workers, laity and working people interested in theological studies.',
    entryRequirements: 'B.Th. from ATA/Serampore or any recognized College with B grade and above.',
    to: '/master-of-divinity-b-th-upgraders',
  },
  {
    title: 'Master of Arts',
    subtitle: 'Master of Arts – 2 ½ years',
    image: '/assets/images/Mth.jpg',
    targetGroup:
      'Pastors, missionaries, evangelists, professionals any Christian workers, laity and working people interested in theological studies.',
    entryRequirements: 'graduates from recognized degree',
    to: '/master-of-arts',
  },
];

export default function CoursesGoPage() {
  usePageTitle('Courses -GO – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        {/* Top Banner */}
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{
            backgroundImage: "url('/assets/images/bachelorTH.jpg')",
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
              Courses -GO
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
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))',
                gap: '40px',
              }}
            >
              {COURSES.map((course) => (
                <div
                  key={course.title}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
                  }}
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    style={{ width: '100%', height: '280px', objectFit: 'cover' }}
                  />
                  <div style={{ padding: '30px' }}>
                    <h3
                      style={{
                        fontSize: '22px',
                        fontWeight: 700,
                        color: '#192f59',
                        marginBottom: '12px',
                      }}
                    >
                      {course.title}
                    </h3>
                    <p style={{ fontWeight: 700, color: '#222222', marginBottom: '10px' }}>
                      {course.subtitle}
                    </p>

                    <p style={{ fontWeight: 700, color: '#000000', marginBottom: '4px' }}>
                      Target Group
                    </p>
                    <p
                      style={{
                        color: '#444444',
                        fontSize: '15px',
                        lineHeight: 1.6,
                        marginBottom: '15px',
                      }}
                    >
                      {course.targetGroup}
                    </p>

                    <p style={{ fontWeight: 700, color: '#000000', marginBottom: '4px' }}>
                      Entry requirements:
                    </p>
                    <p
                      style={{
                        color: '#444444',
                        fontSize: '15px',
                        lineHeight: 1.6,
                        marginBottom: '25px',
                      }}
                    >
                      {course.entryRequirements}
                    </p>

                    <div style={{ textAlign: 'center' }}>
                      <Link
                        to={course.to}
                        className="top-bar-btn-apply"
                        style={{
                          display: 'inline-block',
                          padding: '12px 30px',
                          fontSize: '14px',
                          textDecoration: 'none',
                          borderRadius: '4px',
                        }}
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
