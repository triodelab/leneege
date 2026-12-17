import { lexicalFromElement } from '../cms/markup-lexical.js';
export const hasClass = (node, name) => (node.attribs?.class || '').split(/\s+/).includes(name);
export function walk(nodes, visit) { for (const node of nodes || []) { visit(node); walk(node.children, visit); } }
export function getWidgets(nodes, page) {
  const widgets = [];
  walk(nodes, (node) => {
    if (!node.attribs?.['data-id'] || !hasClass(node, 'elementor-widget')) return;
    const id = node.attribs['data-id'];
    if (page.path === 'kontakt' && ['8db3848', '6c48fe3', '1d94eaf'].includes(id)) return;
    if (page.path === 'om-mig' && ['8aa571f', '7f0c316'].includes(id)) return;
    let container, image, title, link;
    walk(node.children, (child) => {
      if (!container && hasClass(child, 'elementor-widget-container')) container = child;
      if (!image && child.name === 'img') image = child;
      if (!title && /^h[1-6]$/.test(child.name || '')) title = child;
      if (!link && child.name === 'a') link = child;
    });
    const type = hasClass(node, 'elementor-widget-text-editor') || hasClass(node, 'elementor-widget-heading') || hasClass(node, 'elementor-widget-icon-list') ? 'text' : hasClass(node, 'elementor-widget-mfn_trailer_box') ? 'card' : hasClass(node, 'elementor-widget-image') ? 'image' : hasClass(node, 'elementor-widget-button') ? 'button' : null;
    if (!type || (type === 'text' && !container) || ((type === 'card' || type === 'image') && !image) || (type === 'button' && !link)) return;
    const text = (n) => n?.type === 'text' ? n.data : (n?.children || []).map(text).join('');
    const label = text(title || container || link).replace(/\s+/g, ' ').trim().slice(0, 75) || (type === 'image' ? 'Billede' : 'Indhold');
    widgets.push({ id, type, container, image, title, link, label, text: type === 'text' ? lexicalFromElement(container) : null });
  });
  return widgets;
}
