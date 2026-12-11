import KingsterPageTitle from '../components/KingsterPageTitle';
import usePageTitle from '../hooks/usePageTitle';

const PROGRAMS_FEES = [
  { no: 1, program: 'Master of Arts', requirements: '20 subjects', fee: 'Rs. 6000/= per subject' },
  { no: 2, program: 'Master of Divinity (Regular)', requirements: '30 subjects', fee: 'Rs. 6000/= per subject' },
  { no: 3, program: 'Master of Divinity (upgraders)', requirements: '20 subjects', fee: 'Rs. 6000/= per subject' },
];

const MTH_HYBRID_FEES = [
  { item: 'Admission Fee', year1: 'Rs.8,500/-', year2: '—' },
  { item: 'C Deposit', year1: 'Rs.2,000/-', year2: '—' },
  { item: 'Library Fee', year1: 'Rs.3,000/-', year2: 'Rs.3,000/-' },
  { item: 'Gen Fee', year1: 'Rs.6,000/-', year2: 'Rs.6,000/-' },
  { item: 'Graduation', year1: '—', year2: 'Rs.2,500/-' },
  { item: 'Hostel Fee', year1: 'Rs.6,000/-', year2: 'Rs.6,000/-' },
  { item: 'Thesis Fee', year1: '—', year2: 'Rs.10,000/-' },
  { item: 'Tuition Fee', year1: 'Rs.65,500/-', year2: 'Rs.65,500/-' },
  { item: 'Total Fee', year1: 'Rs.91000', year2: 'Rs.93,000', color: '#047857', bg: '#ecfdf5', bold: true },
  { item: 'TM Scholarship', year1: 'Rs.30,000/-', year2: 'Rs.30,000/-', color: '#1d4ed8', bg: '#eff6ff', bold: true },
  { item: 'Students actual Fee Payment', year1: 'Rs.60,000/-', year2: 'Rs.63,000/-', color: '#dc2626', bg: '#fef2f2', bold: true },
];

const DMIN_YEARS = [
  {
    title: 'Year I',
    rows: [
      { no: 1, item: 'Admission', amount: '5000' },
      { no: 2, item: 'Orientation Seminar Fee', amount: '12000' },
      { no: 3, item: 'Research Methodology Seminar Fee', amount: '12000' },
      { no: 4, item: 'Foundational course 1 Fee', amount: '12000' },
      { no: 5, item: 'Elective Course 1 fee', amount: '12000' },
      { no: 6, item: 'Total', amount: '50,000.00', isTotal: true },
    ],
  },
  {
    title: 'Year II',
    rows: [
      { no: 1, item: 'Foundational course 2 Fee', amount: '12000' },
      { no: 2, item: 'Foundational course 3 Fee', amount: '12000' },
      { no: 3, item: 'Practicum Course Fee', amount: '12000' },
      { no: 4, item: 'Thesis proposal seminar fee', amount: '12000' },
      { no: 5, item: 'Total', amount: '48,000.00', isTotal: true },
    ],
  },
  {
    title: 'Year III',
    rows: [
      { no: 1, item: 'Foundational course 4 Fee', amount: '12000' },
      { no: 2, item: 'Foundational course 5 Fee', amount: '12000' },
      { no: 3, item: 'Foundational Course 6 Fee', amount: '12000' },
      { no: 4, item: 'Total', amount: '36,000.00', isTotal: true },
    ],
  },
  {
    title: 'Year IV (Final Year)',
    rows: [
      { no: 1, item: 'Thesis Fee', amount: '30,000.00' },
      { no: 2, item: 'Transcript Fee', amount: '2,000.00' },
      { no: 3, item: 'Graduation Fee', amount: '3,000.00' },
      { no: 4, item: 'Total', amount: '35,000.00', isTotal: true },
    ],
  },
  {
    title: 'Year V',
    rows: [
      { no: 1, item: 'Course Extension Fee', amount: '10,000.00' },
      { no: 2, item: 'Thesis Late Fee', amount: '10,000.00' },
    ],
  },
];

