import { htmlToDOM, domToReact, attributesToProps } from 'html-react-parser';
import EditableRichText, { hasRichText } from './EditableRichText';
import { prepareBlogMarkup } from './blog-markup';
import { articleSchema, serializeJsonLd } from '../lib/business-schema';

const has = (node, name) => (node.attribs?.class || '').split(/\s+/).includes(name);
function walk(nodes, visit) { for (const node of nodes || []) { visit(node); walk(node.children, visit); } }

export default function ArticlePage({ html, content = {}, defaults, visualPreview = false, path }) {
  const nodes = htmlToDOM(html.replaceAll('https://vanloese-kropsterapi.planway.com/', '/book/'));
  if (path?.startsWith('uncategorized/')) prepareBlogMarkup(nodes);
  let body, title, image, imageLink, datePublished;
  walk(nodes, (node) => {
    if (node.name === 'time' && node.attribs.itemprop === 'datePublished') datePublished = node.attribs.datetime;
    if (!body && has(node, 'the_content_wrapper')) body = node;
    if (node.attribs?.id === 'Subheader') walk([node], (child) => { if (has(child, 'title')) title = child; });
    if (!image && node.name === 'img' && has(node, 'wp-post-image')) {
      let parent = node.parent;
      while (parent && !has(parent, 'single-photo-wrapper')) parent = parent.parent;
      if (parent) { image = node; let link = node.parent; while (link && link !== parent && link.name !== 'a') link = link.parent; if (link?.name === 'a') imageLink = link; }
    }
  });
  const options = { replace(node) {
    // Retire the hidden WordPress publisher logo and its obsolete microdata.
    if (node.attribs?.itemprop === 'publisher' && node.attribs.style === 'display:none;') return <></>;
    if (node === body && (visualPreview || (hasRichText(content.articleBody) && JSON.stringify(content.articleBody) !== JSON.stringify(defaults)))) {
      const changed = hasRichText(content.articleBody) && JSON.stringify(content.articleBody) !== JSON.stringify(defaults);
      return <div {...attributesToProps(node.attribs)} data-visual-field={visualPreview ? 'articleBody' : undefined}>{changed ? <EditableRichText data={content.articleBody} /> : domToReact(node.children)}</div>;
    }
    if (node === title && (visualPreview || content.articleTitle?.trim())) {
      const Tag = node.name;
      return <Tag {...attributesToProps(node.attribs)} data-visual-field={visualPreview ? 'articleTitle' : undefined}>{content.articleTitle?.trim() || domToReact(node.children)}</Tag>;
    }
    if (node === imageLink && content.featuredImage?.url) return <a {...attributesToProps(node.attribs)} href={content.featuredImage.url} aria-label={`Vis større billede – ${headline}`}>{domToReact(node.children, options)}</a>;
    if (node === image && (content.featuredImage?.url || visualPreview)) {
      const source = content.featuredImage;
      return <img {...attributesToProps(node.attribs)} src={source?.url || node.attribs.src} srcSet={source?.url ? undefined : node.attribs.srcset} alt={source?.alt || node.attribs.alt || ''} width={source?.width || node.attribs.width} height={source?.height || node.attribs.height} data-visual-field={visualPreview ? 'featuredImage' : undefined} />;
    }
  } };
  const headline = content.articleTitle?.trim() || title?.children.map(child => child.data).join('').trim();
  const schema = path?.startsWith('uncategorized/') && headline && articleSchema(path, {
    headline, datePublished, image: content.featuredImage?.url || image?.attribs.src,
  });
  return <div id="Wrapper" tabIndex={-1}>
    {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />}
    {domToReact(nodes, options)}
  </div>;
}
