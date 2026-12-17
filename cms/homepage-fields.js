import defaults from './home-defaults.json' with { type: 'json' };
import { legacyRichText } from './legacy-rich-text.js';

export const homepageSections = [
  { label: 'Forside – Manuvision', rich: [['manuvisionTitle', 'Overskrift'], ['manuvisionBody', 'Tekst']], text: [['manuvisionLinkLabel', 'Tekst på forskningslink', 'Læs mere om forskningen →'], ['manuvisionLinkUrl', 'Link til forskning', '/ydelser/ptsd-behandling/']] },
  { label: 'Forside – topbillede', imageBlocks: 'heroImageBlocks', rich: [['heroTitle', 'Overskrift']], images: [['heroImage', 'Baggrundsbillede']], text: [['heroBookLabel', 'Tekst på bookingknap', 'Book en tid'], ['heroBookUrl', 'Bookingknappens link', 'https://vanloese-kropsterapi.planway.com/'], ['heroContactLabel', 'Tekst på kontaktknap', 'Kontakt mig'], ['heroContactUrl', 'Kontaktknappens link', '/kontakt/']] },
  { label: 'Forside – billede ved Manuvision', imageBlocks: 'featureImageBlocks', rich: [['featureTitle', 'Overskrift'], ['featureSubtitle', 'Underoverskrift'], ['featureBody', 'Beskrivelse'], ['contactTitle', 'Kontaktoverskrift'], ['contactHours', 'Åbningstider']], images: [['featureImage', 'Billede ved Manuvision']], text: [['featureImageUrl', 'Tidligere link på billedet', '/kontakt/'], ['featureLinkLabel', 'Tidligere linktekst', 'Læs mere'], ['featureLinkUrl', 'Tidligere link', '/ydelser/kropsterapi/'], ['homeContactEmail', 'Tidligere e-mail', 'lene@vanloesekropsterapi.dk'], ['homeContactPhone', 'Tidligere telefon', '+45 27 50 92 62']] },
  { label: 'Forside – Min tilgang', imageBlocks: 'approachImageBlocks', rich: [['approachTitle', 'Overskrift'], ['approachBody', 'Tekst']], images: [['approachImage', 'Baggrundsbillede']], text: [['introLinkLabel', 'Tekst på knappen efter introduktionen', 'Læs mere om min tilgang'], ['introLinkUrl', 'Link på knappen efter introduktionen', '/om-mig/#min-tilgang'], ['approachLinkLabel', 'Tekst på knappen under Min tilgang', 'Læs mere om min tilgang'], ['approachLinkUrl', 'Link på knappen under Min tilgang', '/om-mig/#min-tilgang']] },
  { label: 'Forside – ydelser: overskrift', imageBlocks: 'servicesImageBlocks', rich: [['servicesEyebrow', 'Lille overskrift'], ['servicesTitle', 'Hovedoverskrift']] },
  ...[
    ['serviceStress', 'Stress, angst og uro', '/ydelser/stress-angst-og-uro/'], ['servicePain', 'Smerter', '/ydelser/smertebehandling/'],
    ['serviceTrauma', 'Traumeterapi', '/ydelser/traumeterapi/'], ['servicePtsd', 'PTSD og kompleks PTSD', '/ydelser/ptsd-behandling/'],
    ['serviceSe', 'SE-terapi', '/ydelser/se-terapi/'], ['serviceTherapists', 'Kropsterapi ved kræft', '/ydelser/kropsterapi-ved-kraeft/'],
  ].map(([key, label, href]) => ({ label: `Forside – ydelseskort: ${label}`, rich: [[`${key}Title`, 'Kortets overskrift'], [`${key}Body`, 'Kortets tekst']], images: [[`${key}Image`, 'Kortets billede']], text: [[`${key}LinkLabel`, 'Tekst på knappen', 'LÆS MERE'], [`${key}LinkUrl`, 'Link på billede og knap', href]] })),
  { label: 'Forside – spørgsmål og svar', imageBlocks: 'faqImageBlocks', rich: [['faqTitle', 'Overskrift'], ...[1, 2, 3, 4].flatMap((i) => [[`faq${i}Question`, `Spørgsmål ${i}`], [`faq${i}Answer`, `Svar ${i}`]])], text: [['faqContactLabel', 'Tekst på bookingknappen', 'Book en tid'], ['faqContactUrl', 'Bookingknappens link', 'https://vanloese-kropsterapi.planway.com/']] },
];

export const defaultLogos = [
  { legacySrc: '/media/manuvision-certificeret-chok-traumeterapeut.png', alt: 'Certificeret Manuvision chok- og traumeterapeut' },
  { legacySrc: '/media/kp-logo-dk-sort.png', alt: 'Københavns Professionshøjskole' },
  { legacySrc: '/media/manuvision-certificeret-kropsterapeut.png', alt: 'Certificeret Manuvision kropsterapeut' },
  { legacySrc: '/media/leneege.com/wp-content/uploads/2022/12/1-2.png', alt: 'DAKOBE Registreret Alternativ Behandler' },
  { legacySrc: '/media/leneege.com/wp-content/uploads/2022/12/2-1.png', alt: 'Vanløse Kropsterapi' },
];

const faqLinks = {
  faq2Answer: ['Læs mere om kropsterapi', '/ydelser/kropsterapi/'],
  faq3Answer: ['Se priser og varighed', '/priser/'],
  faq4Answer: ['booke en tid online', 'https://vanloese-kropsterapi.planway.com/'],
};

export function defaultRichText(name) {
  const value = legacyRichText(defaults[name] || []);
  const link = faqLinks[name];
  if (link) {
    const paragraph = value.root.children[0];
    const original = paragraph.children[0];
    const index = original.text.indexOf(link[0]);
    const textNode = (text) => ({ ...original, text });
    paragraph.children = [textNode(original.text.slice(0, index)), {
      type: 'link', version: 3, direction: null, format: '', indent: 0,
      fields: { linkType: 'custom', url: link[1], newTab: false }, children: [textNode(link[0])],
    }, textNode(original.text.slice(index + link[0].length))];
  }
  return value;
}

export const homepageRichKeys = homepageSections.flatMap((section) => (section.rich || []).map(([name]) => name));
export const homepageVisualKeys = [...homepageRichKeys, ...homepageSections.flatMap((section) => [...(section.images || []), ...(section.text || [])].map(([name]) => name)), ...homepageSections.flatMap((section) => section.imageBlocks ? [section.imageBlocks] : []), 'credentialLogos'];
