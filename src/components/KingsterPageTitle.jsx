export default function KingsterPageTitle({
  title,
  caption,
  backgroundImage,
  styleType = 'custom',
  align = 'center',
}) {
  const styleProps = backgroundImage
    ? { backgroundImage: `url('${backgroundImage}')` }
    : undefined;

  return (
    <div
      className={`kingster-page-title-wrap kingster-style-${styleType} kingster-${align}-align`}
      style={styleProps}
    >
      <div className="kingster-header-transparent-substitute"></div>
      <div className="kingster-page-title-overlay"></div>
      <div className="kingster-page-title-container kingster-container">
        <div className="kingster-page-title-content kingster-item-pdlr">
          {caption && <div className="kingster-page-caption">{caption}</div>}
          <h1
            className="kingster-page-title"
            style={styleType === 'small' ? { color: '#ffffff' } : undefined}
          >
            {title}
          </h1>
        </div>
      </div>
    </div>
  );
}
