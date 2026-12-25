import { htmlToDOM, domToReact, attributesToProps } from 'html-react-parser';
import { prepareBlogMarkup } from './blog-markup';
const has = (node, name) => (node.attribs?.class || '').split(/\s+/).includes(name);
function walk(nodes, visit) { for (const node of nodes || []) { visit(node); walk(node.children, visit); } }

export default function ArticleListing({ html, articles, newPosts = [] }) {
  const nodes = htmlToDOM(html), replacements = new Map();
  prepareBlogMarkup(nodes, articles);
  walk(nodes, (card) => {
    if (!has(card, 'post-item')) return;
    let title, image, excerpt;
    walk([card], (node) => {
      if (node.name === 'a' && has(node.parent, 'entry-title')) title = node;
      if (!image && node.name === 'img' && has(node, 'wp-post-image')) image = node;
      if (has(node, 'post-excerpt')) excerpt = node;
    });
    const article = articles[(title?.attribs?.href || '').replace(/^\/+|\/+$/g, '')];
    if (!article) return;
    if (title && article.articleTitle?.trim()) replacements.set(title, <a {...attributesToProps(title.attribs)}>{article.articleTitle}</a>);
    if (image && article.featuredImage?.url) replacements.set(image, <img {...attributesToProps(image.attribs)} src={article.featuredImage.url} srcSet={undefined} alt={article.featuredImage.alt || ''} />);
    if (excerpt && article.articleExcerpt?.trim()) replacements.set(excerpt, <div {...attributesToProps(excerpt.attribs)}>{article.articleExcerpt}</div>);
  });
  const options = { replace(node) {
    if (has(node, 'posts_group') && has(node, 'grid') && newPosts.length) return <div {...attributesToProps(node.attribs)}>{newPosts.map((post) => <article key={post.id} className="post-item isotope-item clearfix new-blog-card"><div className="post-photo-wrapper"><div className="image_wrapper">{post.image?.url && <a href={`/blog/${post.slug}/`} aria-label={post.title}><img src={post.image.url} alt={post.image.alt || ''} width={post.image.width} height={post.image.height} loading="lazy" /></a>}</div></div><div className="post-desc-wrapper"><div className="post-desc"><div className="post-title"><h2 className="entry-title article-heading"><a href={`/blog/${post.slug}/`}>{post.title}</a></h2></div><div className="post-excerpt">{post.excerpt}</div><div className="post-footer"><a href={`/blog/${post.slug}/`} aria-label={`Læs mere – ${post.title}`}>Læs mere</a></div></div></div></article>)}{domToReact(node.children, options)}</div>;
    return replacements.get(node);
  } };
  return <div id="Wrapper" tabIndex={-1}>{domToReact(nodes, options)}</div>;
}
