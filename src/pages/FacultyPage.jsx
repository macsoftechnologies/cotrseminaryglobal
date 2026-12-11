import usePageTitle from '../hooks/usePageTitle';

const FACULTY_TEAM = [
  {
    name: 'Rev. Dr. Pari Titus',
    role: 'Dean, COTR Global Online Program',
    degrees: 'B.Th., B.D., M.Th., Ph.D. in Missiology',
    specialization: 'Department of Missions & Executive Leadership',
    email: 'principal@cotr.in; dean.cotrgo@gmail.com',
    phone: '+91-9443887229',
    image: '/assets/images/faculty/image1.jpeg',
    bio: 'Rev. Dr. Pari Titus currently serves as the Principal of COTR Theological Seminary and the Dean of the COTR Global Online Program. A respected theological educator and missiologist, Dr. Titus brings decades of leadership and ministry experience to the seminary. Hailing from Salem, Tamil Nadu, Dr. Titus holds a B.Th. from South India Biblical Seminary (SIBS), and both B.D. and M.Th. from Union Biblical Seminary (UBS), Pune. He completed his Ph.D. in Missiology at the Center for Intercultural and Missiological Engagement (CIME), Bangalore. From 1982 to 2007, he served as the Principal of Bethel Bible Institute, Salem, and as Executive Director of Bethel Agricultural Fellowship (2007–2016). He is an ordained Presbyter of the Church of North India.',
  },
  {
    name: 'Rev. Dr. Michael Kumar Chatterjee',
    role: 'Professor of Church History, Principal and Dean, M.Th. Studies',
    degrees: 'B.D., M.Th., D.Th.',
    specialization: 'Department of History of Christianity',
    email: 'michaelchatt@yahoo.co.in',
    phone: '+91-9595682806',
    image: '/assets/images/faculty/image2.jpeg',
    bio: 'Dr. Michael Kumar Chatterjee is from Kolkata, West Bengal. He earned his B.D., M.Th., and D.Th. degrees from the Senate of Serampore College (University). With over 15 years of experience in teaching graduate and postgraduate students in History of Christianity and Missiology across various Senate and ATA institutions, he serves as the Dean of the History of Christianity Department at COTRTS.',
  },
  {
    name: 'Rev. Dr. Dasan Jeyaraj',
    role: 'Professor of Missions & Dean of Ph.D. Studies',
    degrees: 'B.Th., B.D., M.Th., M.A., Ph.D. in Missions',
    specialization: 'Department of Missions, History and Contextual Theology',
    email: 'Jeyaraj.dasan@gmail.com',
    phone: '+91-8008004726',
    image: '/assets/images/faculty/image3.jpeg',
    bio: 'Rev. Dr. Dasan Jeyaraj comes from Sawyerpuram, Tamil Nadu. He did his B.Th. at South India Biblical Seminary (SIBS) with three awards, BD and M.Th. at Union Biblical Seminary (UBS) Pune, M.A. at Annamalai University, and Ph.D. in Missions at Utrecht University, The Netherlands. He has published more than 15 articles, edited several books, and authored a book. In COTR, he serves as the Dean of Ph.D. program and adviser to the GO program.',
  },
  {
    name: 'Rev. Mathew Jacob',
    role: 'Lecturer, New Testament Studies & Registrar',
    degrees: 'M.A., B.Th., M.Div., M.Th.',
    specialization: 'Department of New Testament Studies',
    email: 'registrar@cotr.in',
    phone: '+91-9490074897, +91-7780442559',
    image: '/assets/images/faculty/image4.jpeg',
    bio: 'Rev. Mathew Jacob, originally from Kerala, is a seasoned minister, administrator, and theological educator. He holds an M.A. in Philosophy from Andhra University, and B.Th., M.Div., and M.Th. from COTR Theological Seminary. Since 1998, he has been serving at COTR Theological Seminary as the Registrar, overseeing academic records, student affairs, and institutional processes. He also serves as the Vice President of the New Testament Church of India.',
  },
  {
    name: 'Rev. Hirendra Prasad',
    role: 'Lecturer, New Testament Studies (On Study Leave)',
    degrees: 'B.A., M.Div., M.Th. (New Testament)',
    specialization: 'Department of New Testament Studies',
    email: 'hirendra79@gmail.com',
    phone: '+91-9912132962',
    image: '/assets/images/faculty/image5.jpeg',
    bio: 'Rev. Hirendra Prasad hails from Odisha. He holds a B.A. from Berhampur University, M.Div. from South India Baptist Bible College and Seminary, Coimbatore, and M.Th. in New Testament from Hindustan Bible Institute and College, Chennai. Rev. Hirendra joined COTR Theological Seminary in 2014 and has served as Academic Dean, overseeing academic development and administration.',
  },
  {
    name: 'Dr. Amruta Bag',
    role: 'Associate Professor, Missions & Academic Dean',
    degrees: 'B.Th., M.Div., M.Th., Ph.D. in Theological Studies',
    specialization: 'Department of Missions',
    email: 'dean@cotr.in',
    phone: '+91-9437954776',
    image: '/assets/images/faculty/image6.jpeg',
    bio: 'Dr. Amruta Bag is from Kalahandi, Odisha. He earned his B.Th. from Beersheba Theological College, Punjab; M.Div. from Susamachar Theological College, Bhopal; M.Th. and Ph.D. in theological studies with specialization in mission from Ebenezer Theological Seminary, Kerala. Formerly Dean of Academics at Berachah Institute, Himachal Pradesh, he has published numerous articles and three books.',
  },
  {
    name: 'Rev. Dr. Mighty Porus',
    role: 'Associate Professor, Church History',
    degrees: 'B.Th., M.Div., M.Th., Ph.D. in Church History',
    specialization: 'Department of History of Christianity',
    email: 'mightyporus@gmail.com',
    phone: '+91-9052772252',
    image: '/assets/images/faculty/image7.jpeg',
    bio: 'Dr. Mighty Porus earned his B.Th. from Maranatha Training Institute, Chennai, and received M.Div., M.Th., and Ph.D. in History of Christianity from Ebenezer Theological Seminary, Kerala. He previously served as Academic Dean at Maranatha Theological Seminary, Hyderabad, and currently serves as an ordained pastor and faculty member at COTRTS.',
  },
  {
    name: 'Dr. K.S. John',
    role: 'Associate Professor, Religion & Philosophy',
    degrees: 'B.Th., M.Div., M.Th., Ph.D. in Religion and Philosophy',
    specialization: 'Department of Religion & Philosophy',
    email: 'johnks3077@gmail.com',
    phone: '+91-9542261060',
    image: '/assets/images/faculty/image8.jpeg',
    bio: 'Dr. K.S. John, born in Ranni, Kerala and residing in Bheemunipatnam, Visakhapatnam. He completed B.Th. and M.Div. at COTRTS, Visakhapatnam, and M.Th. and Ph.D. at Acts Academy of Higher Education, Bengaluru. He served as an IEM missionary from 2002 to 2009 and currently pastors Ebenezer Prarthana Mandiram.',
  },
  {
    name: 'Mrs. Helen Johnson Titus',
    role: 'Lecturer, Mission Studies & Treasurer – COTRCOM & NTC',
    degrees: 'B.A., M.A., M.Div., M.Th. in Missions',
    specialization: 'Department of Mission Studies',
    email: 'helen@cotr.in',
    phone: '+91-9505337512',
    image: 'https://cotr.in/wp-content/uploads/2018/12/06-1.png',
    bio: 'Mrs. Helen Johnson Titus holds a B.A. from Osmania University, M.A. from Andhra University, and M.Div. and M.Th. in Missions from COTR Theological Seminary. She serves as Treasurer of the Board for COTRCOM and NTC, Principal of Nava Jeevan Christian Junior College, and Correspondent of Nava Jeevan Public School.',
  },
  {
    name: 'Dr. Pauline Titus',
    role: 'Faculty Member & Scholar',
    degrees: 'B.Th., B.D., D.Min.',
    specialization: 'Department of Biblical Studies',
    email: 'paulinebethel@ymail.com',
    phone: '+91-9443887329',
    image: '/assets/images/faculty/image9.jpeg',
    bio: 'Hailing from Salem, Tamil Nadu, Dr. Pauline Titus holds a B.Th. from Hindustan Bible Institute and B.D. from Serampore. She completed a special 2-year Biblical Languages program (Greek and Hebrew) at UBS, Pune, and earned her Doctorate in Christian Ministry (D.Min.) from the Senate of Serampore. She served as Dean of Students at Bethel Bible Institute from 1989 to 2016 and has been serving COTRTS since 2017.',
  },
  {
    name: 'Mrs. Jerusha Lochman',
    role: 'Dean of Women',
    degrees: 'B.Th., M.Div., M.A. (Psychology & Counseling in progress)',
    specialization: "Department of Women's Studies & Counseling",
    email: 'jerushalochman@gmail.com',
    phone: '+91-7092316978',
    image: '/assets/images/faculty/image10.jpeg',
    bio: 'Jerusha Lochman hails from Jeypore, Odisha. She earned her B.Th. at New Life College, Bangalore, and M.Div. at COTRTS. She previously served as Dean of Women at Doulos Theological College and is currently pursuing her M.A. in Psychology and Counseling as well as M.Th. in History of Christianity.',
  },
  {
    name: 'Rev. Bandi Rajasekhar',
    role: 'Assistant Professor, Church History & Mission',
    degrees: 'B.Th., M.Div., M.Th., Ph.D. Candidate in Missiology',
    specialization: 'Department of Church History & Mission',
    email: 'bandirajasekhar7@cotr.in',
    phone: '+91-9603618492',
    image: '/assets/images/faculty/image11.jpeg',
    bio: 'Rev. Bandi Rajasekhar hails from Telangana. He completed B.Th. at Beersheba Theological College, M.Div. at South India Biblical Seminary, and M.Th. at COTRTS, where he is currently pursuing his Ph.D. in Missiology. He is an ordained priest in the Anglican Episcopal Church and has served as a faculty member at COTRTS since 2013.',
  },
  {
    name: 'Rev. Odugu Raja Babu',
    role: 'Assistant Professor, Religion & Mission Studies',
    degrees: 'B.Th., M.Div., M.Phil., Ph.D. Candidate in Missiology',
    specialization: 'Department of Religion & Mission Studies',
    email: 'rajababu@cotr.in',
    phone: '+91-9000408754',
    image: '/assets/images/faculty/image12.jpeg',
    bio: 'Rev. Odugu Raja Babu hails from Machilipatnam, Andhra Pradesh. He earned his B.Th. from Jesus and Friends Bible College, M.Div. at SAILCS, and M.Phil. in Study of Religions (specializing in Hinduism) through Martin Luther Christian University at SAIACS, Bengaluru. He is an ordained minister pursuing his Ph.D. at COTRTS.',
  },
  {
    name: 'Mr. Monceymon Joseph',
    role: 'Lecturer, Missions Studies',
    degrees: 'B.Th., M.Div., M.Th. (Missiology), B.Tech., M.A. (Sociology), M.Lib.I.Sc.',
    specialization: 'Department of Missions Studies',
    email: 'monceymonjoseph@cotr.in',
    phone: '+91-8919676110',
    image: '/assets/images/faculty/image13.png',
    bio: 'Mr. Monceymon Joseph hails from Kerala. He holds a B.Th. from Faith Bible College, M.Div. and M.Th. in Missiology from New Life Biblical Seminary, alongside a B.Tech. in Electronics & Communication from CUSAT and M.A. in Sociology. He has been serving as a faculty member in Missions at COTRTS since September 2018.',
  },
  {
    name: 'O M Prakash',
    role: 'Faculty Member',
    degrees: 'B.Th., M.Div., M.Th. (New Testament)',
    specialization: 'Department of New Testament',
    email: 'Prakash0292@gmail.com',
    phone: '+91-9493383214',
    image: '/assets/images/faculty/image14.jpeg',
    bio: 'R. Om Prakash is from Tamil Nadu and grew up in Hyderabad. He completed B.Th. from COTRTS (2010–2013), M.Div. at Antioch Biblical Seminary (2013–2015), and M.Th. in New Testament at Hindustan Bible Institute, Chennai (2016–2019). He previously served as Vice-Principal at Koinonia College of Theology.',
  },
  {
    name: 'Rev. Dr. Abraham Saggu',
    role: 'Head of the Department, OT Studies',
    degrees: 'B.Th., B.D., M.Th., M.A. (Philosophy), Ph.D. in Old Testament',
    specialization: 'Department of Old Testament Studies',
    email: 'saggua.abraham2@gmail.com',
    phone: '+91-9844061891',
    image: '/assets/images/faculty/image15.jpeg',
    bio: 'Dr. Abraham Saggu hails from Telangana. He completed B.Th. from HBI Chennai, B.D. from UBS Pune, M.Th. from UTC Bangalore, M.A. from Osmania University, and Ph.D. from Mysore University (SAIACS). He has published 15 articles and serves as Head of the Old Testament Department.',
  },
  {
    name: 'Mr. Samuel Smith',
    role: 'Media Manager',
    degrees: 'B.Th., B.A. (Public Administration)',
    specialization: 'Media & Communication Department',
    email: 'media@cotr.in',
    phone: '+91-9177843173',
    image: '/assets/images/faculty/image16.jpeg',
    bio: 'Mr. Samuel is from Vijayawada and holds a B.Th. as well as B.A. from IGNOU. Combining theological training with audio/video expertise, he served with Operation Mobilization (OM) India from 2005 to 2016. Since May 2016, he serves as Media Manager for the COTR Media Department.',
  },
  {
    name: 'Rev. Sam K. Thomas',
    role: 'Assistant Professor, Mission & Intercultural Studies / General Administrator',
    degrees: 'B.Th., B.D., M.B.A., Ph.D. Candidate in Christian Studies',
    specialization: 'Department of Mission & Intercultural Studies',
    email: 'samthomas@cotr.in',
    phone: '+91-8080803442',
    image: '/assets/images/faculty/image17.png',
    bio: 'Rev. Sam K. Thomas serves as a pastor-teacher with over 25 years of experience in pastoral ministry and theological education across India, Qatar, Oman, and Pune. He earned his B.Th. (2005) and B.D. (2009) from Serampore University and MBA (2016) from Amity University. He is the founder of Christ Generation Assemblies.',
  },
];

