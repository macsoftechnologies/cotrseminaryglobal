import KingsterPageTitle from '../components/KingsterPageTitle';
import usePageTitle from '../hooks/usePageTitle';

export default function PresidentWelcomeLetterPage() {
  usePageTitle('PRESIDENT WELCOME LETTER – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        <KingsterPageTitle title="PRESIDENT WELCOME LETTER" />

        <div className="kingster-page-wrapper" id="kingster-page-wrapper">
          <div className="kingster-content-container kingster-container">
            <div className="kingster-content-area kingster-item-pdlr kingster-sidebar-style-none clearfix">
              <p>
                <img
                  className="wp-image-7250 alignleft"
                  src="/assets/images/Jameson_Mugshot-copy-251x300.jpeg"
                  alt="Rev. Jameson Titus"
                  width="140"
                  height="167"
                  srcSet="/assets/images/Jameson_Mugshot-copy-251x300.jpeg 251w, /assets/images/Jameson_Mugshot-copy-858x1024.jpg 858w, /assets/images/Jameson_Mugshot-copy-768x917.jpg 768w, /assets/images/Jameson_Mugshot-copy-1287x1536.jpg 1287w, /assets/images/Jameson_Mugshot-copy.jpg 1398w"
                  sizes="(max-width: 140px) 100vw, 140px"
                />
              </p>
              <p>
                <strong>
                  <span style={{ color: '#000000' }}>FROM THE HEART OF THE PRESIDENT</span>
                </strong>
              </p>
              <p>
                <span style={{ color: '#000000' }}>
                  It is my pleasure and privilege to welcome and introduce COTR-GO to you.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  COTR-GO is a God, Christ, Bible, Mission, Evangelical, Church centered, Charismatic and
                  Interdenominational Institution, committed to build a distinctive education for an
                  accredited ministry with signs, wonders, miracles, healing, and practical Christianity
                  (Acts 2:22).
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  Our curriculum is intended not only to train a skillful theologian but also to mold a
                  perfect and a faithful minister of the Lord equipped in the Word with anointing in the
                  Holy Spirit. Our programs are open for the professionals, Christian Ministers, Laity, and
                  anyone interested in theological training but do not have time and access to the
                  traditional residential program
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  Our program allows you to study when you have the time in your daily schedule to listen
                  to the lectures and not be confined to a traditional class schedule. One of our advantages
                  is our flexibility of the program that gives you a self-pace but with guideline dates for
                  completion and continue to do your full-time ministry or work in the marketplace, and
                  still attain a accredited theology degree.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  Our goal is to cultivate an academic culture with an emphasis on Christ-like spiritual
                  character, capacity for ministry and commitment to servant hood.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  I thank you for choosing COTR-GO to equip yourself for the ministry, which the Lord wants
                  you to do in the days to come.
                </span>
                <br />
                <span style={{ color: '#000000' }}>A warm welcome awaits you here at COTR-GO.</span>
              </p>
              <p>
                <strong>
                  <span style={{ color: '#0000ff' }}>Rev. Jameson Titus</span>
                </strong>
                <br />
                <strong>
                  <span style={{ color: '#ff0000' }}>President</span>
                </strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
