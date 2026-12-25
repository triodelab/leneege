import { withPayload } from '@payloadcms/next/withPayload';
import { payloadEnabled } from './cms/runtime.js';

const legacyLocale = ':locale(en|es|fr|de|ar|zh|ja|pt|ru|it)';

const nextConfig = {
  devIndicators: false,
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        // Baseline security headers for every response. HSTS belongs at the host or CDN once HTTPS and the
        // http/www redirects are verified; a Content-Security-Policy should start in report-only mode.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
      {
        // The public Vercel hostname is a review copy; the custom domain remains canonical.
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:area(admin|editor-preview)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Generated stylesheet filenames include a hash of their contents.
        source: "/generated-css/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // These versioned font URLs identify immutable font files.
        source: "/media/fonts.gstatic.com/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Upload filenames are not necessarily versioned, so allow updates within a day.
        source: "/media/leneege.com/wp-content/uploads/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=86400, stale-while-revalidate=3600" }],
      },
    ];
  },
  async rewrites() {
    return [
      // Preserve old WordPress upload URLs only when the corresponding local asset exists.
      // Missing files still return 404; see the legacy media inventory before launch.
      {
        source: "/wp-content/uploads/:path*",
        destination: "/media/leneege.com/wp-content/uploads/:path*",
      },
    ];
  },
  async redirects() {
    return [
      ...(process.env.NODE_ENV === 'production' && !payloadEnabled() ? [
        { source: '/admin/:path*', destination: '/', permanent: false },
        { source: '/editor-preview/:path*', destination: '/', permanent: false },
      ] : []),
      ...["leneege.dk", "www.leneege.dk"].map((host) => ({
        source: "/:path*",
        has: [{ type: "host", value: host.replaceAll(".", "\\.") }],
        destination: "https://leneege.com/:path*",
        permanent: true,
      })),
      {
        source: "/wp-sitemap.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/wp-sitemap-:kind(posts-post|posts-page|taxonomies-category|users)-1.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      ...[
        ["/book-en-tid/", "/book/"],
        ["/ydelser/traumaterapi/", "/ydelser/traumeterapi/"],
        ["/ydelser/sportbehandling/", "/ydelser/"],
        ["/services/", "/ydelser/"],
        ["/contact/", "/kontakt/"],
      ].flatMap(([source, destination]) => [
        { source, destination, permanent: true },
        { source: `/${legacyLocale}${source}`, destination, permanent: true },
      ]),
      {
        source: `/${legacyLocale}/:path*/`,
        destination: "/:path*/",
        permanent: true,
      },
    ];
  },
};

export default withPayload(nextConfig);
