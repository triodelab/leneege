import { htmlToDOM } from 'html-react-parser';
import { lexicalFromElement } from './markup-lexical.js';

const content = `<div>
<p>Ring eller skriv, hvis du har spørgsmål eller vil høre, om kropsterapi kan være noget for dig.</p>
<p><strong>Vanløse Kropsterapi</strong><br>Jernbane Allé 34, st.<br>2720 Vanløse</p>
<p>Telefon og sms: <a href="tel:+4527509262">27 50 92 62</a><br>Mail: <a href="mailto:lene@vanloesekropsterapi.dk">lene@vanloesekropsterapi.dk</a><br>Åbningstider: mandag–fredag kl. 9–17</p>
<p><a href="https://vanloese-kropsterapi.planway.com/">Book en tid</a></p>
<p><strong>Limbra, Sola (Norge)</strong><br>Solakrossen 11<br>4050 Sola</p>
<p>Telefon: <a href="tel:+4797923000">+47 979 23 000</a><br>Mail: <a href="mailto:lene.ege@limbra.no">lene.ege@limbra.no</a></p>
<p><a href="https://limbra.no/terapeuter/lene-ege/">Book en tid via limbra.no</a></p>
</div>`;
export const contactDetailsDefault = lexicalFromElement(htmlToDOM(content)[0]);
