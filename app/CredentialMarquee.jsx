const logos = [
  { src: "/media/manuvision-certificeret-kropsterapeut.png", alt: "Certificeret Manuvision kropsterapeut", width: 500, height: 500 },
  { src: "/media/kp-logo-dk-sort.png", alt: "Københavns Professionshøjskole", width: 1412, height: 290 },
  { src: "/media/leneege.com/wp-content/uploads/2022/12/2-1.png", alt: "Vanløse Kropsterapi", width: 241, height: 241 },
  { src: "/media/leneege.com/wp-content/uploads/2022/12/1-2.png", alt: "DAKOBE Registreret Alternativ Behandler", width: 320, height: 213 },
];

export default function CredentialMarquee() {
  return (
    <div className="credential-marquee" role="region" tabIndex={0} aria-label="Uddannelse og faglige tilknytninger. Fokusér på logorækken for at sætte den på pause.">
      <div className="credential-marquee-window">
        <div className="credential-marquee-track">
          {[0, 1].map((copy) => (
            <div className="credential-marquee-group" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
              {logos.map((logo) => (
                <div className="credential-marquee-item" key={logo.src}>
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
