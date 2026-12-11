import { Link } from 'react-router-dom';

const MAJORS = [
  { label: 'D.MIN', to: '/doctor-of-ministry' },
  { label: 'M.DIV upgrade', to: '/master-of-divinity-b-th-upgraders' },
  { label: 'M.DIV', to: '/master-of-divinity-regular' },
  { label: 'M.A', to: '/master-of-arts' },
];

export default function MajorsGrid({ style }) {
  return (
    <div
      className="majors-program-boxes"
      style={{
        marginTop: '45px',
        borderTop: '2px solid #e2e8f0',
        paddingTop: '35px',
        marginBottom: '30px',
        width: '100%',
        ...style,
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
  );
}
