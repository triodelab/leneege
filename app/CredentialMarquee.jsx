import { defaultLogos } from '../cms/homepage-fields';

const legacyVanloeseLogo = '/media/leneege.com/wp-content/uploads/2022/12/2-1.png';
const correctedVanloeseLogo = '/media/vanloese-kropsterapi-blaa.png';

export default function CredentialMarquee({ logos, visualPreview = false, staticGrid = false }) {
  const items = (Array.isArray(logos) && logos.length ? logos : defaultLogos).map((logo) => ({
    src: typeof logo.image === 'object' && logo.image?.url ? logo.image.url : (logo.legacySrc === legacyVanloeseLogo ? correctedVanloeseLogo : logo.legacySrc?.startsWith('/media/') ? logo.legacySrc : ''),
    alt: logo.alt,
  })).filter((logo) => logo.src);
  if (staticGrid) return <div className="credential-grid" role="group" aria-label="Uddannelse og faglige tilknytninger" data-visual-field={visualPreview ? 'credentialLogos' : undefined}>
    {items.map((logo, index) => <div className="credential-grid-item" key={`${logo.src}-${index}`}><img {...logo} loading="lazy" decoding="async" /></div>)}
  </div>;
  return (
    <div className="credential-marquee" role="region" tabIndex={0} aria-label="Uddannelse og faglige tilknytninger. Fokusér på logorækken for at sætte den på pause." data-visual-field={visualPreview ? 'credentialLogos' : undefined}>
      <div className="credential-marquee-window">
        <div className="credential-marquee-track">
          {[0, 1].map((copy) => (
            <div className="credential-marquee-group" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
              {items.map((logo, index) => (
                <div className="credential-marquee-item" key={`${logo.src}-${index}`}>
                  <img {...logo} alt={copy === 1 ? "" : logo.alt} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
