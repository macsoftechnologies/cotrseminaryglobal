export const NAV_ITEMS = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'About Us',
    to: '/about-us',
    children: [
      { label: 'ABOUT US OVERVIEW', mobileLabel: 'Overview', to: '/about-us' },
      { label: 'AFFILIATION & ACCREDITATION', mobileLabel: 'Affiliation & Accreditation', to: '/affiliation-accridiation' },
      { label: 'STATEMENT OF FAITH', mobileLabel: 'Statement of Faith', to: '/statement-of-faith' },
    ],
  },
  {
    label: 'Messages',
    to: null,
    children: [
      { label: 'PRESIDENT WELCOME LETTER', mobileLabel: 'President Welcome Letter', to: '/president-welcome-letter' },
      { label: 'PRINCIPAL-DEAN WELCOME LETTER', mobileLabel: 'Principal-Dean Welcome Letter', to: '/deans-message' },
    ],
  },
  {
    label: 'Academics',
    to: null,
    children: [
      { label: 'PEDAGOGY', mobileLabel: 'Pedagogy', to: '/pedagogy' },
      { label: 'DEPARTMENTS', mobileLabel: 'Departments', to: '/departments' },
      { label: 'FACULTY', mobileLabel: 'Faculty', to: '/faculty' },
      { label: 'INTERNATIONAL STUDENTS', mobileLabel: 'International Students', to: '/international-students' },
    ],
  },
  {
    label: 'Courses -GO',
    to: '/courses-go',
    children: [
      { label: 'MASTER OF ARTS', mobileLabel: 'Master of Arts', to: '/master-of-arts' },
      { label: 'MASTER OF DIVINITY (Regular)', mobileLabel: 'Master of Divinity (Regular)', to: '/master-of-divinity-regular' },
      { label: 'MASTER OF DIVINITY (B.Th. Upgraders)', mobileLabel: 'Master of Divinity (B.Th. Upgraders)', to: '/master-of-divinity-b-th-upgraders' },
      { label: 'M. TH. OLD TESTAMENT', mobileLabel: 'M.Th. Old Testament', to: '/m-th-old-testament' },
      { label: 'M.Th. MISSIOLOGY & CHURCH HISTORY (Hybrid Model)', mobileLabel: 'M.Th. Missiology & Church History', to: '/m-th-missiology-church-history-hybrid-model' },
      { label: 'DOCTOR OF MINISTRY', mobileLabel: 'Doctor of Ministry', to: '/doctor-of-ministry' },
      { label: 'FEE STRUCTURE', mobileLabel: 'Fee Structure', to: '/fee-structure' },
    ],
  },
  {
    label: 'Admissions',
    to: null,
    children: [
      { label: 'WELCOME CENTER', mobileLabel: 'Welcome Center', to: '/welcome-center' },
      { label: 'ADMISSION PROCESS', mobileLabel: 'Admission Process', to: '/admission-process' },
      { label: 'APPLY ONLINE', mobileLabel: 'Apply Online', to: '/apply-online' },
      { label: 'FAQs', mobileLabel: 'FAQs', to: '/faqs' },
    ],
  },
  {
    label: 'Resources',
    to: null,
    children: [
      { label: 'MENTOR REPORT', mobileLabel: 'Mentor Report', to: '/mentor-report-form' },
      { label: 'MENTOR AGREEMENT', mobileLabel: 'Mentor Agreement', to: '/mentoring-agreement-form' },
      { label: 'JOB DESCRIPTION OF MENTOR (for M.Div./M.A./D.Min.)', mobileLabel: 'Job Description of Mentor (for M.Div./M.A./D.Min.)', to: '/go-mentor-jd' },
      { label: 'PASTOR LETTER', mobileLabel: 'Pastor Letter', to: '/pastor-letter' },
    ],
  },
  {
    label: 'Contact',
    to: '/contact',
  },
];

export const SOCIAL_LINKS = [
  {
    title: 'Facebook',
    href: 'https://www.facebook.com/cotrindia/',
    iconClass: 'fa-brands fa-facebook-f',
  },
  {
    title: 'LinkedIn',
    href: '#',
    iconClass: 'fa-brands fa-linkedin-in',
  },
  {
    title: 'Twitter',
    href: '#',
    iconClass: 'fa-brands fa-twitter',
  },
  {
    title: 'YouTube',
    href: 'https://www.youtube.com/channel/UCyd8XL30Dh9sQYbj_OGXRBg',
    iconClass: 'fa-brands fa-youtube',
  },
];
