import { Link } from 'react-router-dom';
import FormFeedback from '../components/FormFeedback';
import useFormSubmit from '../hooks/useFormSubmit';
import usePageTitle from '../hooks/usePageTitle';

const COURSES_LIST = [
  'Master of Arts (Theology)',
  'Master of Divinity (M.Div.)',
  'M.Th (CH)',
  'MTh (Mission)',
  'D.Min',
];

export default function ApplyOnlinePage() {
  usePageTitle('APPLY ONLINE – COTR Seminary');
  const { isSubmitting, feedback, handleSubmit } = useFormSubmit();

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        {/* Top Banner */}
        <div
          className="kingster-page-title-wrap kingster-style-custom kingster-center-align"
          style={{
            backgroundImage: "url('/assets/images/download.png')",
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
              background: 'rgba(0,0,0,0.5)',
            }}
          ></div>
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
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
              APPLY ONLINE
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
            style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px' }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
              {/* Main Form Column (67%) */}
              <div style={{ flex: '1 1 680px' }}>
                <div style={{ marginBottom: '25px' }}>
                  <p
                    style={{
                      fontSize: '16px',
                      lineHeight: 1.8,
                      color: '#3f3f3f',
                      marginBottom: '15px',
                    }}
                  >
                    Please input your details in the below form and submit. We will check your
                    information and get back to you. Here are the required details to be attached
                    along with the submission:
                  </p>
                  <ul
                    style={{
                      lineHeight: 1.9,
                      marginLeft: '20px',
                      fontSize: '15.5px',
                      color: '#3f3f3f',
                      marginBottom: '30px',
                    }}
                  >
                    <li>
                      <i
                        className="fa-solid fa-check"
                        style={{ color: '#3db166', marginRight: '8px' }}
                      ></i>{' '}
                      Copy of your passport size photo
                    </li>
                    <li>
                      <i
                        className="fa-solid fa-check"
                        style={{ color: '#3db166', marginRight: '8px' }}
                      ></i>{' '}
                      Copy of education certificates
                    </li>
                    <li>
                      <i
                        className="fa-solid fa-check"
                        style={{ color: '#3db166', marginRight: '8px' }}
                      ></i>{' '}
                      Pastoral recommendation/ Ministry experience
                    </li>
                    <li>
                      <i
                        className="fa-solid fa-check"
                        style={{ color: '#3db166', marginRight: '8px' }}
                      ></i>{' '}
                      Passport copy with Visa page
                    </li>
                  </ul>
                </div>

                <div
                  className="form-card"
                  style={{
                    background: '#fcfcfc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
                    padding: '40px',
                  }}
                >
                  <form id="applyOnlineForm" onSubmit={handleSubmit} encType="multipart/form-data">
                    <input type="hidden" name="form_type" value="Online Application" />

                    {/* Your Name */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '20px',
                        marginBottom: '20px',
                      }}
                    >
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Your name (First)
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          className="form-control"
                          placeholder="First Name"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Your name (Last)
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          className="form-control"
                          placeholder="Last Name"
                        />
                      </div>
                    </div>

                    {/* Phone & Email */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '20px',
                        marginBottom: '20px',
                      }}
                    >
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          className="form-control"
                          placeholder="Phone Number"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          placeholder="example@domain.com"
                        />
                      </div>
                    </div>

                    {/* Address */}
                    <div className="form-group" style={{ marginBottom: '20px' }}>
                      <label className="form-label" style={{ fontWeight: 600 }}>
                        Address (Street Address, Address Line 2, City, State, ZIP, Country)
                      </label>
                      <textarea
                        name="address"
                        className="form-control"
                        rows="3"
                        placeholder="Full Postal Address"
                      ></textarea>
                    </div>

                    {/* Gender & Marital Status */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '20px',
                        marginBottom: '20px',
                      }}
                    >
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Gender
                        </label>
                        <div style={{ display: 'flex', gap: '20px', marginTop: '8px' }}>
                          <label>
                            <input type="radio" name="gender" value="Male" /> Male
                          </label>
                          <label>
                            <input type="radio" name="gender" value="Female" /> Female
                          </label>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Marital Status
                        </label>
                        <div style={{ display: 'flex', gap: '20px', marginTop: '8px' }}>
                          <label>
                            <input type="radio" name="maritalStatus" value="Single" /> Single
                          </label>
                          <label>
                            <input type="radio" name="maritalStatus" value="Married" /> Married
                          </label>
                          <label>
                            <input type="radio" name="maritalStatus" value="Widowed" /> Widowed
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Date of Birth */}
                    <div className="form-group" style={{ marginBottom: '20px' }}>
                      <label className="form-label" style={{ fontWeight: 600 }}>
                        Date of birth <span style={{ color: '#e11d48' }}>(Required)</span>
                      </label>
                      <input type="date" name="dob" className="form-control" required />
                    </div>

                    {/* Mother tongue & Languages */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '20px',
                        marginBottom: '20px',
                      }}
                    >
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Mother tounge
                        </label>
                        <input type="text" name="motherTongue" className="form-control" />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Country of citizenship
                        </label>
                        <input type="text" name="citizenship" className="form-control" />
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                      <label className="form-label" style={{ fontWeight: 600 }}>
                        Other languages you speak, read and write
                      </label>
                      <textarea name="otherLanguages" className="form-control" rows="2"></textarea>
                    </div>

                    {/* Christian Background */}
                    <div className="form-group" style={{ marginBottom: '20px' }}>
                      <label className="form-label" style={{ fontWeight: 600 }}>
                        When did you become a born-again Christian?
                      </label>
                      <input type="text" name="bornAgainDate" className="form-control" />
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '20px',
                        marginBottom: '20px',
                      }}
                    >
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Of which church denomination are you a member?
                        </label>
                        <input type="text" name="denomination" className="form-control" />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Of which local church or assembly are you a member?
                        </label>
                        <input type="text" name="localChurch" className="form-control" />
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                      <label className="form-label" style={{ fontWeight: 600 }}>
                        Special honors conferred
                      </label>
                      <input type="text" name="specialHonors" className="form-control" />
                    </div>

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                      <label className="form-label" style={{ fontWeight: 600 }}>
                        Who will provide your letter of reference (attach the letter from your
                        Pastor/church below)
                      </label>
                      <input type="text" name="referenceProvider" className="form-control" />
                    </div>

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                      <label className="form-label" style={{ fontWeight: 600 }}>
                        Give details of the local church you attend with pastor’s contact details:
                      </label>
                      <textarea
                        name="churchPastorDetails"
                        className="form-control"
                        rows="3"
                      ></textarea>
                    </div>

                    {/* Parent's Details */}
                    <div
                      style={{
                        background: '#f1f5f9',
                        padding: '25px',
                        borderRadius: '6px',
                        margin: '30px 0 25px 0',
                      }}
                    >
                      <h3
                        style={{
                          fontSize: '18px',
                          fontWeight: 700,
                          color: '#192f59',
                          marginBottom: '15px',
                        }}
                      >
                        Parent&apos;s Details
                      </h3>

                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '20px',
                          marginBottom: '15px',
                        }}
                      >
                        <div className="form-group">
                          <label className="form-label" style={{ fontWeight: 600 }}>
                            Parent&apos;s Name (First, Last)
                          </label>
                          <input type="text" name="parentName" className="form-control" />
                        </div>
                        <div className="form-group">
                          <label className="form-label" style={{ fontWeight: 600 }}>
                            Parent&apos;s Phone <span style={{ color: '#e11d48' }}>(Required)</span>
                          </label>
                          <input type="tel" name="parentPhone" className="form-control" required />
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Parent&apos;s Address
                        </label>
                        <textarea name="parentAddress" className="form-control" rows="2"></textarea>
                      </div>
                    </div>

                    {/* Baptism & Education */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '20px',
                        marginBottom: '20px',
                      }}
                    >
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          In which year were you baptized ?{' '}
                          <span style={{ color: '#e11d48' }}>(Required)</span>
                        </label>
                        <input type="text" name="baptismYear" className="form-control" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Your current profession
                        </label>
                        <input type="text" name="currentProfession" className="form-control" />
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '20px',
                        marginBottom: '20px',
                      }}
                    >
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          What is your highest level of education ?{' '}
                          <span style={{ color: '#e11d48' }}>(Required)</span>
                        </label>
                        <input
                          type="text"
                          name="highestEducation"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Theological qualifications (if any)
                        </label>
                        <input type="text" name="theologicalQual" className="form-control" />
                      </div>
                    </div>

                    {/* Course interested in */}
                    <div className="form-group" style={{ marginBottom: '25px' }}>
                      <label className="form-label" style={{ fontWeight: 700 }}>
                        Course you are interested in{' '}
                        <span style={{ color: '#e11d48' }}>(Required)</span>
                      </label>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                          gap: '10px',
                          marginTop: '8px',
                        }}
                      >
                        {COURSES_LIST.map((course) => (
                          <label key={course}>
                            <input type="checkbox" name="courseInterested[]" value={course} />{' '}
                            {course}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Essay Statements */}
                    <div className="form-group" style={{ marginBottom: '20px' }}>
                      <label className="form-label" style={{ fontWeight: 600 }}>
                        Please provide a statement of your experience as a Christian, Including your
                        conversion, significant spiritual events in your life, and areas in which
                        you were seen or are experiencing growth.{' '}
                        <span style={{ color: '#e11d48' }}>(Required)</span>
                      </label>
                      <textarea
                        name="christianExperience"
                        className="form-control"
                        rows="4"
                        required
                      ></textarea>
                    </div>

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                      <label className="form-label" style={{ fontWeight: 600 }}>
                        Please give a statement explaining your desire to pursue theological
                        education andreasons for your interest in COTRTS-GO in particular.{' '}
                        <span style={{ color: '#e11d48' }}>(Required)</span>
                      </label>
                      <textarea
                        name="desireTheological"
                        className="form-control"
                        rows="4"
                        required
                      ></textarea>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '20px',
                        marginBottom: '20px',
                      }}
                    >
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          How did you hear about COTRTS-GO?
                        </label>
                        <input type="text" name="howHeard" className="form-control" />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Your hobbies and interests
                        </label>
                        <input type="text" name="hobbies" className="form-control" />
                      </div>
                    </div>

                    {/* File Uploads */}
                    <div
                      style={{
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        padding: '25px',
                        borderRadius: '6px',
                        marginBottom: '25px',
                      }}
                    >
                      <h3
                        style={{
                          fontSize: '18px',
                          fontWeight: 700,
                          color: '#192f59',
                          marginBottom: '15px',
                        }}
                      >
                        Document Attachments
                      </h3>

                      <div className="form-group" style={{ marginBottom: '15px' }}>
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Your latest CV (Max. file size: 8 MB)
                        </label>
                        <input type="file" name="cvFile" className="form-control" />
                      </div>

                      <div className="form-group" style={{ marginBottom: '15px' }}>
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Photo (Max. file size: 8 MB)
                        </label>
                        <input type="file" name="photoFile" className="form-control" />
                      </div>

                      <div className="form-group" style={{ marginBottom: '15px' }}>
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Copy of your passport (2 files max. - Max. file size: 8 MB)
                        </label>
                        <input type="file" name="passportFiles[]" className="form-control" multiple />
                      </div>

                      <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600 }}>
                          Copies of educational qualifications (10 files max. - Max. file size: 8
                          MB)
                        </label>
                        <input type="file" name="eduFiles[]" className="form-control" multiple />
                      </div>
                    </div>

                    {/* Declaration */}
                    <div className="form-group" style={{ marginBottom: '30px' }}>
                      <label
                        style={{
                          display: 'flex',
                          gap: '12px',
                          alignItems: 'flex-start',
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="checkbox"
                          name="declaration"
                          value="1"
                          required
                          style={{ marginTop: '4px' }}
                        />
                        <span style={{ fontSize: '14.5px', lineHeight: 1.7, color: '#333333' }}>
                          <strong>Declaration:</strong> I hereby do declare that all the details
                          which are mentioned above are true to best of my knowledge. I assure that,
                          if I am admitted, I will abide by the rules and regulations of COTRTS-GO.
                          to the right of the Seminary administration to take any appropriate
                          disciplinary action against me, if, in their judgment, my behavior or
                          character is contrary to the emphasis of the seminary.
                        </span>
                      </label>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="top-bar-btn-apply"
                        style={{
                          border: 'none',
                          padding: '16px 50px',
                          fontSize: '16px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          borderRadius: '4px',
                        }}
                      >
                        {isSubmitting ? (
                          <>
                            <i className="fa fa-spinner fa-spin"></i> Sending...
                          </>
                        ) : (
                          'Submit'
                        )}
                      </button>
                    </div>

                    <FormFeedback feedback={feedback} />
                  </form>
                </div>
              </div>

              {/* Right Sidebar (33%) */}
              <div style={{ flex: '0 0 320px', maxWidth: '340px' }}>
                {/* Org Details Sidebar Card */}
                <div
                  style={{
                    textAlign: 'center',
                    padding: '35px 25px',
                    backgroundColor: '#fcfcfc',
                    border: '1px solid #e2e8f0',
                    borderBottom: '3px solid #cca43b',
                    borderRadius: '8px',
                    marginBottom: '30px',
                  }}
                >
                  <h4
                    style={{
                      fontFamily: 'Georgia, serif',
                      fontSize: '1.1rem',
                      color: '#555',
                      marginBottom: '15px',
                    }}
                  >
                    Church on the Rock
                  </h4>
                  <img
                    src="/assets/images/logo.png"
                    alt="COTR Logo"
                    width="80"
                    style={{ marginBottom: '15px', marginLeft: 'auto', marginRight: 'auto' }}
                  />
                  <p
                    style={{
                      fontSize: '14.5px',
                      lineHeight: 1.6,
                      color: '#555',
                      marginBottom: '20px',
                    }}
                  >
                    We are initiated to give a specialized theological education for pastors,
                    missionaries, evangelists, Christian workers, professionals, lay people.
                  </p>
                  <Link
                    to="/about-us"
                    style={{
                      backgroundColor: '#555',
                      color: 'white',
                      borderRadius: '3px',
                      padding: '9px 24px',
                      textDecoration: 'none',
                      display: 'inline-block',
                      fontSize: '14px',
                    }}
                  >
                    About Us
                  </Link>
                </div>

                {/* Contact Us Gold Box */}
                <div
                  style={{
                    color: '#ffffff',
                    padding: '35px 30px',
                    backgroundColor: '#cca43b',
                    borderRadius: '8px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                    marginBottom: '30px',
                  }}
                >
                  <h4
                    style={{
                      fontFamily: 'Georgia, serif',
                      fontSize: '1.2rem',
                      color: '#ffffff',
                      marginBottom: '15px',
                    }}
                  >
                    Contact Us
                  </h4>
                  <p style={{ marginBottom: '15px', lineHeight: 1.6, fontSize: '14.5px' }}>
                    <strong>COTR TS GLOBAL ONLINE</strong>
                    <br />
                    P.O.Box 270257
                    <br />
                    Dallas, Texas 75227
                    <br />
                    United States
                  </p>
                  <p style={{ marginBottom: '15px', lineHeight: 1.6, fontSize: '14.5px' }}>
                    +1 972-467-2973
                    <br />
                    +91-9443887229
                    <br />
                    <a
                      href="mailto:deancotrgo@gmail.com"
                      style={{ color: '#ffffff', textDecoration: 'underline' }}
                    >
                      deancotrgo@gmail.com
                    </a>
                  </p>
                  <p style={{ marginBottom: '25px', fontSize: '14px' }}>
                    Monday – Saturday 9:00 A.M. – 8:00 P.M.
                  </p>

                  <h4
                    style={{
                      fontFamily: 'Georgia, serif',
                      fontSize: '1.1rem',
                      color: 'white',
                      marginBottom: '12px',
                    }}
                  >
                    Follow Us
                  </h4>
                  <div style={{ display: 'flex', gap: '14px', fontSize: '18px' }}>
                    <a
                      href="https://www.facebook.com/cotrindia/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#ffffff' }}
                    >
                      <i className="fa-brands fa-facebook-f"></i>
                    </a>
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#ffffff' }}
                    >
                      <i className="fa-brands fa-twitter"></i>
                    </a>
                    <a
                      href="https://www.youtube.com/channel/UCyd8XL30Dh9sQYbj_OGXRBg"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#ffffff' }}
                    >
                      <i className="fa-brands fa-youtube"></i>
                    </a>
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#ffffff' }}
                    >
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                  </div>
                </div>

                {/* Video Widget */}
                <div
                  style={{
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                  }}
                >
                  <iframe
                    src="https://www.youtube.com/embed/zYQb0d3xk6g?wmode=transparent"
                    width="100%"
                    height="200"
                    allowFullScreen
                    title="COTR Seminary Video"
                    style={{ border: 'none', display: 'block' }}
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
