import { Link } from 'react-router-dom';

export default function DepartmentContactSidebar() {
  return (
    <div style={{ flex: '0 0 320px', maxWidth: '340px' }}>
      <div
        className="sidebar-widget"
        style={{
          backgroundColor: '#192f59',
          color: '#ffffff',
          padding: '35px 30px',
          borderRadius: '8px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
        }}
      >
        <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', marginBottom: '25px' }}>
          Department Contact Info
        </h3>

        <p style={{ marginBottom: '15px', lineHeight: 1.6 }}>
          <span style={{ color: '#3db166', fontSize: '16px', fontWeight: 600 }}>
            COTR TS GLOBAL ONLINE
          </span>
          <br />
          P.O.Box 270257
          <br />
          Dallas, Texas 75227
          <br />
          United States
        </p>

        <p style={{ marginBottom: '15px', lineHeight: 1.6, fontSize: '15px' }}>
          +1 972-467-2973
          <br />
          +91-9443887229
          <br />
          <a
            href="mailto:deancotrgo@gmail.com"
            style={{ color: '#ffffff', textDecoration: 'underline' }}
          >
            deancotrgo@gmail.com
          </a>
        </p>

        <p style={{ marginBottom: '30px', fontSize: '15px', color: '#3db166' }}>
          Monday – Saturday 9:00 A.M. – 8:00 P.M.
        </p>

        <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', marginBottom: '18px' }}>
          Social Info
        </h3>
        <div
          style={{
            display: 'flex',
            gap: '16px',
            marginBottom: '35px',
            fontSize: '18px',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <a
            href="https://www.facebook.com/cotrindia/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#3db166', textDecoration: 'none' }}
            title="Facebook"
          >
            <i className="fa-brands fa-facebook-f"></i>
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#3db166', textDecoration: 'none' }}
            title="Google Plus"
          >
            <i className="fa-brands fa-google-plus-g"></i>
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#3db166', textDecoration: 'none' }}
            title="LinkedIn"
          >
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#3db166', textDecoration: 'none' }}
            title="Skype"
          >
            <i className="fa-brands fa-skype"></i>
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#3db166', textDecoration: 'none' }}
            title="Twitter"
          >
            <i className="fa-brands fa-twitter"></i>
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#3db166', textDecoration: 'none' }}
            title="Instagram"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a
            href="https://www.youtube.com/channel/UCyd8XL30Dh9sQYbj_OGXRBg"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#3db166', textDecoration: 'none' }}
            title="YouTube"
          >
            <i className="fa-brands fa-youtube"></i>
          </a>
        </div>

        <Link
          to="/apply-online"
          className="top-bar-btn-apply"
          style={{
            display: 'inline-block',
            padding: '14px 28px',
            fontSize: '14px',
            fontWeight: 700,
            textDecoration: 'none',
            borderRadius: '3px',
            textTransform: 'uppercase',
          }}
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
}
