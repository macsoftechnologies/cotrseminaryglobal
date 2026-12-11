import { Link } from 'react-router-dom';
import { SOCIAL_LINKS } from '../data/navigation';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="container">
          <div className="row">
            {/* Widget 1: Logo & About */}
            <div className="col-3">
              <div className="footer-widget">
                <div className="footer-logo">
                  <img src="/assets/images/logo.png" alt="COTR Logo" width="70" />
                </div>
                <p className="footer-about-text">
                  We are initiated to give a specialized theological education for pastors, missionaries,
                  evangelists, Christian workers, professionals, lay people.
                </p>
              </div>
            </div>

            {/* Widget 2: About Us Links */}
            <div className="col-3">
              <div className="footer-widget">
                <h3 className="footer-widget-title">About Us</h3>
                <ul className="footer-links">
                  <li>
                    <Link to="/">
                      <i className="fa-solid fa-angle-right"></i> Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/about-us">
                      <i className="fa-solid fa-angle-right"></i> About Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/faculty">
                      <i className="fa-solid fa-angle-right"></i> Faculty
                    </Link>
                  </li>
                  <li>
                    <Link to="/departments">
                      <i className="fa-solid fa-angle-right"></i> Departments
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Widget 3: Admission Links */}
            <div className="col-3">
              <div className="footer-widget">
                <h3 className="footer-widget-title">Admission</h3>
                <ul className="footer-links">
                  <li>
                    <Link to="/welcome-center">
                      <i className="fa-solid fa-angle-right"></i> Welcome Center
                    </Link>
                  </li>
                  <li>
                    <Link to="/admission-process">
                      <i className="fa-solid fa-angle-right"></i> Admission Process
                    </Link>
                  </li>
                  <li>
                    <Link to="/apply-online">
                      <i className="fa-solid fa-angle-right"></i> Apply Online
                    </Link>
                  </li>
                  <li>
                    <Link to="/faqs">
                      <i className="fa-solid fa-angle-right"></i> FAQs
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Widget 4: Contacts */}
            <div className="col-3">
              <div className="footer-widget">
                <h3 className="footer-widget-title">Contacts</h3>
                <div className="footer-contact-info">
                  <p>
                    <strong>Hours:</strong> Monday – Saturday 9:00 A.M. – 8:00 P.M.
                  </p>
                  <p>
                    <strong>COTR TS GLOBAL ONLINE</strong>
                    <br />
                    P.O.Box 270257
                    <br />
                    Dallas, Texas 75227
                    <br />
                    United States
                  </p>
                  <p>
                    <i className="fa-solid fa-phone"></i> +1 972-467-2973
                    <br />
                    <i className="fa-solid fa-phone"></i> +91-9443887229
                  </p>
                  <p>
                    <i className="fa-solid fa-envelope"></i>{' '}
                    <a href="mailto:deancotrgo@gmail.com">deancotrgo@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <div className="footer-bottom-left">
              Copyright All Right Reserved 2026, COTR Global Online, Designed and Developed By Titus Group
            </div>
            <div className="footer-bottom-social">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.title}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.title}
                >
                  <i className={social.iconClass}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
