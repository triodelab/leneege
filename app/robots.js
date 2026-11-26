import { SITE_URL, isIndexableEnvironment } from "./seo";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(isIndexableEnvironment() && { sitemap: `${SITE_URL}/sitemap.xml` }),
  };
}
