import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import Homepage from "../Homepage";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../SiteFooter";
import CookieConsent from "../CookieConsent";
import BlogEnhancements from "../BlogEnhancements";
import routes from "../content/routes.json";
import { withFirstVisitValues } from "../consultation";
import { canonicalUrl, HOME_DESCRIPTION, OG_IMAGE } from "../seo";
import { businessSchema, serializeJsonLd } from "../../lib/business-schema";
import { REVIEW_NOINDEX_PATHS } from "../indexing";
import introDefaults from "../content/home-intro.json";

export const dynamicParams = false;
export const revalidate = 60;

export function generateStaticParams() {
  return [{ slug: [] }, ...Object.keys(routes).map((path) => ({ slug: path.split("/") }))];
}

export async function generateMetadata({ params }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const page = routes[path];
  if (path && !page) return {};

  const title = page?.title ?? "Kropsterapi i Vanløse | Lene Ege";
  const description = page ? (page.description ? withFirstVisitValues(page.description) : null) : HOME_DESCRIPTION;
  return {
    title,
    description,
    ...(REVIEW_NOINDEX_PATHS.has(path) ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: canonicalUrl(path) },
    // Metadata is merged shallowly, so openGraph and twitter must carry their own images here.
    openGraph: {
      type: path.startsWith("uncategorized/") ? "article" : "website",
      url: canonicalUrl(path),
      title,
      ...(description && { description }),
      images: [OG_IMAGE],
      locale: "da_DK",
      siteName: "Kropsterapeut Lene Ege",
    },
    twitter: {
      card: "summary_large_image",
      title,
      ...(description && { description }),
      images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
    },
  };
}

export default async function Page({ params }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const page = routes[path];
  if (path && !page) notFound();

  // Hero image of each page that has one; each name has an -optimized.webp next to the JPEG (see README).
  const heroImages = {
    "": "krop-terapi-1",
    kontakt: "Smertebehandling-2-1-e1666707272667",
    "ydelser/kropsterapi": "kropsterapi-1",
    ydelser: "Traumebehandling-2-1-e1665739917398",
    "ydelser/se-terapi": "Traumebehandling-2-1-e1665739917398",
    "ydelser/smertebehandling": "Traumebehandling-2-1-e1665739917398",
    "ydelser/ptsd-behandling": "pexels-elina-fairytale-3865793-scaled",
    "ydelser/traumeterapi": "kropsbehandling",
    priser: "pexels-elina-fairytale-3865793-scaled",
    "om-mig": "pexels-elina-fairytale-3865796-scaled",
    blog: "pexels-elina-fairytale-3865796-scaled",
    privatlivspolitik: "PTSD-behandling",
  };
  if (Object.hasOwn(heroImages, path)) {
    preload(`/media/leneege.com/wp-content/uploads/2022/10/${heroImages[path]}-optimized.webp`, {
      as: "image",
      type: "image/webp",
      fetchPriority: "high",
    });
  }

  let content;
  if (page) {
    // These local snapshots contain the original page markup with scripts and event attributes removed.
    const html = withFirstVisitValues(await readFile(join(process.cwd(), "app", "content", page.file), "utf8"));
    content = <div id="Wrapper" tabIndex={-1} dangerouslySetInnerHTML={{ __html: html }} />;
  } else {
    let intro = { heading: introDefaults.heading, ...Object.fromEntries(introDefaults.paragraphs.map((text, i) => [`paragraph${i + 1}`, text])) };
    if (process.env.PAYLOAD_CONTENT_ENABLED === 'true' && process.env.NODE_ENV !== 'production') {
      try {
        const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')]);
        const payload = await getPayload({ config });
        intro = await payload.findGlobal({ slug: 'forside-introduktion', depth: 0 });
      } catch (error) {
        console.error('Payload content unavailable:', error.message);
      }
    }
    preload("/media/fonts.gstatic.com/s/kronaone/v15/jAnEgHdjHcjgfIb1ZcUyNoWg_8a0Ww.woff2", {
      as: "font",
      type: "font/woff2",
      crossOrigin: "anonymous",
    });
    content = (
      <div id="Wrapper">
        <div className="hero-offset" aria-hidden="true" />
        <Homepage intro={intro} />
      </div>
    );
  }

  return (
    <>
      <a className="skip-link" href={page ? "#Wrapper" : "#main"}>Spring til indhold</a>
      <SiteHeader path={path ? `/${path}/` : "/"} />
      <CookieConsent />
      {businessSchema(path) && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(businessSchema(path)) }}
        />
      )}
      {content}
      {path.startsWith("uncategorized/") && <BlogEnhancements post={path} />}
      {(path === "blog" || path.startsWith("author/") || path.startsWith("category/")) && <BlogEnhancements showCounts />}
      <SiteFooter />
    </>
  );
}
