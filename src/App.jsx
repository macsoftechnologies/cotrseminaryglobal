import { Navigate, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Layout from './layouts/Layout';

import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import AffiliationAccreditationPage from './pages/AffiliationAccreditationPage';
import StatementOfFaithPage from './pages/StatementOfFaithPage';
import PresidentWelcomeLetterPage from './pages/PresidentWelcomeLetterPage';
import DeansMessagePage from './pages/DeansMessagePage';
import PrincipalsWelcomeLetterPage from './pages/PrincipalsWelcomeLetterPage';
import PedagogyPage from './pages/PedagogyPage';
import DepartmentsPage from './pages/DepartmentsPage';
import FacultyPage from './pages/FacultyPage';
import InternationalStudentsPage from './pages/InternationalStudentsPage';
import CoursesGoPage from './pages/CoursesGoPage';
import MasterOfArtsPage from './pages/MasterOfArtsPage';
import MasterOfDivinityRegularPage from './pages/MasterOfDivinityRegularPage';
import MasterOfDivinityUpgradersPage from './pages/MasterOfDivinityUpgradersPage';
import MThOldTestamentPage from './pages/MThOldTestamentPage';
import MThMissiologyChurchHistoryPage from './pages/MThMissiologyChurchHistoryPage';
import DoctorOfMinistryPage from './pages/DoctorOfMinistryPage';
import FeeStructurePage from './pages/FeeStructurePage';
import WelcomeCenterPage from './pages/WelcomeCenterPage';
import AdmissionProcessPage from './pages/AdmissionProcessPage';
import ApplyOnlinePage from './pages/ApplyOnlinePage';
import FaqsPage from './pages/FaqsPage';
import MentorReportFormPage from './pages/MentorReportFormPage';
import MentoringAgreementFormPage from './pages/MentoringAgreementFormPage';
import GoMentorJdPage from './pages/GoMentorJdPage';
import PastorLetterPage from './pages/PastorLetterPage';
import ContactPage from './pages/ContactPage';

const ROUTES = [
  { path: '/', element: <HomePage /> },
  { path: '/index.html', element: <Navigate to="/" replace /> },
  { path: '/about-us', element: <AboutUsPage /> },
  { path: '/about-us.html', element: <Navigate to="/about-us" replace /> },
  { path: '/affiliation-accridiation', element: <AffiliationAccreditationPage /> },
  { path: '/affiliation-accridiation.html', element: <Navigate to="/affiliation-accridiation" replace /> },
  { path: '/statement-of-faith', element: <StatementOfFaithPage /> },
  { path: '/statement-of-faith.html', element: <Navigate to="/statement-of-faith" replace /> },
  { path: '/president-welcome-letter', element: <PresidentWelcomeLetterPage /> },
  { path: '/president-welcome-letter.html', element: <Navigate to="/president-welcome-letter" replace /> },
  { path: '/deans-message', element: <DeansMessagePage /> },
  { path: '/deans-message.html', element: <Navigate to="/deans-message" replace /> },
  { path: '/principals-welcome-letter', element: <PrincipalsWelcomeLetterPage /> },
  { path: '/principals-welcome-letter.html', element: <Navigate to="/principals-welcome-letter" replace /> },
  { path: '/pedagogy', element: <PedagogyPage /> },
  { path: '/pedagogy.html', element: <Navigate to="/pedagogy" replace /> },
  { path: '/departments', element: <DepartmentsPage /> },
  { path: '/departments.html', element: <Navigate to="/departments" replace /> },
  { path: '/faculty', element: <FacultyPage /> },
  { path: '/faculty.html', element: <Navigate to="/faculty" replace /> },
  { path: '/international-students', element: <InternationalStudentsPage /> },
  { path: '/international-students.html', element: <Navigate to="/international-students" replace /> },
  { path: '/courses-go', element: <CoursesGoPage /> },
  { path: '/courses-go.html', element: <Navigate to="/courses-go" replace /> },
  { path: '/master-of-arts', element: <MasterOfArtsPage /> },
  { path: '/master-of-arts.html', element: <Navigate to="/master-of-arts" replace /> },
  { path: '/master-of-divinity-regular', element: <MasterOfDivinityRegularPage /> },
  { path: '/master-of-divinity-regular.html', element: <Navigate to="/master-of-divinity-regular" replace /> },
  { path: '/master-of-divinity-b-th-upgraders', element: <MasterOfDivinityUpgradersPage /> },
  { path: '/master-of-divinity-b-th-upgraders.html', element: <Navigate to="/master-of-divinity-b-th-upgraders" replace /> },
  { path: '/m-th-old-testament', element: <MThOldTestamentPage /> },
  { path: '/m-th-old-testament.html', element: <Navigate to="/m-th-old-testament" replace /> },
  { path: '/m-th-missiology-church-history-hybrid-model', element: <MThMissiologyChurchHistoryPage /> },
  { path: '/m-th-missiology-church-history-hybrid-model.html', element: <Navigate to="/m-th-missiology-church-history-hybrid-model" replace /> },
  { path: '/doctor-of-ministry', element: <DoctorOfMinistryPage /> },
  { path: '/doctor-of-ministry.html', element: <Navigate to="/doctor-of-ministry" replace /> },
  { path: '/fee-structure', element: <FeeStructurePage /> },
  { path: '/fee-structure.html', element: <Navigate to="/fee-structure" replace /> },
  { path: '/welcome-center', element: <WelcomeCenterPage /> },
  { path: '/welcome-center.html', element: <Navigate to="/welcome-center" replace /> },
  { path: '/admission-process', element: <AdmissionProcessPage /> },
  { path: '/admission-process.html', element: <Navigate to="/admission-process" replace /> },
  { path: '/apply-online', element: <ApplyOnlinePage /> },
  { path: '/apply-online.html', element: <Navigate to="/apply-online" replace /> },
  { path: '/faqs', element: <FaqsPage /> },
  { path: '/faqs.html', element: <Navigate to="/faqs" replace /> },
  { path: '/mentor-report-form', element: <MentorReportFormPage /> },
  { path: '/mentor-report-form.html', element: <Navigate to="/mentor-report-form" replace /> },
  { path: '/mentoring-agreement-form', element: <MentoringAgreementFormPage /> },
  { path: '/mentoring-agreement-form.html', element: <Navigate to="/mentoring-agreement-form" replace /> },
  { path: '/go-mentor-jd', element: <GoMentorJdPage /> },
  { path: '/go-mentor-jd.html', element: <Navigate to="/go-mentor-jd" replace /> },
  { path: '/pastor-letter', element: <PastorLetterPage /> },
  { path: '/pastor-letter.html', element: <Navigate to="/pastor-letter" replace /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '/contact.html', element: <Navigate to="/contact" replace /> },
];

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Routes>
          {ROUTES.map((r) => (
            <Route key={r.path} path={r.path} element={r.element} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </>
  );
}
