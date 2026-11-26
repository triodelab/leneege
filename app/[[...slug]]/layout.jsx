import "../reference.css";
import routes from "../content/routes.json";
import routeStyles from "../route-styles.json";
import Analytics from "../Analytics";
import { SITE_URL, HOME_DESCRIPTION, isIndexableEnvironment } from "../seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: isIndexableEnvironment(), follow: isIndexableEnvironment() },
  title: "Kropsterapi i Vanløse | Lene Ege",
  description: HOME_DESCRIPTION,
  // Google shows favicons only for square icons in multiples of 48 px, so the 192x192 file replaces the old 32x32 one.
  icons: {
    icon: [{ url: "/media/leneege.com/wp-content/uploads/2022/10/cropped-terapuet-Lene-Ege-192x192.jpg", sizes: "192x192", type: "image/jpeg" }],
    apple: [{ url: "/media/leneege.com/wp-content/uploads/2022/10/cropped-terapuet-Lene-Ege-180x180.jpg", sizes: "180x180", type: "image/jpeg" }],
  },
};

export default async function RootLayout({ children, params }) {
  const { slug = [] } = await params;
  const page = routes[slug.join("/")];
  return (
    <html lang="da">
      <head>
        <link rel="stylesheet" href={page ? routeStyles.interior : routeStyles.home} />
      </head>
      <body className={page?.bodyClass ?? "home wp-singular page-template page-template-elementor_header_footer page page-id-71 wp-theme-betheme wp-child-theme-leneege-betheme-navigation-v101 translera-lang-da template-slider color-custom content-brightness-light input-brightness-light style-default button-round layout-full-width if-zoom no-content-padding no-shadows is-elementor header-split sticky-header sticky-tb-color ab-hide menu-link-color menuo-no-borders subheader-both-center mobile-tb-center mobile-side-slide mobile-mini-mr-lc tablet-sticky mobile-sticky mobile-header-mini tr-menu be-page-71 be-2661 elementor-default elementor-template-full-width elementor-kit-5 elementor-page elementor-page-71"}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
