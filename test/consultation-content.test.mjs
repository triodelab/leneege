import test from 'node:test';
import assert from 'node:assert/strict';
import { withFirstVisitValues } from '../app/consultation.js';

test('consultation values replace all shared placeholders with Danish formatting', () => {
  assert.equal(withFirstVisitValues('{{FIRST_VISIT_MINUTES}} minutter, {{FIRST_VISIT_PRICE}} kr. / {{FIRST_VISIT_PRICE}}', { firstVisitMinutes: 75, firstVisitPriceDkk: 1200 }), '75 minutter, 1.200 kr. / 1.200');
});
test('invalid or missing CMS values retain the original values', () => {
  assert.equal(withFirstVisitValues('{{FIRST_VISIT_MINUTES}} / {{FIRST_VISIT_PRICE}}', { firstVisitMinutes: -2, firstVisitPriceDkk: 0 }), '60 / 1.130');
});
