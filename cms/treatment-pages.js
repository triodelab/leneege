import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { htmlToDOM } from 'html-react-parser';

export const treatmentPages = [
  ['kropsterapi', 'Kropsterapi'], ['traumeterapi', 'Traumeterapi'], ['se-terapi', 'SE-terapi'],
  ['smertebehandling', 'Smertebehandling'], ['ptsd-behandling', 'PTSD-behandling'], ['egenterapi', 'Egenterapi'],
  ['stress-angst-og-uro', 'Stress, angst og uro'], ['kropsterapi-ved-kraeft', 'Kropsterapi ved kræft'],
].map(([path, title]) => ({ path: `ydelser/${path}`, title, slug: `behandling-${path}`, file: `ydelser--${path}.html` }));
export const treatmentByPath = Object.fromEntries(treatmentPages.map((p) => [p.path, p]));
const classes = (n, name) => (n.attribs?.class || '').split(/\s+/).includes(name);
function walk(nodes, visit) { for (const node of nodes || []) { visit(node); walk(node.children, visit); } }
import { lexicalFromElement } from './markup-lexical.js';
export { lexicalFromElement } from './markup-lexical.js';
export function treatmentDefaults(page) {
  const nodes = htmlToDOM(readFileSync(join(process.cwd(), 'app/content', page.file), 'utf8'));
  const rows = [];
  walk(nodes, (node) => { if (classes(node, 'therapy-row')) rows.push(node); });
  return rows.map((row, index) => {
    let copy, image;
    walk([row], (node) => { if (classes(node, 'therapy-row-copy')) copy = node; if (!image && node.name === 'img') image = node; });
    const title = copy?.children?.find((n) => /^h[1-6]$/.test(n.name || ''));
    const text = (n) => (n.data || '') + (n.children || []).map(text).join('');
    return { index, label: (title && text(title).trim()) || `Afsnit ${index + 1}`, text: copy ? lexicalFromElement(copy) : null, image: image?.attribs?.src || '' };
  });
}
