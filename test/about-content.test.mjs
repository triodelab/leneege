import test from 'node:test';
import assert from 'node:assert/strict';
import { splitAboutSections } from '../cms/about-content.js';

const paragraph = (text, format = 0) => ({ type: 'paragraph', children: [{ type: 'text', text, format }] });
test('moves the existing education paragraphs into a separate field without losing formatting', () => {
  const original = { aboutIntroduction: { root: { type: 'root', children: [paragraph('Personlig introduktion'), paragraph('Jeg er uddannet psykomotorisk terapeut og har gennem årene lært meget.', 1), paragraph('Jeg er norsk.')] } }, aboutProfessional: null };
  const result = splitAboutSections(original);
  assert.deepEqual(result.aboutIntroduction.root.children, [original.aboutIntroduction.root.children[0]]);
  assert.deepEqual(result.aboutProfessional.root.children, original.aboutIntroduction.root.children.slice(1));
  assert.equal(original.aboutIntroduction.root.children.length, 3);
});
test('leaves unrelated and already separated content unchanged', () => {
  const unrelated = { aboutIntroduction: { root: { children: [paragraph('Anden tekst')] } }, aboutProfessional: null };
  assert.equal(splitAboutSections(unrelated), unrelated);
  const separated = { ...unrelated, aboutProfessional: { root: { children: [paragraph('Allerede delt')] } } };
  assert.equal(splitAboutSections(separated), separated);
});
