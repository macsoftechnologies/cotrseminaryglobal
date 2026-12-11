import KingsterPageTitle from '../components/KingsterPageTitle';
import MajorsGrid from '../components/MajorsGrid';
import usePageTitle from '../hooks/usePageTitle';

export default function DoctorOfMinistryPage() {
  usePageTitle("DOCTOR OF MINISTRY – COTR Seminary");

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        <KingsterPageTitle
          title={"DOCTOR OF MINISTRY"}
          backgroundImage={"/assets/images/IMG_2805.jpg"}
        />

        <div className="kingster-page-wrapper" id="kingster-page-wrapper">
          <div className="kingster-content-container kingster-container">
            <div className="kingster-content-area kingster-item-pdlr kingster-sidebar-style-none clearfix">
              <p>
                <span style={{ fontSize: '14pt', color: '#ff0000' }}>
                  <strong>COTR Global Online (GO)</strong>
                </span>
                <br />
                <span style={{ color: '#ff0000' }}>
                  <strong>Doctor of Ministry (D. Min.) Program (2026–2027)</strong>
                </span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                  COTRTS-GO provides a hybrid model of the D. Min. program to enable and equip
                  Christian leaders, pastors, lay leaders, and professionals to upgrade their
                  theological education with a professional doctoral degree.
                </span>
              </p>

              <p>
                <span style={{ color: '#0000ff' }}>
                  <strong>The Objectives of the Program</strong>
                </span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                  • To provide opportunities to explore a particular area of interest in ministry
                  in-depth.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  • To enhance the professional depth and direction; gain theological knowledge and
                  understanding with developing skills for relevant practices of ministry/mission.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  • To acquire knowledge, critical insights, and skills for leadership within the
                  Church and the community.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  • To enhance the ability to think theologically/missiologically about contemporary
                  ministry/mission challenges.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  • To develop skills in high-level applied biblical research in a
                  significant/focused area of ministry/mission.
                </span>
              </p>

              <p>
                <span style={{ color: '#0000ff' }}>
                  <strong>Program Overview</strong>
                </span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                  The COTRTS-GO D. Min. program, specializing in Missiology and Ministry, is
                  designed for professionals, lay leaders, Christian leaders, pastors, and those who
                  work in Christian NGOs to pursue higher theological studies within three to five
                  years. This doctoral program ensures that students excel in academic and field
                  research. It follows a hybrid model with online and on-campus training to study
                  while remaining in their workplace, visiting the campus to attend a few modules,
                  and using library resources.
                </span>
              </p>

              <p>
                <span style={{ color: '#0000ff' }}>
                  <strong>Eligibility</strong>
                </span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                  1. Those with M.Div., BD, and M.Th. from ATA/SSC have at least a B+ grade or
                  equivalent. Candidates with B and B- grades in M.Div./BD (ATA/SSC) are required to
                  do additional courses (15 credits) and pass the qualifying exams with an overall
                  B+ grade.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  2. A minimum of 5 years of ministry experience in Church or any ministry.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  3. A lay leader making significant contributions to the church ministries and is
                  interested in higher theological education.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  4. A sponsorship letter from their Church organization or family.
                </span>
                <br />
                <span style={{ color: '#000000' }}>5. Passing Entrance interview.</span>
              </p>

              <p>
                <span style={{ color: '#0000ff' }}>
                  <strong>Graduation Requirements</strong>
                </span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                  • Appropriate demonstration of the expected graduate profile for this award.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  • Successful completion of 45 credit units inclusive of a project or thesis of
                  50,000 words.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  • An assessment of character and spiritual development that meets set
                  requirements/standards and, ideally, some education training.
                </span>
              </p>

              <p>
                <span style={{ color: '#0000ff' }}>
                  <strong>Course Requirement</strong>
                </span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                  The course comprises 45 credit hours, with Ten modules and a thesis.
                </span>
              </p>
              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  boxShadow: '0 6px 20px rgba(15, 23, 42, 0.05)',
                  padding: '24px',
                  margin: '16px 0 28px',
                  overflowX: 'auto',
                }}
              >
                <table style={{ margin: 0 }}>
                  <thead>
                    <tr>
                      <th style={{ width: '60px', textAlign: 'center' }}>#</th>
                      <th style={{ textAlign: 'left' }}>Subjects</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      'D. Min. 001. Research Methodology',
                      'D. Min. 002. Biblical Theology of Mission',
                      'D. Min. 003. History of Missions',
                      'D. Min. 004. Tribal Mission',
                      'D. Min. 005. Missional leadership',
                      'D. Min. 006. Church Growth Studies',
                      'D. Min. 007. Mission and Hermeneutics',
                      'D. Min. 008. Methodological Contextual Issues in Mission',
                      'D. Min. 009. Urban Mission',
                      'D. Min. 010. Missional Leadership',
                      'D. Min. 011. Cultural Anthropology',
                      'D. Min. 111. History of Ecumenical Movements',
                      'D. Min. 222. Christian Response to People of other faiths',
                      'D. Min. 333. Introduction to Communication',
                      'Thesis',
                      'Comprehensive exam',
                    ].map((subject, idx) => (
                      <tr key={`${idx + 1}-${subject}`}>
                        <td style={{ textAlign: 'center', fontWeight: 600 }}>{idx + 1}</td>
                        <td style={{ color: '#1e293b', fontWeight: 500 }}>{subject}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p style={{ marginTop: '20px' }}>
                <span style={{ color: '#0000ff' }}>
                  <strong>Program Duration</strong>
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  A student who cannot complete their dissertation project within the stipulated time
                  of four years from the date of registration may apply for an extension to the
                  Academic Dean, COTRTS, before the expiry of the registration with the endorsement
                  from their Supervisor. The registration extension shall depend upon the decision
                  of the “Doctoral Committee.” A student may be granted a maximum of a 1-year
                  extension. The extension fee will be collected in such cases as per the
                  seminary&apos;s policy.
                </span>
              </p>

              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  boxShadow: '0 6px 20px rgba(15, 23, 42, 0.05)',
                  padding: '24px',
                  margin: '16px 0 28px',
                  overflowX: 'auto',
                }}
              >
                <h3
                  style={{
                    color: '#192f59',
                    fontSize: '20px',
                    fontWeight: 700,
                    margin: '0 0 20px',
                    paddingBottom: '10px',
                    borderBottom: '2px solid #0082fa',
                  }}
                >
                  D. Min. Fee
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {[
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
                  ].map((year) => (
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

              <p style={{ marginTop: '20px' }}>
                <span style={{ color: '#0000ff' }}>
                  <strong>Additional Fee</strong>
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  Yearly Hostel fee of Rs 6000 (for the first two years – 2 visits – each 2 weeks
                  duration)
                </span>
                <br />
                <span style={{ color: '#000000' }}>Graduation Fee Rs. 3000/= (Final Year)</span>
                <br />
                <span style={{ color: '#000000' }}>Transcript Fee Rs. 1500/= (Final year)</span>
                <br />
                <span style={{ color: '#000000' }}>Course extension fee (for one year only):</span>
                <br />
                <span style={{ color: '#000000' }}>1. Course Extension Fee: Rs. 10,000.00</span>
                <br />
                <span style={{ color: '#000000' }}>2. Thesis Late Fee: Rs. 10,000.00</span>
              </p>

              <p>
                <strong>
                  <span style={{ color: '#000000' }}>Fee Payment Mode</span>
                </strong>
                <br />
                <span style={{ color: '#000000' }}>Online payment</span>
                <br />
                <strong>
                  <span style={{ color: '#000000' }}>Accreditation</span>
                </strong>
                <br />
                <span style={{ color: '#000000' }}>In the process of ATA accreditation</span>
                <br />
                <strong>
                  <span style={{ color: '#000000' }}>Direction for Application</span>
                </strong>
                <br />
                <span style={{ color: '#000000' }}>
                  • Apply online at www.cotrseminary.com with supporting documents
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  • Wait for a reply and instructions regarding the interview and examination
                </span>
                <br />
                <span style={{ color: '#ff0000' }}>
                  <strong>Contact and Address</strong>
                </span>
                <br />
                <span style={{ color: '#000000' }}>• Website: www.cotrseminary.com</span>
                <br />
                <span style={{ color: '#000000' }}>• Email Enquiry 1: deancotrgo@gmail.com</span>
                <br />
                <span style={{ color: '#000000' }}>• E-mail Enquiry 2: principal@cotr.in</span>
                <br />
                <span style={{ color: '#000000' }}>• Mobile: 8149724616 / 9443887229</span>
              </p>
              <p>&nbsp;</p>

            </div>
          </div>
          <div className="gdlr-core-page-builder-body">
            <div className="gdlr-core-pbf-section">
              <div className="gdlr-core-pbf-section-container gdlr-core-container clearfix">
                <MajorsGrid />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
