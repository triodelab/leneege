import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contactValues } from '../app/contact-content.js';
const html = readFileSync(new URL('../app/content/kontakt.html', import.meta.url), 'utf8');
test('renders editable contact values safely in the existing contact page', () => {
  const updated = contactValues(html, { phone: '+45 22 33 44 55', address: 'Klinik & rum\nGade 1', email: 'test@example.org' });
  assert.match(updated, /href="tel:\+4522334455">\+45 22 33 44 55/);
  assert.match(updated, /Klinik &amp; rum<br\/>Gade 1/);
  assert.match(updated, /mailto:test@example.org/);
  assert.doesNotMatch(updated, /Har du spørgsmål\?/);
});
