import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { htmlToDOM } from 'html-react-parser';

export const widgetPages = [
  { path: 'ydelser', slug: 'side-ydelser', title: 'Ydelser', file: 'ydelser.html' },
  { path: 'kontakt', slug: 'side-kontakt', title: 'Kontakt', file: 'kontakt.html' },
  { path: 'privatlivspolitik', slug: 'side-privatliv', title: 'Privatliv og cookies', file: 'privatlivspolitik.html' },
];
export const widgetByPath = Object.fromEntries(widgetPages.map((page) => [page.path, page]));
export const aboutWidgets = { path: 'om-mig', file: 'om-mig.html' };
import { getWidgets } from '../app/widget-markup.js';
export function widgetDefaults(page) { return getWidgets(htmlToDOM(readFileSync(join(process.cwd(), 'app/content', page.file), 'utf8')), page); }
