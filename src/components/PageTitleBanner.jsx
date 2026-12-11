import { Link } from 'react-router-dom';

export default function PageTitleBanner({
  title,
  subtitle,
  backgroundImage = '/assets/images/back.jpg',
  breadcrumbs,
}) {
  return (
    <section
      className="page-title-banner"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      <div className="page-title-overlay"></div>
      <div className="container">
        <div className="page-title-content">
          {subtitle && <span className="page-title-subtitle">{subtitle}</span>}
          <h1 className="page-title-heading">{title}</h1>
          {breadcrumbs && breadcrumbs.length > 0 && (
            <div className="breadcrumbs" style={{ marginTop: '12px' }}>
              {breadcrumbs.map((crumb, idx) => (
                <span key={crumb.label}>
                  {idx > 0 && <span style={{ margin: '0 8px' }}>/</span>}
                  {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
