import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { htmlToDOM } from 'html-react-parser';
import { articlePages, articleDefaults } from '../cms/article-pages.js';

function walk(nodes, visit) { for (const node of nodes || []) { visit(node); walk(node.children, visit); } }
function text(node) { return node.type === 'text' ? node.data : (node.children || []).map(text).join(''); }
function editableText(node) { return node.text ?? (node.children || []).map(editableText).join(''); }
test('article and clinic defaults retain the original text and links', () => {
  for (const page of articlePages) {
    let body;
    walk(htmlToDOM(readFileSync(new URL(`../app/content/${page.file}`, import.meta.url), 'utf8')), (node) => { if (!body && (node.attribs?.class || '').split(/\s+/).includes('the_content_wrapper')) body = node; });
    assert.ok(body, page.path);
    const defaults = articleDefaults(page);
    assert.equal(editableText(defaults.root).replace(/\s+/g, ''), text(body).replace(/\s+/g, ''), page.path);
    const originalLinks = [], editableLinks = [];
    walk([body], (node) => { if (node.name === 'a' && node.attribs?.href) originalLinks.push(node.attribs.href); });
    walk([defaults.root], (node) => { if (node.type === 'link') editableLinks.push(node.fields.url); });
    assert.deepEqual(editableLinks, originalLinks, page.path);
  }
});
