import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import usePageTitle from '../hooks/usePageTitle';

const FEATURE_CARDS = [
  {
    icon: '/assets/images/col-service-3.png',
    title: 'GO - Programs',
    text: 'Cotr-GO Provides distance learning and remote training for students and teachers , Join Millions of Learners From Around The World',
    to: '/courses-go',
  },
  {
    icon: '/assets/images/col-service-1.png',
    title: 'Online Courses',
    text: 'Join the community of modern thinking students. Highly qualified teacher and millions of people learning.',
    to: '/courses-go',
  },
  {
    icon: '/assets/images/col-service-2.png',
    title: 'Apply Online',
    text: 'Students can Directly Apply through Online and choose the course according to their Qualification.',
    to: '/apply-online',
  },
];

export default function HomePage() {
  usePageTitle('COTR Seminary – Global Online (COTRTS – GO)');

  return (
    <>
      <HeroSlider />

      {/* 3 Floating Feature Cards Overlapping Hero */}
      <section className="feature-cards-overlap">
        <div className="container">
          <div
            className="row"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}
          >
            {FEATURE_CARDS.map((card) => (
              <div key={card.title} style={{ flex: '1 1 320px', maxWidth: '360px' }}>
                <div
                  className="feature-card"
                  style={{
                    background: '#ffffff',
                    borderRadius: '8px',
                    boxShadow: '0 20px 40px rgba(3,15,39,0.1)',
                    borderBottom: '4px solid #cca43b',
                    padding: '45px 30px 35px 30px',
                    textAlign: 'center',
                  }}
                >
                  <div className="feature-card-icon" style={{ marginBottom: '20px' }}>
                    <img src={card.icon} alt={card.title} width="80" height="80" />
                  </div>
                  <h3
                    className="feature-card-title"
                    style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: '#192f59',
                      marginBottom: '12px',
                    }}
                  >
                    {card.title}
                  </h3>
                  <div
                    style={{
                      width: '45px',
                      height: '3px',
                      backgroundColor: '#cca43b',
                      margin: '0 auto 15px auto',
                    }}
                  ></div>
                  <p
                    className="feature-card-text"
                    style={{
                      fontSize: '15px',
                      lineHeight: 1.6,
                      color: '#666666',
                      marginBottom: '25px',
                    }}
                  >
                    {card.text}
                  </p>
                  <Link
                    to={card.to}
                    className="gdlr-core-button"
                    style={{
                      fontWeight: 600,
                      fontSize: '13px',
                      color: '#192f59',
                      textTransform: 'uppercase',
                      borderBottom: '2px solid #cca43b',
                      textDecoration: 'none',
                    }}
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision / Improving Lives Quote Section */}
      <section
        className="vision-intro-section"
        style={{ padding: '60px 0 90px 0', backgroundColor: '#f8fafc', textAlign: 'center' }}
      >
        <div
          className="container"
          style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px' }}
        >
          <div
            className="vision-subtitle"
            style={{
              fontSize: '16px',
              fontWeight: 600,
              letterSpacing: '2px',
              color: '#888888',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            Improving Lives Through Learning
          </div>
          <blockquote
            className="vision-title-quote"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '23px',
              fontWeight: 400,
              lineHeight: 1.7,
              color: '#373737',
              margin: '0 auto 30px auto',
              border: 'none',
              padding: 0,
            }}
          >
            COTR stands for CHURCH ON THE ROCK is one of the premier and top Bible Colleges in India
            established in the year 1981 with ATA ( Asia Theological Association )and have graduated
            over 3000 plus students.
          </blockquote>
          <div className="vision-arrow-icon" style={{ color: '#6a87c6', fontSize: '32px' }}>
            <i className="fa-solid fa-circle-chevron-down"></i>
          </div>
        </div>
      </section>

      {/* Connecting Students Banner Card */}
      <section
        className="connecting-banner-section"
        style={{ position: 'relative', marginTop: '-45px', marginBottom: '70px', zIndex: 15 }}
      >
        <div
          className="container"
          style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px' }}
        >
          <div
            className="connecting-banner-card"
            style={{
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 20px 45px rgba(0,0,0,0.18)',
              backgroundImage:
                "linear-gradient(rgba(10,24,48,0.75), rgba(10,24,48,0.85)), url('/assets/images/IMG_2422.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              padding: '85px 60px',
              color: '#ffffff',
            }}
          >
            <div className="connecting-banner-content" style={{ maxWidth: '650px' }}>
              <h2
                className="connecting-banner-title"
                style={{
                  fontSize: '2.3rem',
                  fontWeight: 700,
                  lineHeight: 1.35,
                  color: '#cca43b',
                  marginBottom: '20px',
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                Connecting Students Everywhere to the World’s Best Christian Bible College.
              </h2>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