export default function FacultyPage() {
  usePageTitle('FACULTY – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{ backgroundImage: "url('/assets/images/Faculty.jpg')" }}
        >
          <div className="kingster-header-transparent-substitute"></div>
          <div className="kingster-page-title-overlay"></div>
          <div className="kingster-page-title-container kingster-container">
            <div className="kingster-page-title-content kingster-item-pdlr">
              <h1 className="kingster-page-title" style={{ color: '#ffffff' }}>
                FACULTY
              </h1>
            </div>
          </div>
        </div>

        <div className="kingster-page-wrapper" id="kingster-page-wrapper" style={{ padding: '60px 0 80px' }}>
          <div className="kingster-content-container kingster-container">
            <div className="kingster-content-area kingster-item-pdlr kingster-sidebar-style-none clearfix">
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2 style={{ color: '#192f59', fontWeight: 700, marginBottom: '10px' }}>
                  Our Faculty Team
                </h2>
                <p style={{ color: '#475569', fontSize: '16px', maxWidth: '720px', margin: '0 auto' }}>
                  Dedicated scholars, pastors, and mentors committed to spiritual formation,
                  academic rigor, and practical ministry preparation
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                {FACULTY_TEAM.map((member) => (
                  <div
                    key={member.name}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '24px',
                      padding: '24px',
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '10px',
                      boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
                      alignItems: 'flex-start',
                    }}
                  >
                    <img
                      loading="lazy"
                      src={member.image}
                      alt={member.name}
                      style={{
                        width: '150px',
                        height: '190px',
                        objectFit: 'cover',
                        objectPosition: 'top center',
                        borderRadius: '8px',
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: '1 1 320px' }}>
                      <h3 style={{ margin: '0 0 4px', color: '#192f59', fontSize: '20px', fontWeight: 700 }}>
                        {member.name}
                      </h3>
                      <p style={{ margin: '0 0 6px', color: '#0082fa', fontWeight: 600, fontSize: '15px' }}>
                        {member.role}
                      </p>
                      <p style={{ margin: '0 0 4px', color: '#334155', fontSize: '14px' }}>
                        <strong>Degrees:</strong> {member.degrees}
                      </p>
                      <p style={{ margin: '0 0 8px', color: '#334155', fontSize: '14px' }}>
                        <strong>Specialization:</strong> {member.specialization}
                      </p>
                      <p style={{ margin: '0 0 12px', color: '#1e293b', fontSize: '15px', lineHeight: 1.7, textAlign: 'justify' }}>
                        {member.bio}
                      </p>
                      <p style={{ margin: 0, fontSize: '14px', color: '#0f172a' }}>
                        <strong>Email:</strong>{' '}
                        <span style={{ color: '#0000ff' }}>{member.email}</span>
                        {'  |  '}
                        <strong>Phone:</strong> {member.phone}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
