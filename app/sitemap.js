import routes from "./content/routes.json";
import { canonicalUrl, isIndexableEnvironment } from "./seo";
import { REVIEW_NOINDEX_PATHS } from "./indexing";
import { payloadEnabled } from '../cms/runtime.js';

export default async function sitemap() {
  if (!isIndexableEnvironment()) return [];
  // The privacy notice is a review draft until its controller and retention details are confirmed.
  const entries = ["", ...Object.keys(routes).filter((path) => !REVIEW_NOINDEX_PATHS.has(path))].map((path) => ({ url: canonicalUrl(path) }));
  if (payloadEnabled()) {
    try {
      const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')]);
      const payload = await getPayload({ config });
      let page = 1, result;
      do {
        result = await payload.find({ collection: 'blog-posts', overrideAccess: false, page, limit: 100, depth: 0 });
        entries.push(...result.docs.map((post) => ({ url: canonicalUrl(`blog/${post.slug}`), lastModified: post.updatedAt })));
        page += 1;
      } while (result.hasNextPage);
    } catch (error) { console.error('Payload sitemap posts unavailable:', error.message); }
  }
  return entries;
}
