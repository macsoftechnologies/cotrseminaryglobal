import usePageTitle from '../hooks/usePageTitle';

export default function WelcomeCenterPage() {
  usePageTitle('WELCOME CENTER – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        {/* Top Banner */}
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{
            backgroundImage: "url('/assets/images/back-1024x372-1.jpg')",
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
            <div
              className="kingster-page-caption"
              style={{ fontSize: '1.1rem', color: '#cca43b', fontWeight: 600, marginBottom: '8px' }}
            >
              Know Us Better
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
              WELCOME CENTER
            </h1>
          </div>
        </div>

        {/* Page Content */}
        <div
          className="kingster-page-wrapper"
          id="kingster-page-wrapper"
          style={{ padding: '70px 0 0 0', background: '#ffffff' }}
        >
          <div
            className="container"
            style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px' }}
          >
            {/* Top History Section */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 2fr',
                gap: '40px',
                marginBottom: '60px',
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: '32px',
                    fontWeight: 700,
                    color: '#192f59',
                    marginBottom: '15px',
                    lineHeight: 1.2,
                  }}
                >
                  COTR Seminary’s History
                </h2>
                <div
                  style={{
                    width: '60px',
                    height: '4px',
                    backgroundColor: '#0082fa',
                    marginBottom: '25px',
                  }}
                ></div>
              </div>
              <div>
                <p
                  style={{
                    fontSize: '16px',
                    lineHeight: 1.85,
                    color: '#222222',
                    marginBottom: '20px',
                  }}
                >
                  COTR (Church on the Rock Theological Seminary) was founded by Apostle Dr. P.J.
                  Titus as a part of COTR Theological Seminary of Ministries. Dr. Titus was burdened
                  with God’s vision to work in India and left his reputed job of 18 years in Dallas,
                  United States of America, to serve in God’s vineyard. Dr. Titus decided to start a
                  Bible College in India with the aim of training young men and women of faith to
                  become instrumental in establishing God’s Kingdom.
                </p>
                <p
                  style={{
                    fontSize: '16px',
                    lineHeight: 1.85,
                    color: '#222222',
                    marginBottom: '20px',
                  }}
                >
                  The vision brought Dr. Titus and his family to India in 1981, with an aim to give
                  it a shape and structure. After fervent prayers and support of many concurring
                  people around the world, the vision of reaching one billion souls for Christ began
                  with the purchase of land in Bheemunipatnam.
                </p>
                <p
                  style={{
                    fontSize: '16px',
                    lineHeight: 1.85,
                    color: '#222222',
                    marginBottom: '20px',
                  }}
                >
                  The COTR College of Ministries and New Testament Church of India were registered and
                  began impacting India. Dr. Titus and his wife, Mary, were also concerned with the
                  plight of lost and orphaned children in India. So, in addition to the church and
                  Bible College seminary, he established the Nava Jeevan School and the New Life
                  Children’s Home. Over the years, Dr. Titus looked to expand the scope of the
                  ministry in order to maximize the impact he could make in reaching the spiritually
                  starved.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.85, color: '#222222' }}>
                  The Bible College ministry campus now incorporates the New Testament Church, Nava
                  Jeevan School, New Life Children’s Home, and Jyothi Hospital.Dr. &amp; Mrs P.J.
                  Titus God placed a heavy burden on the heart of Dr. P.J. Titus for the people of
                  his native land of India. Dr. Titus had a divine vision to serve the needy fellow
                  humans in India.
                </p>
              </div>
            </div>
          </div>

          {/* 3 Philosophy & Principle Cards (Navy Strip) */}
          <div style={{ backgroundColor: '#192f59', padding: '75px 0 60px 0', color: '#ffffff' }}>
            <div
              className="container"
              style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px' }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '35px',
                }}
              >
                <div>
                  <img
                    src="/assets/images/col-icon-3.png"
                    alt="Philosophy"
                    width="40"
                    height="43"
                    style={{ marginBottom: '20px' }}
                  />
                  <h3
                    style={{
                      fontSize: '20px',
                      fontWeight: 600,
                      color: '#ffffff',
                      marginBottom: '15px',
                    }}
                  >
                    Our Philosophy
                  </h3>
                  <p style={{ fontSize: '15.5px', lineHeight: 1.8, color: '#cbd5e1' }}>
                    There is one, eternal God, Creator and Lord of the universe who, in the unity of
                    the Father, the Son and the Holy Spirit, both governs all things according to
                    God’s will and is accomplishing God’s purpose in the world and in the church.
                  </p>
                </div>

                <div>
                  <img
                    src="/assets/images/col-icon-4.png"
                    alt="Principle"
                    width="47"
                    height="47"
                    style={{ marginBottom: '20px' }}
                  />
                  <h3
                    style={{
                      fontSize: '20px',
                      fontWeight: 600,
                      color: '#ffffff',
                      marginBottom: '15px',
                    }}
                  >
                    COTR&apos;s Principle
                  </h3>
                  <p style={{ fontSize: '15.5px', lineHeight: 1.8, color: '#cbd5e1' }}>
                    Whatever the Bible, rightly interpreted, is found to teach, we are bound to
                    believe and obey. It is our supreme authority in every matter of belief and
                    conduct.
                  </p>
                </div>

                <div>
                  <img
                    src="/assets/images/col-icon-2.png"
                    alt="Key Of Success"
                    width="43"
                    height="45"
                    style={{ marginBottom: '20px' }}
                  />
                  <h3
                    style={{
                      fontSize: '20px',
                      fontWeight: 600,
                      color: '#ffffff',
                      marginBottom: '15px',
                    }}
                  >
                    Key Of Success
                  </h3>
                  <p style={{ fontSize: '15.5px', lineHeight: 1.8, color: '#cbd5e1' }}>
                    At COTRTS, we are committed to offering scholastic learning and spiritual
                    formation. Our leadership, faculty team, and the whole community are passionate
                    about empowering students to become Word-cantered and mission-driven leaders.
                    Our curriculum is carefully designed for both academic and practical training.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Highlight Rows */}
          <div style={{ backgroundColor: '#f8fafc' }}>
            {/* Row 1: Special Campus Tour */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ flex: '1 1 500px', padding: '70px 50px 70px 80px' }}>
                <img
                  src="/assets/images/about-icon-1.png"
                  alt="Campus Tour"
                  width="65"
                  height="65"
                  style={{ marginBottom: '20px' }}
                />
                <h3
                  style={{
                    fontSize: '28px',
                    fontWeight: 700,
                    color: '#192f59',
                    marginBottom: '18px',
                  }}
                >
                  Special Campus Tour
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#444444' }}>
                  Campus on a tour designed for prospective graduate and professional students. You
                  will see how our university like, facilities, studenst and life in this
                  university. Meet our graduate admissions representative to learn more about our
                  graduate programs and decide what it the best for you.
                </p>
              </div>
              <div
                style={{
                  flex: '1 1 500px',
                  minHeight: '380px',
                  backgroundImage: "url('/assets/images/library.jpg')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              ></div>
            </div>

            {/* Row 2: Graduation */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                flexDirection: 'row-reverse',
              }}
            >
              <div style={{ flex: '1 1 500px', padding: '70px 80px 70px 50px' }}>
                <img
                  src="/assets/images/about-icon-2.png"
                  alt="Graduation"
                  width="67"
                  height="58"
                  style={{ marginBottom: '20px' }}
                />
                <h3
                  style={{
                    fontSize: '28px',
                    fontWeight: 700,
                    color: '#192f59',
                    marginBottom: '18px',
                  }}
                >
                  Graduation
                </h3>
                <p
                  style={{
                    fontSize: '15.5px',
                    lineHeight: 1.8,
                    color: '#444444',
                    marginBottom: '12px',
                  }}
                >
                  COTRTS-GO accepts students of all race, color, nationality, ethnic origin, gender,
                  denomination and status without any discrimination.
                  <br />
                  In keeping with the above philosophy, we give due regard to the following:
                  <br />
                  ● The applicant must be a born again and baptized Christian and a member in good
                  standing with his/her church with a commitment to discipleship.
                  <br />
                  ● The applicant feel the call to God’s service wherever they are placed in the
                  full time ministry or secular/market place.
                  <br />● The candidate must be able to do his/her studies in the English.
                </p>
              </div>
              <div
                style={{
                  flex: '1 1 500px',
                  minHeight: '380px',
                  backgroundImage: "url('/assets/images/IMG_2314.jpg')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              ></div>
            </div>

            {/* Row 3: Powerful Alumni */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ flex: '1 1 500px', padding: '70px 50px 70px 80px' }}>
                <img
                  src="/assets/images/about-icon-3.png"
                  alt="Powerful Alumni"
                  width="63"
                  height="62"
                  style={{ marginBottom: '20px' }}
                />
                <h3
                  style={{
                    fontSize: '28px',
                    fontWeight: 700,
                    color: '#192f59',
                    marginBottom: '18px',
                  }}
                >
                  Powerful Alumni
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#444444' }}>
                  Any Institutions’ alumni are key to its growth . We are Focused on giving a Global
                  Experience to our Students
                </p>
              </div>
              <div
                style={{
                  flex: '1 1 500px',
                  minHeight: '380px',
                  backgroundImage: "url('/assets/images/IMG_6435.jpg')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              ></div>
            </div>
          </div>

          {/* Contact 3-Column Strip (Phone, Email, Locations) */}
          <div
            style={{
              backgroundColor: '#1b2434',
              padding: '60px 0',
              color: '#ffffff',
              textAlign: 'center',
            }}
          >
            <div
              className="container"
              style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px' }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '30px',
                }}
              >
                <div>
                  <i
                    className="fa-solid fa-phone"
                    style={{
                      fontSize: '28px',
                      color: '#ffffff',
                      marginBottom: '15px',
                      display: 'block',
                    }}
                  ></i>
                  <h3
                    style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: '#ffffff',
                      marginBottom: '12px',
                    }}
                  >
                    Phone
                  </h3>
                  <p style={{ color: '#ffffff', fontSize: '15px', lineHeight: 1.7 }}>
                    +1 972-467-2973
                    <br />
                    +91-9443887229
                  </p>
                </div>

                <div>
                  <i
                    className="fa-solid fa-envelope"
                    style={{
                      fontSize: '28px',
                      color: '#ffffff',
                      marginBottom: '15px',
                      display: 'block',
                    }}
                  ></i>
                  <h3
                    style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: '#ffffff',
                      marginBottom: '12px',
                    }}
                  >
                    Email
                  </h3>
                  <p style={{ color: '#ffffff', fontSize: '15px', lineHeight: 1.7 }}>
                    <a
                      href="mailto:deancotrgo@gmail.com"
                      style={{ color: '#ffffff', textDecoration: 'underline' }}
                    >
                      deancotrgo@gmail.com
                    </a>
                  </p>
                </div>

                <div>
                  <i
                    className="fa-solid fa-location-dot"
                    style={{
                      fontSize: '28px',
                      color: '#ffffff',
                      marginBottom: '15px',
                      display: 'block',
                    }}
                  ></i>
                  <h3
                    style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: '#ffffff',
                      marginBottom: '12px',
                    }}
                  >
                    Locations
                  </h3>
                  <p style={{ color: '#ffffff', fontSize: '15px', lineHeight: 1.7 }}>
                    P.O.Box 270257
                    <br />
                    Dallas, Texas 75227
                    <br />
                    United States
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
