import { forwardRef } from 'react';

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}

function formatPresentedDate(isoDate) {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T00:00:00`);
  if (isNaN(d.getTime())) return '';
  const day = d.getDate();
  const month = d.toLocaleString('en-US', { month: 'long' });
  return `Presented on this ${day}${ordinal(day)} day of ${month}, ${d.getFullYear()}.`;
}

const Certificate = forwardRef(function Certificate(
  {
    theme,
    name,
    level,
    year,
    verseRef,
    verseText,
    recognitionText,
    presentedDate,
    pastorName,
    pastorTitle,
  },
  ref
) {
  const styleVars = {
    '--bg': theme.bg,
    '--text': theme.text,
    '--text-muted': theme.textMuted,
    '--accent': theme.accent,
    '--accent-light': theme.accentLight,
    '--accent-deep': theme.accentDeep,
    '--border-color': theme.borderColor,
    '--script': theme.scriptColor,
    '--name-color': theme.nameColor,
    '--name-shadow': theme.nameShadow,
    '--title-shadow': theme.titleShadow,
  };

  const logoSrc = theme.id === 'light' ? '/church-logo-navy.png' : '/church-logo.png';
  const logo = (
    <img
      src={logoSrc}
      alt="The Potters House Christian Fellowship Church"
      className={`logo-banner logo-banner--${theme.id}`}
      crossOrigin="anonymous"
    />
  );

  const presentedLine = formatPresentedDate(presentedDate);

  return (
    <div ref={ref} className={`certificate certificate--${theme.id}`} style={styleVars}>
      {theme.id === 'dark' ? (
        <img
          src="/assets/cert-bg-dark.png"
          alt=""
          aria-hidden="true"
          className="cert-bg-image"
          crossOrigin="anonymous"
        />
      ) : (
        <>
          <img src="/assets/corner-ribbon-tl.png" alt="" aria-hidden="true" className="cert-corner cert-corner--tl" crossOrigin="anonymous" />
          <img src="/assets/corner-ribbon-tr.png" alt="" aria-hidden="true" className="cert-corner cert-corner--tr" crossOrigin="anonymous" />
          <img src="/assets/corner-ribbon-bl.png" alt="" aria-hidden="true" className="cert-corner cert-corner--bl" crossOrigin="anonymous" />
          <img src="/assets/corner-ribbon-br.png" alt="" aria-hidden="true" className="cert-corner cert-corner--br" crossOrigin="anonymous" />
          <img src="/assets/confetti-scatter.png" alt="" aria-hidden="true" className="cert-confetti-overlay" crossOrigin="anonymous" />
        </>
      )}

      <div className="cert-border-outer">
        <div className="cert-border-inner">
          <div className="cert-content">
            <div className="cert-logo-wrap">{logo}</div>

            <div className="cert-eyebrow">
              <span className="cert-eyebrow__rule" />
              CERTIFICATE OF RECOGNITION
              <span className="cert-eyebrow__rule" />
            </div>

            <div className="cert-title-group">
              <div className="cert-salute">Salute to the</div>
              <div className="cert-graduates">Graduates</div>
              <div className="cert-year">{year}</div>
            </div>

            <div className="cert-awarded-group">
              <div className="cert-awarded">THIS IS AWARDED TO</div>
              <div className="cert-name">{name}</div>
              <div className="cert-name-rule" />
              <div className="cert-level">{level}</div>
            </div>

            {recognitionText ? (
              <div className="cert-recognition">{recognitionText}</div>
            ) : null}

            <div className="cert-verse-group">
              <div className="cert-verse-ref">{verseRef}</div>
              <div className="cert-verse-text">{verseText}</div>
            </div>

            <div className="cert-sig-group">
              {presentedLine ? (
                <div className="cert-presented">{presentedLine}</div>
              ) : null}
              <div className="cert-sig-line" />
              <div className="cert-pastor-name">{pastorName}</div>
              {pastorTitle ? <div className="cert-pastor-title">{pastorTitle}</div> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Certificate;
