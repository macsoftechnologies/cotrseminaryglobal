import { useState } from 'react';
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

const FAQ_ITEMS = [
  {
    id: 1,
    question: '1. What programs are offered at COTR-GO?',
    answer: (
      <p>
        COTR-GO offers the following programs
        <br />
        • M.Div. Master of Divinity
        <br />
        • M.Div. B.Th. graduates upgrading to M.Div.
        <br />
        • M.A. Master of Arts in Religious studies
        <br />• M.A. B.Th. graduates upgrading to M.A.
      </p>
    ),
  },
  {
    id: 2,
    question: '2. How much time is required to complete the course work?',
    answer: (
      <p>
        Each Module will have 5 courses and the time required to complete the course is 4 to 5
        months in a academic year.
      </p>
    ),
  },
  {
    id: 3,
    question: '3. How long can I take to complete my program? What if I need a break?',
    answer: (
      <p>
        • D.Min 3-5 years
        <br />
        • M.Div. 3½ years
        <br />
        • M.Div. Upgrade
        <br />
        • M.A. 2 ½ years
        <br />
        One can take a break as needed and the maximum duration to complete the program is 5 years
        from the date of registration
      </p>
    ),
  },
  {
    id: 4,
    question: '4. Can I take more than one course at a time?',
    answer: <p>Yes, one can take maximum of 5 courses at a time.</p>,
  },
  {
    id: 5,
    question: '5. Can I finish the courses faster than scheduled?',
    answer: <p>Yes, but we recommend finishing the course in the prescribed time duration.</p>,
  },
  {
    id: 6,
    question: '6. How much time per week will I need to commit?',
    answer: <p>It requires 90 learning hours for a course and an average of 16-18 hours in week.</p>,
  },
  {
    id: 7,
    question: '7. What are the course requirements?',
    answer: (
      <p>
        Course requirements are
        <br />
         class work 80 % consisting of
        <br />
         3 assignments,
        <br />
         3 reading reports/book reviews,
        <br />
         10-12 quizzes,
        <br />
         1 term paper
        <br />
        Final Open Book Exam 20 %
      </p>
    ),
  },
  {
    id: 8,
    question: '8. How much it will cost me to complete a subject?',
    answer: (
      <p>
        The cost to complete a subject are:
        <br />
        • D.Min Rs.6000/=
        <br />
        • M.Div. Rs.6000/=
        <br />
        • M.Div. Upgraders Rs.6000/=
        <br />
        • M.A. Rs.6000
        <br />
        <Link to="/fee-structure" style={{ color: '#0000ff', textDecoration: 'underline' }}>
          Click here (link to fee structure)
        </Link>
      </p>
    ),
  },
  {
    id: 9,
    question: '9. How many subjects to complete in a program?',
    answer: (
      <p>
        Academic Requirements for:
        <br />
        M.Div. (Regular) – 30 Subjects
        <br />
        M.Div. (Upgraders) – 20 Subjects
        <br />
        M.A. – 20 Subjects
      </p>
    ),
  },
  {
    id: 10,
    question: '10. How do I register/ apply?',
    answer: (
      <p>
        You can visit our website www. cotrglobalseminary.org
        <br />
        <Link to="/apply-online">
          <span style={{ color: '#0000ff', textDecoration: 'underline' }}>Click here</span>
        </Link>{' '}
        (link to application)
      </p>
    ),
  },
  {
    id: 11,
    question: '11. I still have questions. To whom can I talk?',
    answer: (
      <p>
        Contact our Dean at &gt;
        <a href="mailto:deancotrgo@gmail.com">
          <span style={{ color: '#0000ff', textDecoration: 'underline' }}>
            deancotrgo@gmail.com
          </span>
        </a>
        &lt; or at +91- 9443887229 during Office hours
      </p>
    ),
  },
];

export default function FaqsPage() {
  usePageTitle('FAQs – COTR Seminary');
  const [activeId, setActiveId] = useState(1);

  const toggleItem = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        {/* Top Banner */}
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{
            backgroundImage: "url('/assets/images/FAQ.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            padding: '90px 0 70px 0',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          <div
            className="kingster-page-title-overlay"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.25)',
            }}
          ></div>
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div
              className="kingster-page-caption"
              style={{ fontSize: '1.1rem', color: '#cca43b', fontWeight: 600, marginBottom: '8px' }}
            >
              Help &amp; Support
            </div>
            <h1
              className="kingster-page-title"
              style={{
                color: '#ffffff',
                fontFamily: "'Poppins', sans-serif",
                fontSize: '42px',
                fontWeight: 700,
                letterSpacing: '1px',
                margin: 0,
                textTransform: 'uppercase',
              }}
            >
              FAQs
            </h1>
          </div>
        </div>

        {/* Page Content */}
        <div
          className="kingster-page-wrapper"
          id="kingster-page-wrapper"
          style={{ padding: '70px 0 90px 0', background: '#ffffff' }}
        >
          <div
            className="container"
            style={{ maxWidth: '950px', margin: '0 auto', padding: '0 20px' }}
          >
            <p style={{ textAlign: 'center', marginBottom: '30px' }}>
              <span style={{ fontSize: '24px', color: '#ff0000', fontWeight: 700 }}>FAQs</span>
            </p>

            <div className="faq-accordion">
              {FAQ_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <div key={item.id} className={`faq-item${isActive ? ' active' : ''}`}>
                    <div className="faq-header" onClick={() => toggleItem(item.id)}>
                      <h3 className="faq-question">{item.question}</h3>
                      <span className="faq-icon">
                        <i className="fa-solid fa-chevron-down"></i>
                      </span>
                    </div>
                    <div className="faq-body">{item.answer}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
