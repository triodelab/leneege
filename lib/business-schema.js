import { SITE_URL, canonicalUrl } from "../app/seo.js";

const personId = `${SITE_URL}/#lene-ege`;
const vanloeseId = `${SITE_URL}/klinikker/#vanloese`;
const solaId = `${SITE_URL}/klinikker/#limbra-sola`;

// The Norwegian clinic is operated by Limbra; workLocation expresses Lene's
// association without presenting it as a second Lene Ege-owned practice.
export function businessSchema(path) {
  if (!["", "klinikker", "kontakt", "om-mig", "priser", "ydelser", "book", "blog"].includes(path)) return null;
  const bothLocations = ["klinikker", "kontakt", "om-mig"].includes(path);

  const person = {
    "@type": "Person",
    "@id": personId,
    name: "Lene Ege",
    jobTitle: "Psykomotorisk terapeut og kropsterapeut",
    url: `${SITE_URL}/om-mig/`,
    sameAs: [
      "https://www.instagram.com/leneege7/",
      "https://www.facebook.com/kropsterapi.leneege",
      "https://www.linkedin.com/in/lene-ege-b82b1a35",
      "https://limbra.no/terapeuter/lene-ege/",
      "https://manuvision.dk/therapists/lene-ege/",
    ],
    workLocation: [
      { "@id": vanloeseId },
      ...(bothLocations ? [{ "@id": solaId }] : []),
    ],
  };
  const vanloese = {
    "@type": "LocalBusiness",
    "@id": vanloeseId,
    name: "Vanløse Kropsterapi",
    url: `${SITE_URL}/kontakt/`,
    telephone: "+4527509262",
    email: "lene@vanloesekropsterapi.dk",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jernbane Allé 34, st.",
      postalCode: "2720",
      addressLocality: "Vanløse",
      addressCountry: "DK",
    },
  };
  const sola = {
    "@type": "LocalBusiness",
    "@id": solaId,
    name: "Limbra Sola",
    url: "https://limbra.no/klinikker/sola/",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Solakrossen 11",
      postalCode: "4050",
      addressLocality: "Sola",
      addressCountry: "NO",
    },
  };

  const site = {
    "@type": "WebSite", "@id": SITE_URL + "/#website", url: canonicalUrl(),
    name: "Lene Ege", inLanguage: "da", publisher: { "@id": personId },
  };
  const type = { "om-mig": "AboutPage", kontakt: "ContactPage", blog: "Blog", ydelser: "CollectionPage" }[path];
  const page = {
    "@type": type || "WebPage", "@id": canonicalUrl(path) + "#page",
    url: canonicalUrl(path), inLanguage: "da", isPartOf: { "@id": site["@id"] },
    ...(path === "om-mig" ? { mainEntity: { "@id": personId } } : {}),
    ...(path === "blog" ? { author: { "@id": personId } } : {}),
    ...(bothLocations ? { about: [{ "@id": vanloeseId }, { "@id": solaId }] } : {}),
    ...(path === "book" ? { potentialAction: { "@type": "ReserveAction", target: canonicalUrl(path), name: "Book en tid hos Lene Ege" } } : {}),
  };
  return { "@context": "https://schema.org", "@graph": [site, page, person, vanloese, ...(bothLocations ? [sola] : [])] };
}

export function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function breadcrumbSchema(path, name) {
  const parent = path.startsWith("ydelser/") ? ["ydelser", "Ydelser"] : ["blog", "Blog"];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["", "Forside"], parent, [path, name]].map(([slug, label], index) => ({
      "@type": "ListItem", position: index + 1, name: label, item: canonicalUrl(slug),
    })),
  };
}

export function articleSchema(path, { headline, image, datePublished, dateModified }) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting", "@id": url + "#article", mainEntityOfPage: url,
        headline, inLanguage: "da", datePublished, dateModified,
        ...(image && { image: new URL(image, SITE_URL).href }),
        author: { "@type": "Person", "@id": personId, name: "Lene Ege", url: canonicalUrl("om-mig") },
      },
      breadcrumbSchema(path, headline),
    ],
  };
}


export function treatmentSchema(path, name) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": url + "#service", name, url,
        provider: { "@type": "Person", "@id": personId, name: "Lene Ege", url: canonicalUrl("om-mig") },
        availableChannel: {
          "@type": "ServiceChannel", serviceUrl: canonicalUrl("book"),
          serviceLocation: { "@type": "Place", "@id": vanloeseId, name: "Vanløse Kropsterapi" },
        },
      },
      breadcrumbSchema(path, name),
    ],
  };
}
