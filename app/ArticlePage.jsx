import { htmlToDOM, domToReact, attributesToProps } from 'html-react-parser';
import EditableRichText, { hasRichText } from './EditableRichText';

const has = (node, name) => (node.attribs?.class || '').split(/\s+/).includes(name);
function walk(nodes, visit) { for (const node of nodes || []) { visit(node); walk(node.children, visit); } }

export default function ArticlePage({ html, content = {}, defaults, visualPreview = false }) {
  const nodes = htmlToDOM(html.replaceAll('https://vanloese-kropsterapi.planway.com/', '/book/'));
  let body, title, image, imageLink;
  walk(nodes, (node) => {
    if (!body && has(node, 'the_content_wrapper')) body = node;
    if (node.attribs?.id === 'Subheader') walk([node], (child) => { if (has(child, 'title')) title = child; });
    if (!image && node.name === 'img' && has(node, 'wp-post-image')) {
      let parent = node.parent;
      while (parent && !has(parent, 'single-photo-wrapper')) parent = parent.parent;
      if (parent) { image = node; let link = node.parent; while (link && link !== parent && link.name !== 'a') link = link.parent; if (link?.name === 'a') imageLink = link; }
    }
  });
  const options = { replace(node) {
    if (node === body && (visualPreview || (hasRichText(content.articleBody) && JSON.stringify(content.articleBody) !== JSON.stringify(defaults)))) {
      const changed = hasRichText(content.articleBody) && JSON.stringify(content.articleBody) !== JSON.stringify(defaults);
      return <div {...attributesToProps(node.attribs)} data-visual-field={visualPreview ? 'articleBody' : undefined}>{changed ? <EditableRichText data={content.articleBody} /> : domToReact(node.children)}</div>;
    }
    if (node === title && (visualPreview || content.articleTitle?.trim())) {
      const Tag = node.name;
      return <Tag {...attributesToProps(node.attribs)} data-visual-field={visualPreview ? 'articleTitle' : undefined}>{content.articleTitle?.trim() || domToReact(node.children)}</Tag>;
    }
    if (node === imageLink && content.featuredImage?.url) return <a {...attributesToProps(node.attribs)} href={content.featuredImage.url}>{domToReact(node.children, options)}</a>;
    if (node === image && (content.featuredImage?.url || visualPreview)) {
      const source = content.featuredImage;
      return <img {...attributesToProps(node.attribs)} src={source?.url || node.attribs.src} srcSet={source?.url ? undefined : node.attribs.srcset} alt={source?.alt || node.attribs.alt || ''} width={source?.width || node.attribs.width} height={source?.height || node.attribs.height} data-visual-field={visualPreview ? 'featuredImage' : undefined} />;
    }
  } };
  return <div id="Wrapper" tabIndex={-1}>{domToReact(nodes, options)}</div>;
}
