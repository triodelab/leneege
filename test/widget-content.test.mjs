import test from 'node:test';
import assert from 'node:assert/strict';
import { widgetPages, aboutWidgets, widgetDefaults } from '../cms/widget-pages.js';
import { treatmentPages } from '../cms/treatment-pages.js';
function original(node) { return node.type === 'text' ? node.data : (node.children || []).map(original).join(''); }
function editable(node) { return node.text ?? (node.children || []).map(editable).join(''); }
test('editable page sections retain all existing text', () => {
  for (const page of [...widgetPages, aboutWidgets, ...treatmentPages]) {
    for (const widget of widgetDefaults(page).filter((item) => item.type === 'text')) {
      assert.equal(editable(widget.text.root).replace(/\s+/g, ''), original(widget.container).replace(/\s+/g, ''), `${page.path}: ${widget.id}`);
    }
  }
});
