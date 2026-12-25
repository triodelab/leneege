import { cache } from "react";
import BookingPage from "../BookingPage";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import Homepage from "../Homepage";
import AboutPage from "../AboutPage";
import PricingPage from "../PricingPage";
import TreatmentPage from "../TreatmentPage";
import ArticlePage from "../ArticlePage";
import ArticleListing from "../ArticleListing";
import NewBlogPost from "../NewBlogPost";
import WidgetPage from "../WidgetPage";
import ContactPage from "../ContactPage";
import { treatmentByPath, treatmentDefaults } from '../../cms/treatment-pages';
import { articleByPath, articleDefaults, articlePages } from '../../cms/article-pages';
import { widgetByPath, widgetDefaults, aboutWidgets } from '../../cms/widget-pages';
import SiteHeader from "../SiteHeader";
import SiteFooter from "../SiteFooter";
import CookieConsent from "../CookieConsent";
import BlogEnhancements from "../BlogEnhancements";
import routes from "../content/routes.json";
import { withFirstVisitValues } from "../consultation";
import { contactValues } from "../contact-content";
import { canonicalUrl, HOME_DESCRIPTION, OG_IMAGE } from "../seo";
import { articleSchema, treatmentSchema, businessSchema, serializeJsonLd } from "../../lib/business-schema";
import { NOINDEX_PATHS } from "../indexing";
import introDefaults from "../content/home-intro.json";
import { payloadEnabled } from '../../cms/runtime.js';

export const dynamicParams = true;
export const revalidate = 60;

const consultationValues = cache(async () => {
  if (!payloadEnabled()) return {};
  try {
    const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')]);
    return await (await getPayload({ config })).findGlobal({ slug: 'konsultation', depth: 0 });
  } catch (error) {
    console.error('Payload consultation values unavailable:', error.message);
    return {};
  }
});

const getArticleContent = cache(async (slug) => {
  if (!payloadEnabled()) return {};
  try {
    const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')]);
    return await (await getPayload({ config })).findGlobal({ slug, depth: 1 });
  } catch (error) {
    console.error('Payload article content unavailable:', error.message);
    return {};
  }
});

