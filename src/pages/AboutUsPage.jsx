import KingsterPageTitle from '../components/KingsterPageTitle';
import usePageTitle from '../hooks/usePageTitle';

export default function AboutUsPage() {
  usePageTitle('About Us – COTR Seminary');

  return (
    <div className="kingster-body-outer-wrapper">
      <div className="kingster-body-wrapper clearfix kingster-with-frame">
        <KingsterPageTitle
          title="About Us"
          caption="Know Us Better"
          backgroundImage="/assets/images/about-us-banner.png"
          styleType="small"
          align="left"
        />

        <div className="kingster-page-wrapper" id="kingster-page-wrapper">
          <div className="gdlr-core-page-builder-body">
            <div className="gdlr-core-pbf-wrapper" style={{ padding: '70px 0px 30px 0px' }}>
              <div className="gdlr-core-pbf-background-wrap"></div>
              <div className="gdlr-core-pbf-wrapper-content gdlr-core-js">
                <div className="gdlr-core-pbf-wrapper-container clearfix gdlr-core-container">
                  <div className="gdlr-core-pbf-column gdlr-core-column-20 gdlr-core-column-first">
                    <div className="gdlr-core-pbf-column-content-margin gdlr-core-js">
                      <div className="gdlr-core-pbf-column-content clearfix gdlr-core-js">
                        <div className="gdlr-core-pbf-element">
                          <div
                            className="gdlr-core-title-item gdlr-core-item-pdb clearfix gdlr-core-left-align gdlr-core-title-item-caption-top gdlr-core-item-pdlr"
                            style={{ paddingBottom: '15px' }}
                          >
                            <div className="gdlr-core-title-item-title-wrap clearfix">
                              <h3
                                className="gdlr-core-title-item-title gdlr-core-skin-title"
                                style={{
                                  fontSize: '29px',
                                  fontWeight: 700,
                                  letterSpacing: '0px',
                                  textTransform: 'none',
                                }}
                              >
                                COTR - GO
                              </h3>
                            </div>
                          </div>
                        </div>
                        <div className="gdlr-core-pbf-element">
                          <div className="gdlr-core-divider-item gdlr-core-divider-item-normal gdlr-core-item-pdlr gdlr-core-left-align">
                            <div className="gdlr-core-divider-container" style={{ maxWidth: '265px' }}>
                              <div
                                className="gdlr-core-divider-line gdlr-core-skin-divider"
                                style={{ borderColor: '#0082fa', borderWidth: '4px' }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="gdlr-core-pbf-column gdlr-core-column-20">
                    <div className="gdlr-core-pbf-column-content-margin gdlr-core-js">
                      <div className="gdlr-core-pbf-column-content clearfix gdlr-core-js">
                        <div className="gdlr-core-pbf-element">
                          <div className="gdlr-core-text-box-item gdlr-core-item-pdlr gdlr-core-item-pdb gdlr-core-left-align">
                            <div
                              className="gdlr-core-text-box-item-content"
                              style={{ textTransform: 'none' }}
                            >
                              <p>
                                <strong>
                                  <span style={{ color: '#000000', fontSize: '14pt' }}>
                                    Church On The Rock Theological Seminary- Global Online (COTRTS – GO)
                                  </span>
                                </strong>
                              </p>
                              <p>
                                <span style={{ color: '#000000' }}>
                                  COTRTS Global is initiated to give a specialized theological education for
                                  pastors, missionaries, evangelists, Christian workers, professionals, lay
                                  people, and anyone interested in theological training but do not have time
                                  and access to the residential program. The goal is to equip the body of
                                  Christ for the work of God in their respective context.
                                </span>
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="gdlr-core-pbf-column gdlr-core-column-20">
                    <div className="gdlr-core-pbf-column-content-margin gdlr-core-js">
                      <div className="gdlr-core-pbf-column-content clearfix gdlr-core-js">
                        <div className="gdlr-core-pbf-element">
                          <div className="gdlr-core-text-box-item gdlr-core-item-pdlr gdlr-core-item-pdb gdlr-core-left-align">
                            <div
                              className="gdlr-core-text-box-item-content"
                              style={{ textTransform: 'none' }}
                            >
                              <p>
                                <span style={{ fontSize: '14pt' }}>
                                  <strong>
                                    <span style={{ color: '#000000' }}>COTR-GO Program Objectives</span>
                                  </strong>
                                </span>
                                <br />
                                <span style={{ color: '#000000' }}>
                                  The purpose of this mode of theological education is:
                                </span>
                                <br />
                                <span style={{ color: '#000000' }}>
                                  ● To give biblical and theological exposure and knowledge to both clergy and
                                  laity to be a better witness both in the Church/Mission context and in the
                                  market/public space.
                                </span>
                                <br />
                                <span style={{ color: '#000000' }}>
                                  ● To prepare lay people to be assistants to the full time Christian workers
                                  and in the ministry of the Church, Christian institutions, and Christian
                                  organizations.
                                </span>
                                <br />
                                <span style={{ color: '#000000' }}>
                                  ● To prepare/equip the target group in the knowledge of Holy Scriptures in
                                  applying them more relevantly in the contemporary context.
                                </span>
                                <br />
                                <span style={{ color: '#000000' }}>
                                  ● To educate the target group to serve both the church and the society.
                                </span>
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
