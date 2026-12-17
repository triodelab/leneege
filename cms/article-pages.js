import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { htmlToDOM } from 'html-react-parser';
import routes from '../app/content/routes.json' with { type: 'json' };
import { lexicalFromElement } from './treatment-pages.js';

export const articlePages = Object.entries(routes).filter(([path]) => path === 'klinikker' || path.startsWith('uncategorized/')).map(([path, page]) => ({ path, file: page.file, title: page.title, slug: path === 'klinikker' ? 'klinikker-indhold' : `artikel-${path.split('/')[1].slice(0, 24).replace(/-+$/, '')}-${createHash('sha256').update(path).digest('hex').slice(0, 6)}` }));
export const articleByPath = Object.fromEntries(articlePages.map((page) => [page.path, page]));
const has = (node, name) => (node.attribs?.class || '').split(/\s+/).includes(name);
function walk(nodes, visit) { for (const node of nodes || []) { visit(node); walk(node.children, visit); } }
export function articleDefaults(page) {
  let body;
  walk(htmlToDOM(readFileSync(join(process.cwd(), 'app/content', page.file), 'utf8')), (node) => { if (!body && has(node, 'the_content_wrapper')) body = node; });
  return body ? lexicalFromElement(body) : null;
}
