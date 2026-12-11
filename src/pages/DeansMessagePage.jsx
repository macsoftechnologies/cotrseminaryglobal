import KingsterPageTitle from '../components/KingsterPageTitle';
import usePageTitle from '../hooks/usePageTitle';

export default function DeansMessagePage() {
  usePageTitle('PRINCIPAL-DEAN WELCOME LETTER – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        <KingsterPageTitle title="PRINCIPAL-DEAN WELCOME LETTER" />

        <div className="kingster-page-wrapper" id="kingster-page-wrapper">
          <div className="kingster-content-container kingster-container">
            <div className="kingster-content-area kingster-item-pdlr kingster-sidebar-style-none clearfix">
              <p>
                <img
                  className="size-full wp-image-7105 alignleft"
                  src="/assets/images/pari1.png"
                  alt="Rev. Dr. Pari Titus"
                  width="150"
                  height="200"
                />
              </p>
              <p>
                <strong>
                  <span style={{ color: '#000000' }}>Principal-Dean’s Message</span>
                </strong>
              </p>
              <p>
                <span style={{ color: '#000000' }}>Dear Friends </span>
                <br />
                <span style={{ color: '#000000' }}>Warm Greetings!</span>
                <br />
                <span style={{ color: '#000000' }}>
                  It is with immense joy; I learn of your interest and keenness to come to the Church on The
                  Rock Theological Seminary, Global Online (COTRTS-GO)
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  The seminary has been established to train and send forth well-qualified and Spirit-filled
                  Christian workers to fulfil the Great Commission of Jesus Christ (Matt. 28: 18-20) Since
                  its inception, the Seminary has equipped over 3,500 anointed and informed servant leaders
                  who are serving in India and in many countries of the world.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  Global Online department of the seminary is committed to offer scholastic training for the
                  varied ministries of the church, with the carefully designed curriculum emphasizing; Bible
                  based teaching that is evangelical in theology. Global Online department has a team of
                  highly qualified and committed faculty members with passion for empowering students to reach
                  their maximum potential and so it is known for its academic excellence in education and
                  exercising transformational leadership skills in the field.
                </span>
                <br />
                <span style={{ color: '#000000' }}>
                  Global Online department of the Seminary offers MA. M.Div. and D.Min. and will soon offer
                  M.Th. (in Church History, Missiology, Old Testament and Religion & Phylosophy) for students living in India. Looking forward to welcoming you to the Church on
                  The Rock Theological Seminary Global Online training program.
                </span>
              </p>
              <p>
                <span style={{ color: '#000000' }}>In His Mission</span>
              </p>
              <p>
                <span style={{ color: '#0000ff' }}>
                  <strong>Rev. Dr Pari Titus Ph.D.</strong>
                </span>
                <br />
                <span style={{ color: '#ff0000' }}>
                  <strong>Principal &amp; Dean, COTR-GO</strong>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
