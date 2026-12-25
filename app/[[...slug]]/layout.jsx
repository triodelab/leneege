import "../reference.css";
import routes from "../content/routes.json";
import { HOME_BODY_CLASS } from "../home-body-class";
import routeStyles from "../route-styles.json";
import Analytics from "../Analytics";
import { SITE_URL, HOME_DESCRIPTION, isIndexableEnvironment } from "../seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: isIndexableEnvironment(), follow: isIndexableEnvironment(), "max-image-preview": "large" },
  title: "Kropsterapi i Vanløse, København | Lene Ege",
  description: HOME_DESCRIPTION,
  // Google shows favicons only for square icons in multiples of 48 px, so the 192x192 file replaces the old 32x32 one.
  icons: {
    icon: [{ url: "/media/leneege.com/wp-content/uploads/2022/10/cropped-terapuet-Lene-Ege-192x192.jpg", sizes: "192x192", type: "image/jpeg" }],
    apple: [{ url: "/media/leneege.com/wp-content/uploads/2022/10/cropped-terapuet-Lene-Ege-180x180.jpg", sizes: "180x180", type: "image/jpeg" }],
  },
};

export default async function RootLayout({ children, params }) {
  const { slug = [] } = await params;
  const page = routes[slug.join("/")] ?? (slug[0] === 'blog' && slug.length === 2 ? routes.blog : undefined);
  return (
    <html lang="da">
      <head>
        <link rel="stylesheet" href={page ? routeStyles.interior : routeStyles.home} />
      </head>
      <body className={page?.bodyClass ?? HOME_BODY_CLASS}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
