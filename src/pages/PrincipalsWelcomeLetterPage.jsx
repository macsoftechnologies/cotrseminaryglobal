import KingsterPageTitle from '../components/KingsterPageTitle';
import usePageTitle from '../hooks/usePageTitle';

export default function PrincipalsWelcomeLetterPage() {
  usePageTitle('PRINCIPAL WELCOME LETTER – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        <KingsterPageTitle title="PRINCIPAL WELCOME LETTER" />

        <div className="kingster-page-wrapper" id="kingster-page-wrapper">
          <div className="kingster-content-container kingster-container">
            <div className="kingster-content-area kingster-item-pdlr kingster-sidebar-style-none clearfix">
              <p>
                <img
                  className="wp-image-7111 alignleft"
                  src="/assets/images/balu1.png"
                  alt="Rev. Dr. Balu Savarikannu"
                  width="150"
                  height="200"
                />
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                  <strong>Principals Welcome Letter</strong>
                </span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>Hello,</span>
                <br />
                <span style={{ color: '#000000' }}>
                  Warm greetings! Congratulations on your decision to study with us. For forty years, the
                  Lord has been using our institution to train and send forth well-qualified and
                  Spirit-filled Christian workers to fulfil the Great Commission of Jesus Christ (Matt.
                  28:18–20). We have trained over 2500 transformational and missional leaders serving in India
                  and beyond in various capacities. Many of them are planting new churches.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  Thank you for joining us. Our Global Online program is custom-made for you! Our online
                  lectures, live sessions, academic webinars, mission conferences, theological debates, and
                  much more will enhance your learning. Our curriculum is carefully designed for both
                  academic and practical training. Our faculty members are well-qualified and committed to
                  service. We are here to help you succeed.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  At COTRTS, we are committed to offering scholastic learning and spiritual formation. As
                  our founder, Dr. P. J. Titus, said, both academic and anointing should go together.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  We are looking forward to welcoming you to our seminary! Enjoy and experience God’s
                  enigmatic providence!
                </span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>Shalom!</span>
              </p>
              <p>
                <span style={{ color: '#0000ff' }}>
                  <strong>Rev. Dr. Balu Savarikannu, PhD</strong>
                </span>
                <br />
                <span style={{ color: '#ff0000' }}>
                  <strong>Principal</strong>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
