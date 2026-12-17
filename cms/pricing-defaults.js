import { htmlToDOM } from 'html-react-parser';
import { lexicalFromElement } from './markup-lexical.js';

export const pricingDefaults = {
  firstTitle: 'Første konsultation',
  firstPrice: '{{FIRST_VISIT_MINUTES}} minutter · {{FIRST_VISIT_PRICE}} kr.',
  firstBody: ['Det meste af tiden bruger vi på at tale om det, du kommer med. Til sidst får du et indtryk af det kropslige arbejde: Du mærker mine hænder og får en fornemmelse af, hvordan en behandling hos mig føles. Bagefter har vi begge et bedre billede af, hvordan et forløb kan se ud.'],
  nextTitle: 'Opfølgende konsultation',
  nextPrice: '75 minutter · 1.550 kr.',
  nextBody: ['Det er her, selve behandlingen for alvor begynder. Vi bygger videre på det, du fortalte sidst, og på hvordan du har haft det siden. Hvor mange gange du har brug for at komme, er forskelligt og noget, vi løbende taler om.'],
};
export const pricingNoteDefault = lexicalFromElement(htmlToDOM(`<div>
<p><strong>Tilskud</strong><br>Nogle sundhedsforsikringer giver tilskud til kropsterapi. Spørg dit forsikringsselskab, om din forsikring dækker. Jeg er registreret alternativ behandler (RAB).</p>
<p><strong>Afbud</strong><br>Afbud skal ske senest 24 timer før den aftalte tid, på sms til 27 50 92 62 eller mail til <a href="mailto:lene@vanloesekropsterapi.dk">lene@vanloesekropsterapi.dk</a>. Ved senere afbud eller hvis du ikke møder op, betaler du den fulde pris.</p>
</div>`)[0]);