const getPublishedPost = cache(async (slug) => {
  if (!payloadEnabled() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  try {
    const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')]);
    const result = await (await getPayload({ config })).find({ collection: 'blog-posts', where: { slug: { equals: slug } }, limit: 1, depth: 1, overrideAccess: false });
    return result.docs[0] || null;
  } catch (error) { console.error('Payload blog post unavailable:', error.message); return null; }
});

export function generateStaticParams() {
  return [{ slug: [] }, ...Object.keys(routes).map((path) => ({ slug: path.split("/") }))];
}

export async function generateMetadata({ params }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const page = routes[path];
  const post = slug[0] === 'blog' && slug.length === 2 ? await getPublishedPost(slug[1]) : null;
  const booking = path === "book";
  if (path && !page && !post && !booking) return {};

  const article = articleByPath[path];
  const saved = article ? await getArticleContent(article.slug) : null;
  const customTitle = post?.title?.trim() || saved?.articleTitle?.trim();
  const title = booking ? "Book en tid hos Lene Ege | Vanløse Kropsterapi"
    : customTitle ? `${customTitle} | Lene Ege` : page?.title ?? "Kropsterapi i Vanløse, København | Lene Ege";
  const description = booking ? "Vil du bestille en tid hos mig i Vanløse? Vælg Lene som behandler i kalenderen, vælg din konsultation og find en dag, der passer dig."
    : post?.excerpt?.trim() || saved?.articleExcerpt?.trim() || (page
      ? withFirstVisitValues(page.description, page.description.includes("{{") ? await consultationValues() : {})
      : HOME_DESCRIPTION);
  const media = post?.image || saved?.featuredImage;
  const image = media?.url ? { url: media.url, alt: media.alt || title }
    : page?.image ? { url: page.image, alt: title } : OG_IMAGE;
  return {
    title,
    description,
    ...(NOINDEX_PATHS.has(path) ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: canonicalUrl(path) },
    // Metadata is merged shallowly, so openGraph and twitter must carry their own images here.
    openGraph: {
      type: post || path.startsWith("uncategorized/") ? "article" : "website",
      url: canonicalUrl(path),
      title,
      ...(description && { description }),
      images: [image],
      locale: "da_DK",
      siteName: "Kropsterapeut Lene Ege",
    },
    twitter: {
      card: "summary_large_image",
      title,
      ...(description && { description }),
      images: [image],
    },
  };
}

export default async function Page({ params }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const page = routes[path];
  const newPost = slug[0] === 'blog' && slug.length === 2 ? await getPublishedPost(slug[1]) : null;
  if (path && !page && !newPost && path !== "book") notFound();

  let payload;
  let navigation;
  if (payloadEnabled()) {
    try {
      const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')]);
      payload = await getPayload({ config });
      navigation = await payload.findGlobal({ slug: 'navigation', depth: 1 });
    } catch (error) {
      console.error('Payload navigation unavailable:', error.message);
    }
  }
  if (path === 'book') return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(businessSchema(path)) }} />
      <a className="skip-link" href="#main">Spring til indhold</a>
      <SiteHeader path="/book/" navigation={navigation} />
      <CookieConsent />
      <BookingPage />
      <SiteFooter />
    </>
  );
  if (newPost) {
    const schema = articleSchema(path, {
      headline: newPost.title, image: newPost.image?.url,
      datePublished: newPost.publishedAt || newPost.createdAt, dateModified: newPost.updatedAt,
    });
    return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} /><a className="skip-link" href="#main">Spring til indhold</a><SiteHeader path="/blog/" navigation={navigation} /><CookieConsent /><NewBlogPost post={newPost} /><SiteFooter /></>;
  }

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
  let schema = businessSchema(path);
  if (page) {
    // These local snapshots contain the original page markup with scripts and event attributes removed.
    let html = await readFile(join(process.cwd(), "app", "content", page.file), "utf8");
    if (html.includes("{{")) html = withFirstVisitValues(html, await consultationValues());
    if (path === 'kontakt' && payload) {
      try { html = contactValues(html, await payload.findGlobal({ slug: 'kontaktoplysninger', depth: 0 })); }
      catch (error) { console.error('Payload contact content unavailable:', error.message); }
    }
    let aboutContent;
    if (path === 'om-mig' && payload) {
      try { aboutContent = await payload.findGlobal({ slug: 'om-mig', depth: 1 }); }
      catch (error) { console.error('Payload about content unavailable:', error.message); }
    }
    let pricingContent;
    if (path === 'priser' && payload) {
      try { pricingContent = await payload.findGlobal({ slug: 'priser', depth: 1 }); }
      catch (error) { console.error('Payload pricing content unavailable:', error.message); }
    }
    const treatment = treatmentByPath[path];
    const article = articleByPath[path];
    const widgetPage = widgetByPath[path];
    let widgetContent;
    if (widgetPage && payload) {
      try { widgetContent = await payload.findGlobal({ slug: widgetPage.slug, depth: 1 }); }
      catch (error) { console.error('Payload page content unavailable:', error.message); }
    }
    let articleListing = path === 'blog' ? {} : undefined;
    const newPosts = [];
    if (payload && (path === 'blog' || path.startsWith('author/') || path.startsWith('category/'))) {
      const entries = await Promise.all(articlePages.filter((item) => item.path !== 'klinikker')
        .map(async (item) => [item.path, await getArticleContent(item.slug)]));
      articleListing = Object.fromEntries(entries);
      if (path === 'blog') {
        try {
          let result, pageNumber = 1;
          do {
            result = await payload.find({ collection: 'blog-posts', overrideAccess: false, page: pageNumber, limit: 100, depth: 1, sort: '-createdAt' });
            newPosts.push(...result.docs); pageNumber += 1;
          } while (result.hasNextPage);
        }
        catch (error) { console.error('Payload blog posts unavailable:', error.message); }
      }
    }
    const articleContent = article ? await getArticleContent(article.slug) : undefined;
    let treatmentContent;
    if (treatment && payload) {
      try { treatmentContent = await payload.findGlobal({ slug: treatment.slug, depth: 1 }); }
      catch (error) { console.error('Payload treatment content unavailable:', error.message); }
    }
    if (treatment) schema = treatmentSchema(path, treatmentContent?.heroTitle?.trim() || treatment.title);
    content = path === 'om-mig' ? <div id="Wrapper" tabIndex={-1}><AboutPage html={html} content={aboutContent} cvDefaults={widgetDefaults(aboutWidgets).map(({ id, text }) => ({ id, text }))} /></div> : path === 'priser' ? <PricingPage html={html} content={pricingContent} consultation={await consultationValues()} /> : treatment ? <TreatmentPage html={html} content={treatmentContent} defaults={treatmentDefaults(treatment)} page={treatment} extraDefaults={widgetDefaults(treatment).map(({ id, text }) => ({ id, text }))} /> : article ? <ArticlePage path={path} html={html} content={articleContent} defaults={articleDefaults(article)} /> : path === 'kontakt' ? <ContactPage html={html} content={widgetContent} /> : widgetPage ? <WidgetPage html={html} page={widgetPage} content={widgetContent} defaults={widgetDefaults(widgetPage).map(({ id, text }) => ({ id, text }))} /> : articleListing ? <ArticleListing html={html} articles={articleListing} newPosts={newPosts} /> : <div id="Wrapper" tabIndex={-1} dangerouslySetInnerHTML={{ __html: html }} />;
  } else {
    let intro = { heading: introDefaults.heading, ...Object.fromEntries(introDefaults.paragraphs.map((text, i) => [`paragraph${i + 1}`, text])) };
    if (payload) {
      try {
        intro = await payload.findGlobal({ slug: 'forside-introduktion', depth: 1 });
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
      <SiteHeader path={path ? `/${path}/` : "/"} navigation={navigation} />
      <CookieConsent />
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
        />
      )}
      {content}
      {path.startsWith("uncategorized/") && <BlogEnhancements post={path} />}
      {(path === "blog" || path.startsWith("author/") || path.startsWith("category/")) && <BlogEnhancements showCounts />}
      <SiteFooter />
    </>
  );
}
