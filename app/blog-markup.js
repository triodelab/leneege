// Keep the original WordPress layout, but name its repeated controls by destination.
import routes from './content/routes.json' with { type: 'json' };

const shares = { facebook: 'Facebook', linkedin: 'LinkedIn', twitter: 'X', pinterest: 'Pinterest' };
function text(node) {
  return node.data ?? node.children?.map(text).join('') ?? '';
}

export function prepareBlogMarkup(nodes, articles = {}) {
  function visit(node, currentTitle) {
    if (node.type === 'text') {
      if (node.data === 'Read more') node.data = 'Læs mere';
      if (node.data === 'Related posts') node.data = 'Andre indlæg';
      if (node.parent?.attribs?.class === 'label') {
        node.data = node.data.replace(/^Published by\b/, 'Skrevet af').replace(/^on\b/, 'den');
      }
      if (node.data === 'Share' && node.parent?.attribs?.class === 'share-label') node.data = 'Del';
      return;
    }
    const attrs = node.attribs;
    if (!attrs) return;
    const cls = attrs.class || '';
    // Never rewrite the author's headings, labels or links in the post itself.
    if (cls.split(/\s+/).includes('the_content_wrapper')) return;
    if (node.name === 'i' && attrs['aria-label']) {
      delete attrs['aria-label'];
      attrs['aria-hidden'] = 'true';
    }
    if (node.name === 'h4') {
      node.name = cls.includes('entry-title') || text(node) === 'Related posts' ? 'h2' : 'h3';
      attrs.class = (cls + ' article-heading').trim();
    }
    if (node.name === 'h6' && node.parent?.attribs?.class === 'desc') {
      node.name = 'span';
      attrs.class = 'post-nav-label';
    }
    if (node.name === 'h5' && node.children.some(n => n.attribs?.href?.startsWith('/author/'))) {
      node.name = 'p';
      attrs.class = 'post-author-name';
    }
    if (node.name === 'a') {
      const href = attrs.href || '';
      const path = href.split('#')[0].replace(/^\/+|\/+$/g, '');
      const name = articles[path]?.articleTitle?.trim() || routes[path]?.title?.split(' | ')[0];
      if (path.startsWith('author/')) {
        attrs.href = '/om-mig/';
        attrs.rel = 'author';
      } else if (path === 'category/uncategorized') {
        attrs.href = '/blog/';
        node.children[0].data = 'Blog';
      } else if (Object.hasOwn(shares, cls)) {
        attrs['aria-label'] = 'Del på ' + shares[cls];
      } else if (href.startsWith('/media/')) {
        attrs['aria-label'] = 'Vis større billede' + (currentTitle ? ' – ' + currentTitle : '');
      } else if (cls === 'mfn-love') {
        attrs['aria-label'] = 'Synes godt om ' + currentTitle;
      } else if (name && path.startsWith('uncategorized/')) {
        if (cls === 'post-comments') attrs['aria-label'] = 'Læs kommentarer til ' + name;
        else if (cls === 'prev' || cls === 'next') attrs['aria-label'] = (cls === 'prev' ? 'Forrige' : 'Næste') + ' indlæg – ' + name;
        else if (text(node).trim() === 'Read more') attrs['aria-label'] = 'Læs mere – ' + name;
        else if (cls === 'link' || node.parent?.attribs?.class === 'image_wrapper' || node.children.some(n => n.name === 'img')) attrs['aria-label'] = name;
      }
    }
    if (node.name === 'svg') attrs['aria-hidden'] = 'true';
    if (/\b(post-item|post-related)\b/.test(cls)) {
      const title = findHeading(node);
      const slug = title?.children.find(n => n.name === 'a')?.attribs.href?.slice(1,-1);
      if (title) currentTitle = articles[slug]?.articleTitle?.trim() || text(title);
    }
    node.children?.forEach(child => visit(child, currentTitle));
  }
  function findHeading(node) {
    if (node.name === 'h4') return node;
    for (const child of node.children || []) {
      const found = findHeading(child);
      if (found) return found;
    }
  }
  nodes.forEach(node => visit(node, 'indlægget'));
}
