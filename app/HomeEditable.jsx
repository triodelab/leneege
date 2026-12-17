import { Fragment } from 'react';
import EditableRichText, { hasRichText } from './EditableRichText';
import { defaultRichText } from '../cms/homepage-fields';
import { textStyles } from '../cms/text-styles';

function isDefault(data, field) {
  return !hasRichText(data) || JSON.stringify(data) === JSON.stringify(defaultRichText(field));
}

function inline(nodes, insideLink = false) {
  return (nodes || []).map((node, index) => {
    if (node.type === 'linebreak') return <br key={index} />;
    if (node.type === 'text') {
      let result = node.text;
      if (node.format & 1) result = <strong>{result}</strong>;
      if (node.format & 2) result = <em>{result}</em>;
      if (node.format & 4) result = <s>{result}</s>;
      if (node.format & 8) result = <u>{result}</u>;
      if (node.format & 16) result = <code>{result}</code>;
      if (node.format & 32) result = <sub>{result}</sub>;
      if (node.format & 64) result = <sup>{result}</sup>;
      const style = {};
      for (const [name, value] of Object.entries(node.$ || {})) Object.assign(style, textStyles[name]?.[value]?.css || {});
      return <span key={index} style={style}>{result}</span>;
    }
    if ((node.type === 'link' || node.type === 'autolink') && !insideLink) {
      const url = node.fields?.url || node.url || '';
      if (/^(\/(?!\/)|https:\/\/|mailto:|tel:)/i.test(url)) return <a key={index} href={url} {...(node.fields?.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inline(node.children, true)}</a>;
    }
    return <Fragment key={index}>{inline(node.children, insideLink)}</Fragment>;
  });
}

export function HomeHeading({ as: Tag = 'h2', field, value, visualPreview, insideLink = false, children, ...props }) {
  const changed = !isDefault(value, field);
  const blocks = value?.root?.children || [];
  const alignment = changed && ['left', 'center', 'right', 'justify', 'start', 'end'].includes(blocks[0]?.format) ? blocks[0].format : undefined;
  return <Tag {...props} style={{ ...props.style, ...(alignment && { textAlign: alignment }) }} data-visual-field={visualPreview ? field : undefined}>
    {changed ? blocks.map((block, index) => <Fragment key={index}>{index > 0 && <br />}{inline(block.children, insideLink)}</Fragment>) : children}
  </Tag>;
}

export function HomeBody({ field, value, visualPreview, children }) {
  const changed = !isDefault(value, field);
  if (!changed && !visualPreview) return children;
  return <div data-visual-field={visualPreview ? field : undefined}>{changed ? <EditableRichText data={value} /> : children}</div>;
}

export function homeImage(value, fallback) {
  return value && typeof value === 'object' && value.url ? { src: value.url, alt: value.alt || '' } : fallback;
}

export function homeText(value, fallback) {
  return typeof value === 'string' && value.trim() ? value : fallback;
}
