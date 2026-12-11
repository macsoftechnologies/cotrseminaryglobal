import AddressFields from '../components/AddressFields';
import FormFeedback from '../components/FormFeedback';
import useFormSubmit from '../hooks/useFormSubmit';
import usePageTitle from '../hooks/usePageTitle';

export default function ContactPage() {
  usePageTitle('CONTACT – COTR Seminary');
  const contactForm = useFormSubmit();
  const newsletterForm = useFormSubmit();

  return (
    <>
      {/* Top Banner */}
      <div
        className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
        style={{
          backgroundImage: "url('/assets/images/Contact-us-scaled.jpg')",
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
            CONTACT
          </h1>
        </div>
      </div>

      {/* 3 Info Columns (Phone, Email, Location) */}
      <div style={{ backgroundColor: '#161616', padding: '60px 0 50px 0', color: '#ffffff' }}>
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
            {/* Phone Box */}
            <div style={{ padding: '20px' }}>
              <div style={{ marginBottom: '25px' }}>
                <i
                  className="fa-solid fa-phone"
                  style={{ fontSize: '38px', color: '#ffffff' }}
                ></i>
              </div>
              <h3
                style={{
                  fontSize: '26px',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '15px',
                }}
              >
                Phone
              </h3>
              <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#0082fa', margin: 0 }}>
                +1 972-467-2973
                <br />
                +91-9443887229
              </p>
            </div>

            {/* Email Box */}
            <div style={{ padding: '20px' }}>
              <div style={{ marginBottom: '25px' }}>
                <i
                  className="fa-regular fa-envelope"
                  style={{ fontSize: '38px', color: '#ffffff' }}
                ></i>
              </div>
              <h3
                style={{
                  fontSize: '26px',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '15px',
                }}
              >
                Email
              </h3>
              <p style={{ fontSize: '16px', lineHeight: 1.8, margin: 0 }}>
                <a
                  href="mailto:deancotrgo@gmail.com"
                  style={{ color: '#0082fa', textDecoration: 'none' }}
                >
                  deancotrgo@gmail.com
                </a>
              </p>
            </div>

            {/* Location Box */}
            <div style={{ padding: '20px' }}>
              <div style={{ marginBottom: '25px' }}>
                <i
                  className="fa-solid fa-location-arrow"
                  style={{ fontSize: '38px', color: '#ffffff' }}
                ></i>
              </div>
              <h3
                style={{
                  fontSize: '26px',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '15px',
                }}
              >
                Location
              </h3>
              <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#cccccc', margin: 0 }}>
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

      {/* Form Section: Leave us your info / CONTACT US */}
      <div style={{ backgroundColor: '#f3f3f3', padding: '90px 0 80px 0' }}>
        <div
          className="container"
          style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '45px' }}>
            <h2
              style={{
                fontSize: '38px',
                fontWeight: 700,
                color: '#192f59',
                marginBottom: '10px',
              }}
            >
              Leave us your info
            </h2>
            <div
              style={{
                fontSize: '18px',
                textTransform: 'uppercase',
                color: '#666666',
                letterSpacing: '1px',
              }}
            >
              and we will get back to you.
            </div>
          </div>

          <div
            className="form-card"
            style={{
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
              padding: '45px 40px',
            }}
          >
            <h3
              style={{
                fontSize: '24px',
                fontWeight: 800,
                color: '#192f59',
                marginBottom: '25px',
                textTransform: 'uppercase',
                borderBottom: '2px solid #0082fa',
                paddingBottom: '10px',
              }}
            >
              CONTACT US
            </h3>

            <form id="contactForm" onSubmit={contactForm.handleSubmit}>
              <input type="hidden" name="form_type" value="Contact Us" />

              {/* Name */}
              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label
                  className="form-label"
                  style={{ fontWeight: 600, color: '#333333', fontSize: '15px' }}
                >
                  Name
                </label>
                <input type="text" name="name" className="form-control" placeholder="" />
              </div>

              {/* Email (Required) */}
              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label
                  className="form-label"
                  style={{ fontWeight: 600, color: '#333333', fontSize: '15px' }}
                >
                  Email{' '}
                  <span style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}>
                    (Required)
                  </span>
                </label>
                <input type="email" name="email" className="form-control" required />
              </div>

              {/* Phone (Required) */}
              <div className="form-group" style={{ marginBottom: '25px' }}>
                <label
                  className="form-label"
                  style={{ fontWeight: 600, color: '#333333', fontSize: '15px' }}
                >
                  Phone{' '}
                  <span style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}>
                    (Required)
                  </span>
                </label>
                <input type="tel" name="phone" className="form-control" required />
              </div>

              <AddressFields
                fieldNames={{
                  street: 'streetAddress',
                  street2: 'addressLine2',
                  city: 'city',
                  state: 'state',
                  zip: 'zip',
                  country: 'country',
                }}
              />

              <div style={{ textAlign: 'left' }}>
                <button
                  type="submit"
                  disabled={contactForm.isSubmitting}
                  className="top-bar-btn-apply"
                  style={{
                    border: 'none',
                    padding: '14px 40px',
                    fontSize: '15px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    borderRadius: '4px',
                  }}
                >
                  {contactForm.isSubmitting ? (
                    <>
                      <i className="fa fa-spinner fa-spin"></i> Sending...
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
              </div>

              <FormFeedback feedback={contactForm.feedback} />
            </form>
          </div>
        </div>
      </div>

      {/* Social Icons Strip */}
      <div style={{ backgroundColor: '#ffffff', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '35px', fontSize: '24px' }}>
            <a href="mailto:deancotrgo@gmail.com" title="email" style={{ color: '#1e1e1e' }}>
              <i className="fa-solid fa-envelope"></i>
            </a>
            <a
              href="https://www.facebook.com/cotrindia/"
              target="_blank"
              rel="noopener noreferrer"
              title="facebook"
              style={{ color: '#1e1e1e' }}
            >
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              title="google-plus"
              style={{ color: '#1e1e1e' }}
            >
              <i className="fa-brands fa-google-plus-g"></i>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              title="skype"
              style={{ color: '#1e1e1e' }}
            >
              <i className="fa-brands fa-skype"></i>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              title="twitter"
              style={{ color: '#1e1e1e' }}
            >
              <i className="fa-brands fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Newsletter Subscription Strip */}
      <div style={{ backgroundColor: '#1c2a44', padding: '75px 0', color: '#ffffff' }}>
        <div
          className="container"
          style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px' }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '30px',
            }}
          >
            <div style={{ flex: '1 1 450px' }}>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  color: '#8dd7e5',
                  marginBottom: '10px',
                  display: 'block',
                }}
              >
                Subscribe Now
              </span>
              <h3
                style={{
                  fontSize: '32px',
                  fontWeight: 300,
                  margin: 0,
                  lineHeight: 1.3,
                  color: '#ffffff',
                }}
              >
                <span style={{ fontWeight: 600, color: '#ffffff' }}>
                  Subscribe to our newsletter.
                </span>
                <br />
                <span style={{ color: '#cbd5e1' }}>Get updates to news and events.</span>
              </h3>
            </div>

            <div style={{ flex: '1 1 400px', maxWidth: '480px' }}>
              <form
                onSubmit={newsletterForm.handleSubmit}
                style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}
              >
                <input type="hidden" name="form_type" value="Newsletter Subscription" />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email Address"
                  required
                  style={{
                    flex: 1,
                    padding: '14px 18px',
                    borderRadius: '4px',
                    border: '1px solid #475979',
                    background: '#ffffff',
                    color: '#222222',
                    fontSize: '15px',
                  }}
                />
                <button
                  type="submit"
                  disabled={newsletterForm.isSubmitting}
                  className="top-bar-btn-apply"
                  style={{
                    border: 'none',
                    padding: '14px 28px',
                    fontSize: '15px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    borderRadius: '4px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {newsletterForm.isSubmitting ? (
                    <>
                      <i className="fa fa-spinner fa-spin"></i> Sending...
                    </>
                  ) : (
                    'Subscribe'
                  )}
                </button>
              </form>
              <FormFeedback feedback={newsletterForm.feedback} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