const cardStyle = {
  background: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '10px',
  boxShadow: '0 6px 20px rgba(15, 23, 42, 0.05)',
  padding: '28px',
  marginBottom: '32px',
  overflowX: 'auto',
};

const sectionHeadingStyle = {
  color: '#192f59',
  fontSize: '22px',
  fontWeight: 700,
  margin: '0 0 16px',
  paddingBottom: '10px',
  borderBottom: '2px solid #0082fa',
};

export default function FeeStructurePage() {
  usePageTitle('FEE STRUCTURE – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        <KingsterPageTitle
          title="FEE STRUCTURE"
          backgroundImage="/assets/images/bachelorTH.jpg"
        />

        <div className="kingster-page-wrapper" id="kingster-page-wrapper" style={{ padding: '60px 0 80px', background: '#f8fafc' }}>
          <div className="kingster-content-container kingster-container" style={{ maxWidth: '960px', margin: '0 auto' }}>
            <div className="kingster-content-area kingster-item-pdlr kingster-sidebar-style-none clearfix">
              <div style={{ marginBottom: '28px' }}>
                <p style={{ margin: '0 0 4px', color: '#475569', fontSize: '14px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  COTR-Global Online
                </p>
                <h2 style={{ margin: 0, color: '#192f59', fontSize: '28px', fontWeight: 700 }}>
                  Fee Structure 2026-2027
                </h2>
              </div>

              {/* Programs 1-3 */}
              <div style={cardStyle}>
                <h3 style={sectionHeadingStyle}>M.A. &amp; M.Div. Programs</h3>
                <table style={{ margin: 0 }}>
                  <thead>
                    <tr>
                      <th style={{ width: '60px', textAlign: 'center' }}>#</th>
                      <th style={{ textAlign: 'left' }}>Program</th>
                      <th style={{ textAlign: 'center' }}>Requirements</th>
                      <th style={{ textAlign: 'center' }}>Fee</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PROGRAMS_FEES.map((row) => (
                      <tr key={row.no}>
                        <td style={{ textAlign: 'center', fontWeight: 600 }}>{row.no}</td>
                        <td style={{ fontWeight: 600, color: '#0f172a' }}>{row.program}</td>
                        <td style={{ textAlign: 'center' }}>{row.requirements}</td>
                        <td style={{ textAlign: 'center', fontWeight: 600, color: '#192f59' }}>{row.fee}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>


              {/* 5. Doctor of Ministry */}
              <div style={cardStyle}>
                <h3 style={sectionHeadingStyle}>4. Doctor of Ministry</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {DMIN_YEARS.map((year) => (
                    <div key={year.title}>
                      <h4
                        style={{
                          margin: '0 0 10px',
                          color: '#192f59',
                          fontSize: '17px',
                          fontWeight: 700,
                          display: 'inline-block',
                          background: '#e0f2fe',
                          padding: '5px 14px',
                          borderRadius: '6px',
                          borderLeft: '4px solid #0082fa',
                        }}
                      >
                        {year.title}
                      </h4>
                      <table style={{ margin: 0 }}>
                        <thead>
                          <tr>
                            <th style={{ width: '60px', textAlign: 'center' }}>#</th>
                            <th style={{ textAlign: 'left' }}>Particulars</th>
                            <th style={{ width: '180px', textAlign: 'right' }}>Amount (Rs.)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {year.rows.map((row) => (
                            <tr
                              key={`${year.title}-${row.no}`}
                              style={row.isTotal ? { backgroundColor: '#eff6ff' } : undefined}
                            >
                              <td style={{ textAlign: 'center', fontWeight: row.isTotal ? 700 : 500 }}>
                                {row.no}
                              </td>
                              <td style={{ fontWeight: row.isTotal ? 700 : 500, color: row.isTotal ? '#192f59' : '#1e293b' }}>
                                {row.item}
                              </td>
                              <td style={{ textAlign: 'right', fontWeight: row.isTotal ? 700 : 600, color: row.isTotal ? '#192f59' : '#0f172a' }}>
                                {row.amount}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
