export const SITE_URL = "https://leneege.com";

export const HOME_DESCRIPTION = "Kropsterapi, traumeterapi og SE-terapi i Vanløse hos psykomotorisk terapeut Lene Ege. Hjælp ved stress, smerter, traumer og PTSD. Book første konsultation.";

// Default social preview image (public/og-image.jpg, 1200x630). Social crawlers need an absolute URL.
export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: "Lene Ege, psykomotorisk terapeut og kropsterapeut i Vanløse",
};

export function isIndexableEnvironment() {
  if (process.env.SITE_INDEXING === "disabled") return false;
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return false;
  return process.env.NODE_ENV === "production";
}

export function canonicalUrl(path = "") {
  return path ? `${SITE_URL}/${path}/` : `${SITE_URL}/`;
}
