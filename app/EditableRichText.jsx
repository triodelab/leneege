import { normalizeBookingContent } from './booking';
import { RichText } from '@payloadcms/richtext-lexical/react';
import { textStyles } from '../cms/text-styles.js';

const converters = ({ defaultConverters }) => ({
  ...defaultConverters,
  text: (args) => {
    const content = defaultConverters.text(args);
    const styles = {};
    for (const [key, value] of Object.entries(args.node.$ || {})) {
      Object.assign(styles, textStyles[key]?.[value]?.css || {});
    }
    return Object.keys(styles).length ? <span style={styles}>{content}</span> : content;
  },
});

export default function EditableRichText({ data, className }) {
  if (!data?.root?.children?.length) return null;
  return <RichText data={normalizeBookingContent(data)} converters={converters} className={className} />;
}

export function hasRichText(data) {
  function hasContent(node) {
    if (typeof node.text === 'string' && node.text.trim()) return true;
    if (node.type === 'upload' || node.type === 'horizontalrule') return true;
    return Array.isArray(node.children) && node.children.some(hasContent);
  }
  return Boolean(data?.root && hasContent(data.root));
}
