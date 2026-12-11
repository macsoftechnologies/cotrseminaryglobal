import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS, SOCIAL_LINKS } from '../data/navigation';

export default function Header() {
  const { pathname } = useLocation();
  const [isSticky, setIsSticky] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSubmenus, setOpenSubmenus] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const toggleSubmenu = (label, defaultOpen, e) => {
    e.stopPropagation();
    setOpenSubmenus((prev) => ({
      ...prev,
      [label]: !(prev[label] ?? defaultOpen),
    }));
  };

  const isItemActive = (item) => {
    if (item.to && item.to === pathname) return true;
    if (item.children?.some((child) => child.to === pathname)) return true;
    return false;
  };

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-inner">
            <div className="top-bar-buttons">
              <a href="#" title="Faculty Login" onClick={(e) => e.preventDefault()}>
                <img
                  src="/assets/images/button_faculty-login.png"
                  alt="Faculty Login"
                  width="123"
                  height="34"
                />
              </a>
              <a
                href="https://sso.teachable.com/secure/1071561/identity/login"
                target="_blank"
                rel="noopener noreferrer"
                title="Student Login"
              >
                <img
                  src="/assets/images/button_student-login.png"
                  alt="Student Login"
                  width="123"
                  height="34"
                />
              </a>
            </div>
            <div className="top-bar-social">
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
            <Link className="top-bar-btn-apply" to="/apply-online">
              APPLY NOW
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Header Bar */}
      <div className="mobile-header-bar">
        <div className="mobile-logo">
          <Link to="/">
            <img
              src="/assets/images/COTR-LOGO.png"
              alt="COTR Seminary Logo"
              width="160"
              height="56"
            />
          </Link>
        </div>
        <button
          className="mobile-menu-toggle"
          id="mobileMenuToggle"
          aria-label="Toggle Navigation"
          onClick={() => setDrawerOpen(true)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Main Sticky Desktop Header */}
      <header className={`site-header${isSticky ? ' sticky' : ''}`}>
        <div className="container">
          <div className="header-inner">
            <div className="site-logo">
              <Link to="/">
                <img
                  src="/assets/images/COTR-LOGO.png"
                  alt="COTR Seminary Logo"
                  width="200"
                  height="70"
                />
              </Link>
            </div>
            <nav className="main-nav">
              <ul className="nav-menu">
                {NAV_ITEMS.map((item) => {
                  const active = isItemActive(item);
                  return (
                    <li
                      key={item.label}
                      className={`nav-item${active ? ' active' : ''}`}
                    >
                      {item.to ? (
                        <Link
                          to={item.to}
                          className={`nav-link${item.to === pathname ? ' active' : ''}`}
                        >
                          {item.label}{' '}
                          {item.children && <i className="fa-solid fa-chevron-down"></i>}
                        </Link>
                      ) : (
                        <a
                          href="#"
                          className="nav-link"
                          onClick={(e) => e.preventDefault()}
                        >
                          {item.label}{' '}
                          {item.children && <i className="fa-solid fa-chevron-down"></i>}
                        </a>
                      )}

                      {item.children && (
                        <ul className="dropdown-menu">
                          {item.children.map((child) => (
                            <li key={child.to} className="dropdown-item">
                              <Link
                                to={child.to}
                                className={`dropdown-link${child.to === pathname ? ' active' : ''}`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Drawer & Overlay */}
      <div
        className={`mobile-drawer-overlay${drawerOpen ? ' active' : ''}`}
        id="mobileDrawerOverlay"
        onClick={() => setDrawerOpen(false)}
      ></div>
      <div
        className={`mobile-drawer${drawerOpen ? ' open' : ''}`}
        id="mobileDrawer"
      >
        <div className="mobile-drawer-header">
          <img src="/assets/images/COTR-LOGO.png" alt="COTR Logo" width="140" />
          <button
            className="mobile-drawer-close"
            id="mobileDrawerClose"
            onClick={() => setDrawerOpen(false)}
          >
            &times;
          </button>
        </div>
        <ul className="mobile-nav-list">
          {NAV_ITEMS.map((item) => {
            if (!item.children) {
              return (
                <li key={item.label} className="mobile-nav-item">
                  <Link
                    to={item.to}
                    className={`mobile-nav-link${item.to === pathname ? ' active' : ''}`}
                    onClick={() => setDrawerOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            const hasActiveChild = !!item.children.some((child) => child.to === pathname);
            const isSubOpen = openSubmenus[item.label] ?? hasActiveChild;
            return (
              <li key={item.label} className="mobile-nav-item">
                <div className="mobile-nav-link">
                  {item.to ? (
                    <Link
                      to={item.to}
                      className={item.to === pathname ? ' active' : ''}
                      onClick={() => setDrawerOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span>{item.label}</span>
                  )}
                  <button
                    type="button"
                    className={`mobile-submenu-toggle${isSubOpen ? ' expanded' : ''}`}
                    onClick={(e) => toggleSubmenu(item.label, hasActiveChild, e)}
                  >
                    <i className="fa-solid fa-chevron-down"></i>
                  </button>
                </div>
                <ul className={`mobile-submenu${isSubOpen ? ' open' : ''}`}>
                  {item.children.map((child) => (
                    <li key={child.to}>
                      <Link
                        to={child.to}
                        className={`mobile-submenu-link${child.to === pathname ? ' active' : ''}`}
                        onClick={() => setDrawerOpen(false)}
                      >
                        {child.mobileLabel || child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
