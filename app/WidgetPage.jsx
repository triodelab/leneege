import { bookingHref, buttonLabel } from './booking';
import { htmlToDOM, domToReact, attributesToProps } from 'html-react-parser';
import { getWidgets, hasClass, walk } from './widget-markup';
import EditableRichText, { hasRichText } from './EditableRichText';

export default function WidgetPage({ html, page, content = {}, defaults = [], visualPreview = false, fragment = false, enableHero = false, heroImageField = 'heroImage' }) {
  const nodes = htmlToDOM(html), replacements = new Map();
  let hero, overlayTitle, subheaderTitle;
  if (!fragment || enableHero) walk(nodes, (node) => {
    if (!hero && node.name === 'section' && hasClass(node, 'elementor-top-section')) hero = node;
    if (hasClass(node, 'leneege-page-title-overlay')) overlayTitle = node;
    if (node.attribs?.id === 'Subheader') walk([node], (child) => { if (hasClass(child, 'title')) subheaderTitle = child; });
  });
  let cardTitle;
  for (const widget of getWidgets(nodes, page)) {
    if (widget.type === 'card') cardTitle = widget;
    if (widget.type === 'button' && cardTitle) {
      const title = content[`widget${cardTitle.id}Title`]?.trim() || cardTitle.label;
      const label = content[`widget${widget.id}Label`]?.trim() || widget.label;
      widget.link.attribs['aria-label'] = `${buttonLabel(label)} – ${title}`;
      cardTitle = null;
    }
    const prefix = `widget${widget.id}`, original = defaults.find((item) => item.id === widget.id);
    if (widget.type === 'text') replacements.set(widget.container, { field: `${prefix}Text`, kind: 'text', original: original?.text });
    if (widget.title && widget.type === 'card') replacements.set(widget.title, { field: `${prefix}Title`, kind: 'title' });
    if (widget.image) replacements.set(widget.image, { field: `${prefix}Image`, kind: 'image' });
    if (widget.link && ['button', 'card'].includes(widget.type)) {
      replacements.set(widget.link, { field: `${prefix}Url`, kind: 'link', label: widget.type === 'button' ? `${prefix}Label` : null });
      if (widget.type === 'button') walk(widget.link.children, (node) => { if (hasClass(node, 'elementor-button-text')) replacements.set(node, { field: `${prefix}Label`, kind: 'title' }); });
    }
  }
  const options = { replace(node) {
    if (node === hero && (content[heroImageField]?.url || visualPreview)) {
      const props = attributesToProps(node.attribs);
      return <section {...props} style={content[heroImageField]?.url ? { ...props.style, backgroundImage: `url(${JSON.stringify(content[heroImageField].url)})` } : props.style} data-visual-field={visualPreview ? heroImageField : undefined}>{domToReact(node.children, options)}</section>;
    }
    if ((node === overlayTitle || node === subheaderTitle) && (content.heroTitle?.trim() || visualPreview) && page.path !== 'privatlivspolitik') { const Tag = node.name; return <Tag {...attributesToProps(node.attribs)} data-visual-field={visualPreview ? 'heroTitle' : undefined}>{content.heroTitle?.trim() || domToReact(node.children)}</Tag>; }
    if (node.name === 'a' && bookingHref(node.attribs?.href) === '/book/' && !replacements.has(node)) {
      const props = attributesToProps(node.attribs);
      return <a {...props} href="/book/" target={undefined} rel={undefined}>{domToReact(node.children, options)}</a>;
    }
    const item = replacements.get(node);
    if (!item) return;
    const value = content[item.field];
    const props = attributesToProps(node.attribs || {});
    if (item.kind === 'text') {
      const changed = hasRichText(value) && JSON.stringify(value) !== JSON.stringify(item.original);
      if (!changed && !visualPreview) return;
      return <div {...props} data-visual-field={visualPreview ? item.field : undefined}>{changed ? <EditableRichText data={value} /> : domToReact(node.children)}</div>;
    }
    if (item.kind === 'image' && (value?.url || visualPreview)) return <img {...props} src={value?.url || node.attribs.src} srcSet={value?.url ? undefined : node.attribs.srcset} alt={value?.alt || node.attribs.alt || ''} width={value?.width || node.attribs.width} height={value?.height || node.attribs.height} data-visual-field={visualPreview ? item.field : undefined} />;
    if (item.kind === 'title' && (value?.trim() || visualPreview)) { const Tag = node.name; return <Tag {...props} data-visual-field={visualPreview ? item.field : undefined}>{hasClass(node, 'elementor-button-text') ? buttonLabel(value?.trim()) || domToReact(node.children) : value?.trim() || domToReact(node.children)}</Tag>; }
    if (item.kind === 'link' && (value?.trim() || visualPreview || (item.label && content[item.label]?.trim()))) {
      const href = /^(https:\/\/|\/(?!\/))/i.test(value || '') ? bookingHref(value) : bookingHref(node.attribs.href);
      return <a {...props} href={href} target={href === "/book/" ? undefined : props.target} data-visual-field={visualPreview ? item.field : undefined}>{domToReact(node.children, options)}</a>;
    }
  } };
  return fragment ? <>{domToReact(nodes, options)}</> : <div id="Wrapper" tabIndex={-1}>{domToReact(nodes, options)}</div>;
}
