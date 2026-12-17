import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { htmlToDOM } from 'html-react-parser';
import { treatmentPages, treatmentDefaults } from '../cms/treatment-pages.js';

function walk(nodes, visit) {
  for (const node of nodes || []) { visit(node); walk(node.children, visit); }
}
function originalText(node) {
  return node.type === 'text' ? node.data : (node.children || []).map(originalText).join('');
}
function lexicalText(node) {
  return node.text ?? (node.children || []).map(lexicalText).join('');
}

test('treatment editor defaults preserve the text and links in every source section', () => {
  for (const page of treatmentPages) {
    const copies = [];
    walk(htmlToDOM(readFileSync(new URL(`../app/content/${page.file}`, import.meta.url), 'utf8')), (node) => {
      if ((node.attribs?.class || '').split(/\s+/).includes('therapy-row-copy')) copies.push(node);
    });
    const rows = treatmentDefaults(page);
    assert.equal(rows.length, copies.length, page.path);
    rows.forEach((row, index) => {
      const compact = (text) => text.replace(/\s+/g, '');
      assert.equal(compact(lexicalText(row.text.root)), compact(originalText(copies[index])), `${page.path} section ${index + 1}`);
      const originalLinks = [];
      walk([copies[index]], (node) => { if (node.name === 'a' && node.attribs?.href) originalLinks.push(node.attribs.href); });
      const editableLinks = [];
      walk([row.text.root], (node) => { if (node.type === 'link') editableLinks.push(node.fields.url); });
      assert.deepEqual(editableLinks, originalLinks, `${page.path} section ${index + 1} links`);
    });
  }
});
