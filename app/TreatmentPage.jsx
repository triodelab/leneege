import { bookingHref, buttonLabel } from './booking';
import { htmlToDOM, domToReact, attributesToProps } from 'html-react-parser';
import EditableRichText, { hasRichText } from './EditableRichText';
import { getWidgets } from './widget-markup';

const hasClass = (node, name) => (node.attribs?.class || '').split(/\s+/).includes(name);
const defaultBookingTitle = 'Book kropsterapi med det samme';
const defaultBookingBody = 'Anbefaler, at du booker den første session. Herefter kan vi finde ud af, hvordan vi kan tilrettelægge et forløb som passer dig.';
function walk(nodes, visit) { for (const node of nodes || []) { visit(node); walk(node.children, visit); } }

export default function TreatmentPage({ html, content = {}, defaults, visualPreview = false, page, extraDefaults = [] }) {
  const nodes = htmlToDOM(html.replaceAll('https://vanloese-kropsterapi.planway.com/', '/book/').replaceAll('Book en tid →', 'Book en tid'));
  const rows = [];
  walk(nodes, (node) => { if (hasClass(node, 'therapy-row')) rows.push(node); });
  const copies = new Map(), images = new Map();
  const extra = new Map();
  for (const widget of getWidgets(nodes, page || { path: '' })) if (widget.type === 'text') extra.set(widget.container, { field: `widget${widget.id}Text`, original: extraDefaults.find((item) => item.id === widget.id)?.text });
  let hero, subheaderTitle, overlayTitle, booking;
  walk(nodes, (node) => {
    if (node.name === 'section' && !hero && hasClass(node, 'elementor-top-section')) hero = node;
    if (node.attribs?.id === 'Subheader') walk([node], (child) => { if (hasClass(child, 'title')) subheaderTitle = child; });
    if (hasClass(node, 'leneege-page-title-overlay')) overlayTitle = node;
    if (hasClass(node, 'elementor-image-box-content') || hasClass(node, 'therapy-booking-cta')) booking = node;
  });
  const bookingChildren = booking?.children?.filter((node) => node.type === 'tag') || [];
  let bookingBackground = booking?.parent;
  while (bookingBackground && !hasClass(bookingBackground, 'elementor-widget-wrap')) bookingBackground = bookingBackground.parent;
  const bookingTitle = bookingChildren.find((node) => /^h[1-6]$/.test(node.name));
  const bookingBody = bookingChildren.find((node) => node.name === 'p');
  const bookingLink = bookingChildren.find((node) => node.name === 'a');
  rows.forEach((row, index) => {
    walk([row], (node) => { if (hasClass(node, 'therapy-row-copy')) copies.set(node, index); if (node.name === 'img' && ![...images.values()].includes(index)) images.set(node, index); });
  });
  const options = { replace(node) {
    if (node === bookingBackground && (content.ctaImage?.url || visualPreview)) {
      const props = attributesToProps(node.attribs);
      return <div {...props} style={content.ctaImage?.url ? { ...props.style, backgroundImage: `url(${JSON.stringify(content.ctaImage.url)})` } : props.style} data-visual-field={visualPreview ? 'ctaImage' : undefined}>{domToReact(node.children, options)}</div>;
    }
    if (extra.has(node)) {
      const item = extra.get(node), value = content[item.field];
      const changed = hasRichText(value) && JSON.stringify(value) !== JSON.stringify(item.original);
      if (changed || visualPreview) return <div {...attributesToProps(node.attribs)} data-visual-field={visualPreview ? item.field : undefined}>{changed ? <EditableRichText data={value} /> : domToReact(node.children)}</div>;
    }
    if (node === hero && (content.heroImage?.url || visualPreview)) {
      const props = attributesToProps(node.attribs);
      return <section {...props} data-visual-field={visualPreview ? 'heroImage' : undefined} style={content.heroImage?.url ? { ...props.style, backgroundImage: `url(${JSON.stringify(content.heroImage.url)})` } : props.style}>{domToReact(node.children, options)}</section>;
    }
    if ((node === subheaderTitle || node === overlayTitle) && (content.heroTitle?.trim() || visualPreview)) {
      const Tag = node.name;
      return <Tag {...attributesToProps(node.attribs)} data-visual-field={visualPreview ? 'heroTitle' : undefined}>{content.heroTitle?.trim() || domToReact(node.children)}</Tag>;
    }
    if (node === bookingTitle) {
      const Tag = node.name;
      return <Tag {...attributesToProps(node.attribs)} data-visual-field={visualPreview ? 'ctaTitle' : undefined}>{content.ctaTitle?.trim() || (!bookingBody ? defaultBookingTitle : domToReact(node.children))}</Tag>;
    }
    if (node === bookingBody && (content.ctaBody?.trim() || visualPreview)) return <p {...attributesToProps(node.attribs)} style={{ whiteSpace: 'pre-line' }} data-visual-field={visualPreview ? 'ctaBody' : undefined}>{content.ctaBody?.trim() || domToReact(node.children)}</p>;
    if (node === bookingLink) {
      const href = /^(https:\/\/|\/(?!\/))/i.test(content.ctaUrl || '') ? bookingHref(content.ctaUrl) : node.attribs.href;
      return <>{!bookingBody && <p style={{ whiteSpace: 'pre-line' }} data-visual-field={visualPreview ? 'ctaBody' : undefined}>{content.ctaBody?.trim() || defaultBookingBody}</p>}<a {...attributesToProps(node.attribs)} href={href} target={href === '/book/' ? undefined : node.attribs.target} data-visual-field={visualPreview ? 'ctaButton' : undefined}>{buttonLabel(content.ctaButton?.trim()) || domToReact(node.children)}</a></>;
    }
    if (copies.has(node)) {
      const index = copies.get(node), key = `row${index + 1}Text`, value = content[key];
      const changed = hasRichText(value) && JSON.stringify(value) !== JSON.stringify(defaults[index]?.text);
      if (changed || visualPreview) return <div className="therapy-row-copy" data-visual-field={visualPreview ? key : undefined}>{changed ? <EditableRichText data={value} /> : domToReact(node.children)}</div>;
    }
    if (images.has(node)) {
      const index = images.get(node), key = `row${index + 1}Image`, image = content[key];
      if (image && typeof image === 'object' && image.url) return <img src={image.url} alt={image.alt || ''} width={image.width || undefined} height={image.height || undefined} loading="lazy" decoding="async" data-visual-field={visualPreview ? key : undefined} />;
      if (visualPreview) return <span className="treatment-image-preview" data-visual-field={key}>{domToReact([node])}</span>;
    }
  } };
  return <div id="Wrapper" tabIndex={-1}>{domToReact(nodes, options)}</div>;
}
