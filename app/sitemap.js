import routes from "./content/routes.json";
import { canonicalUrl, isIndexableEnvironment } from "./seo";
import { REVIEW_NOINDEX_PATHS } from "./indexing";

export default function sitemap() {
  if (!isIndexableEnvironment()) return [];
  // The privacy notice is a review draft until its controller and retention details are confirmed.
  return ["", ...Object.keys(routes).filter((path) => !REVIEW_NOINDEX_PATHS.has(path))].map((path) => ({ url: canonicalUrl(path) }));
}
