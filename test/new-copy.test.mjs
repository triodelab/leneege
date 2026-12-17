import test from 'node:test';
import assert from 'node:assert/strict';
import { contactDetailsDefault } from '../cms/contact-defaults.js';
import { pricingDefaults, pricingNoteDefault } from '../cms/pricing-defaults.js';
function visit(node, fn) { fn(node); for (const child of node.children || []) visit(child, fn); }
function content(data) { let text = '', links = []; visit(data.root, (node) => { if (node.type === 'text') text += node.text; if (node.type === 'link') links.push(node.fields.url); }); return { text, links }; }
test('contact copy contains both clinics and the correct booking links', () => {
  const { text, links } = content(contactDetailsDefault);
  for (const value of ['Jernbane Allé 34, st.', 'mandag–fredag kl. 9–17', 'Solakrossen 11', '+47 979 23 000', 'lene.ege@limbra.no']) assert.ok(text.includes(value), value);
  assert.ok(links.includes('https://vanloese-kropsterapi.planway.com/'));
  assert.ok(links.includes('https://limbra.no/terapeuter/lene-ege/'));
});
test('pricing copy includes the requested consultations and cancellation terms', () => {
  assert.equal(pricingDefaults.nextPrice, '75 minutter · 1.550 kr.');
  assert.equal(pricingDefaults.nextTitle, 'Opfølgende konsultation');
  const { text, links } = content(pricingNoteDefault);
  assert.ok(text.includes('senest 24 timer'));
  assert.ok(text.includes('registreret alternativ behandler (RAB)'));
  assert.ok(links.includes('mailto:lene@vanloesekropsterapi.dk'));
});
