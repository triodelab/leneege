# Performance audit — local production build

Measured on 8 November 2026 against `next start` on localhost, before consent to third-party analytics. These are local development-machine measurements, not a throttled mobile Lighthouse run or real-user Core Web Vitals. Network, caching, hosting, device and consent choices change results. The public production deployment must be audited separately.

## Findings

| Resource | Homepage | Contact | Kropsterapi |
| --- | ---: | ---: | ---: |
| HTML, uncompressed | 100,627 B | 55,785 B | 93,705 B |
| Stylesheets | 3 | 3 | 3 |
| Stylesheets, total | 972,974 B | 972,974 B | 972,974 B |
| Stylesheets, gzip estimate | 139,016 B | 139,016 B | 139,016 B |
| Referenced JavaScript files | 8 | 8 | 8 |
| Referenced JavaScript, total | 586,623 B | 586,623 B | 586,623 B |
| Referenced JavaScript, gzip estimate | 179,650 B | 179,650 B | 179,650 B |

These are sums of the files referenced in each HTML response; they are not a browser waterfall and do not include images, fonts, conditional requests, network overhead, or cache effects. Gzip sizes were calculated locally with Node `gzipSync` and may differ from the host's Brotli/gzip transfer sizes. Homepage HTML transferred as gzip was 15,584 B in a localhost HTTP check. The original hero image file is 781,263 B on disk; actual browser choice and transfer vary with CSS, viewport and cache.

## Recommended follow-up

1. Record mobile and desktop Lighthouse results and real-user LCP, INP, and CLS after deployment, including the most important landing pages.
2. Audit global imported WordPress CSS: the same approximately 973 kB uncompressed stylesheet bundle is referenced across the sampled routes. Reduce or split it only with visual regression checks across pages and breakpoints.
3. Audit image delivery and responsive sizes, starting with the hero, without changing image content, crop, or visible quality. Confirm actual LCP resource before optimizing it.
4. Review JS and font waterfall and caching on the chosen host. Recheck the effect of consented GA4/Clarity separately from the no-consent baseline.

The site remains statically generated for content routes. No image, text, or design changes were made as part of this audit.

## First CSS optimization

The original WordPress block library is retained as a source file and regenerated with rules for unused block classes removed. After the change, the same local production-build measurement reports **887,137 B** of referenced CSS per sampled route, or approximately **128,663 B gzipped**. Compared with the baseline, that is **85,837 B less uncompressed** and about **10,353 B less gzipped** per uncached page load. These are asset-size comparisons, not measured real-user performance gains. Homepage and contact-page first viewports were compared at 1440 × 900 and 390 × 844, and the mobile menu and Planway link were checked.

## JavaScript and loading follow-up

A local production browser check on 8 November 2026, with the cache disabled and before consent, recorded seven initial homepage script requests. Their transfer sizes, including response headers, totaled **142,872 B before** and **142,290 B after** this change: a reduction of **582 B**, or about 0.4%. This is one local browser measurement, not a real-user timing or Core Web Vitals result. The earlier table sums HTML-referenced files and includes a legacy-browser polyfill that this modern browser did not request; those totals should not be compared directly with this waterfall.

The blog comment enhancement is now imported only on post and archive pages, and the header updates its sticky state only when the scroll position crosses its existing threshold. Comment functionality was verified against an isolated test database, including a published comment, an archive count, and a new comment held for moderation. The menu, cookie settings and Planway destinations were also checked. No Google Analytics or Clarity request was observed before consent in the local browser check; a consented production waterfall remains to be measured after deployment.

## Mobile hero and CSS follow-up

Local production Lighthouse 13.6.0 checks on 10 November 2026 used simulated mobile throttling, cold network cache and a stored declined analytics choice. The homepage results are medians of three runs before and three after the change; the contact and treatment-page values are single runs and can vary.

| Page | Performance before → after | Simulated LCP before → after |
| --- | ---: | ---: |
| Homepage | 75 → 84 | 7.8 → 4.5 s |
| Contact | 78 → 80 | 5.7 → 5.4 s |
| Kropsterapi | 74 → 80 | 9.6 → 5.4 s |

For the homepage, Lighthouse recorded the hero transfer falling from 781,596 to 145,687 bytes and stylesheet transfers from 129,892 to 122,274 bytes, including response headers. The original full-resolution JPEGs remain as fallbacks; optimized WebP versions use the same dimensions and framing. The homepage stylesheet excludes Elementor rules scoped exclusively to other pages; interior pages retain the full stylesheet. New content-hashed stylesheet URLs allow browser caching. The homepage hero remains preloaded, and the contact and kropsterapi hero resources are now preloaded as well.

These results are local lab estimates rather than real-user Core Web Vitals. Compare mobile and desktop performance on the public production host after deployment and repeat consented analytics checks. The homepage layout was checked against the previous desktop and mobile renders, and the mobile menu and Planway destination were verified.
