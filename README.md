# Lene Ege — Next.js site

This project recreates the public Danish site at [leneege.com](https://leneege.com/). It includes the homepage, treatment pages, contact and pricing pages, blog posts, and author and category archives.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production build, run `npm run build` and `npm start`.

The homepage, header, and footer are JSX components in `app/`. The remaining pages use local HTML in `app/content/` and are prerendered from the route manifest. Images and fonts are served from `public/media/`. The imported styles preserve the original layouts, and `app/site.css` contains local adjustments.

The first consultation's duration and price are shared by the homepage, prices page, treatment pages, and prices-page search description in `app/content/consultation.json`. Update those values together there and rebuild when they change. The `{{FIRST_VISIT_MINUTES}}` and `{{FIRST_VISIT_PRICE}}` placeholders in the local HTML snapshots and route description are replaced during rendering.

Booking links and the legacy booking URL lead to `/book/`, where Planway is embedded. Cookie choices are saved in the browser.

## Contact and comments

Use Node.js 22.13 or later. New contact messages are sent directly through Resend and are not saved in the application's submissions database. Comments require a persistent database: on Vercel set the server-only `DATABASE_URL` to a managed PostgreSQL database. Locally, without `DATABASE_URL`, comments use `.data/submissions.sqlite`. Vercel refuses to use SQLite because its filesystem is not durable. Provision the database separately and run its schema migration before accepting comments; use separate preview and production databases.

Set `LENEEGE_ORIGIN` to the public origin, for example `https://leneege.com`, if a reverse proxy rewrites the request URL. Commands must use the same `DATABASE_URL` as the environment being administered. Never expose it to the browser or commit it.

Run these commands on the server or another machine with access to the database. The output includes private submission details.

```sh
npm run submissions -- migrate  # PostgreSQL only; run before enabling comments
npm run submissions -- status
npm run submissions -- comments
npm run submissions -- approve 12
npm run submissions -- hide 12
npm run submissions -- delete 12 # permanently delete a reviewed comment
```

New comments appear publicly only after approval. The public page shows the author, comment, date, and a valid website if supplied. The email address stays private.

For email delivery, add these **server-only** variables to `.env.local` or the hosting environment:

```dotenv
RESEND_API_KEY=re_your_key
LENEEGE_MAIL_FROM="Lene Ege <website@your-verified-domain.example>"
LENEEGE_MAIL_TO=lene@vanloesekropsterapi.dk
```

Replace the sender with an address on a domain verified in Resend and confirm the recipient address. Do not prefix the API key with `NEXT_PUBLIC_`, commit it, or expose it to the browser. Preserve the existing Resend DNS records. Restart the server after changing local environment variables. Without working Resend settings the form reports an error and does not retain or queue the message. Resend acceptance is not confirmation of delivery to the recipient's inbox; test with an agreed non-sensitive message before launch.

## Search indexing

Production pages use `https://leneege.com/` for canonical URLs and publish `/sitemap.xml`. The sitemap includes booking and published blog posts and revalidates after five minutes. The old author and category archives remain accessible with `noindex, follow`. The former WordPress sitemap URLs redirect to the new sitemap. Obsolete language-prefixed URLs redirect permanently to the Danish pages.

Development builds and Vercel preview builds include a `noindex, nofollow` robots directive. For other preview hosts, set `SITE_INDEXING=disabled` when building the application. Production hosting must redirect HTTP and the www hostname to `https://leneege.com`. After deployment, check the redirects and submit the new sitemap in Search Console.

The privacy policy is a **review draft**: the legal controller, CVR, lawful bases, retention periods, supplier agreements and actual hosting settings remain to be confirmed with Lene and appropriate privacy/legal support. It stays accessible from the site but is intentionally `noindex` and excluded from the sitemap via `app/indexing.js`. After the policy is completed and approved, remove it from that set. `noindex` is not access control and does not make an incomplete policy suitable for launch.

## Domains, consent, and analytics

`leneege.com` is the canonical domain. The application permanently redirects `leneege.dk` and `www.leneege.dk` to the same path on `https://leneege.com`, retaining query parameters. DNS, TLS, and the host's domain settings must also be configured to send those hostnames to this application; a hosting-level redirect may handle them before Next.js. The live .dk domain already redirects to .com. Test all hostnames after deployment.

Configure these build-time environment variables on the host, then rebuild and deploy:

```dotenv
# Cookiebot Domain Group ID (CBID), from the Cookiebot account.
NEXT_PUBLIC_COOKIEBOT_ID=
# Google Analytics 4 web stream measurement ID, e.g. G-XXXXXXXXXX.
NEXT_PUBLIC_GA_MEASUREMENT_ID=
# Optional; defaults to the requested Clarity project.
NEXT_PUBLIC_CLARITY_PROJECT_ID=zaimznemva
```

The existing site exposes a Google Tag Manager container, but this is not a GA4 measurement ID and it is not imported into the new app. Verify the correct GA4 web stream before setting its ID. No GA data is sent without it. Neither script runs in development unless `NEXT_PUBLIC_ANALYTICS_IN_DEV=true` is set before starting the development server.

Without a Cookiebot ID, the existing site banner is used as a temporary fallback. It requests a fresh consent choice because the providers have changed; visitors can reopen settings from the footer. With a CBID configured, Cookiebot replaces the fallback and its statistics consent controls the two integrations. Configure the Cookiebot account for `leneege.com`, verify the live banner, categories, and domain scan, and test acceptance and withdrawal after deployment. If Cookiebot cannot load or is misconfigured, analytics stays off and the fallback banner is not shown; correct the account or remove the CBID until it is ready. The fallback stores choices locally and is not Cookiebot's consent log.

Both analytics tags are withheld until statistics consent is granted and are disabled when it is withdrawn. Advertising consent remains denied. For privacy, both are currently restricted to `/`, `/om-mig/`, `/priser/`, and `/ydelser/`; the contact, blog, and individual treatment pages are excluded. GA receives a page location without query parameters and only the referring origin, and Google advertising features are disabled in the tag configuration. These restrictions limit attribution and page-level reporting, and consent-based analytics will not count every visitor. They do not by themselves eliminate all health-related inferences: for example, links clicked on the homepage may still reveal interests in Clarity recordings. Review Clarity's masking and settings, Cookiebot's configuration, GA enhanced measurement and the site's privacy notice before production use. No booking conversions or completed Planway appointments are measured by this setup.

## Production form safeguards

Provision a private managed PostgreSQL database and restrict access before using comments on Vercel. No production database or automated backup is configured yet. Review comment retention, the provider's own backup behavior, location, access controls and privacy terms with Lene; Git contains code, not the comment database. The legacy local SQLite database may contain older submissions; changing the contact route does not delete historical records.

Contact submissions are delivered directly to Resend with no application-side queue. If a request times out, Resend may have accepted it even though the form displays an error. Check the inbox and Resend logs before repeating a test; retries can produce duplicates. Email may remain in Resend and the recipient's mailbox according to their settings. Configure rate limiting at a trusted reverse proxy or host for both `/api/contact` and `/api/comments`; the honeypots are not a distributed rate limit. Review logs and provider settings to avoid retaining sensitive form contents.

## Migration and testing checks

The migration check uses the saved WordPress sitemap paths in `migration/wordpress-page-paths.json`, so it still works after the WordPress site is replaced. It checks routes, production or nonindex robots directives, canonicals, sitemap membership, important redirects, one legacy image and a missing-page 404:

```sh
npm run check:migration -- http://localhost:3000 --mode=nonindex  # development or nonindex preview
npm run check:migration -- http://localhost:3151 --mode=production # isolated production build
npm run check:migration -- https://leneege.com --mode=production --launch # launch gate
```

The launch gate fails while any route remains in `REVIEW_NOINDEX_PATHS`; finalize and approve the privacy policy before clearing it. Inspect `migration/legacy-media-inventory.json` for WordPress-listed uploads and variants. The `/wp-content/uploads/` rewrite serves the matching file under `public/media/leneege.com/wp-content/uploads/` when present; absent files still return 404. `node scripts/inventory-legacy-media.mjs` refreshes the inventory while the old WordPress API is still available. The inventory is not a Search Console export and does not prove each listed URL currently works; compare with indexed URLs and inbound links before migration. Run `npm test` for SEO, delivery, storage and backup checks. After deployment, test a non-sensitive sample submission and email, all public hostnames, consent, and field Core Web Vitals on the production hostname.

## WordPress block CSS

The original imported WordPress block-library stylesheet is preserved in `styles/wordpress-block-library.source.css`. `npm run css:blocks` scans the local application content and conservatively removes rules whose selectors all begin with a block class absent from the project. Generic and mixed selectors remain. The optimized block section is generated inside `app/interior-reference.css` automatically before `npm run dev` and `npm run build`; do not edit that section directly. If content gains a block class while the development server is already running, run `npm run css:blocks` again. Recheck desktop, mobile and interactive states after adding blocks or modifying the generator; dynamically constructed block class names must also be retained explicitly in the source scan.

`npm run css:routes` generates versioned stylesheets in `public/generated-css/` and a manifest in `app/route-styles.json`. The homepage variant first omits rules scoped exclusively to unrelated Elementor page IDs. Both variants are then pruned with `scripts/css-prune.mjs` (the same rule as for `app/reference.css`, described below) against the markup of the pages that load them: the homepage variant against `app/Homepage.jsx`, the header, footer, cookie banner and the page skeleton, the interior variant against everything else (the HTML snapshots and the other components). Both variants append `app/site.css` after the imported interior styles to preserve the cascade. These files are regenerated before development and production builds. After editing `app/interior-reference.css`, `app/site.css`, the homepage or shared components during a running development session, rerun `npm run css:blocks && npm run css:routes` to refresh them. Keep generated files in deployment artifacts and avoid deleting older hashed versions while pages from earlier builds may still be cached.

The global stylesheet `app/reference.css` is generated by `npm run css:reference` from `styles/reference.source.css`, the original imported WordPress theme, Elementor and icon-font CSS (813 KB, never edited). A rule is kept when every class, id and tag named in at least one of its selectors occurs in the application's markup: the HTML snapshots in `app/content/`, the class names and ids in the JSX components, and the body classes in `app/content/routes.json`. Combinators, pseudo-classes (`:hover`, `::before` ...), the arguments of `:not()`/`:is()` and attribute selectors are ignored, so the pruning can keep a rule that never matches but cannot drop one that does. `@font-face` and `@keyframes` rules stay while a kept rule or the route stylesheets still use them. This runs automatically before `npm run dev` and `npm run build`; do not edit `app/reference.css`. If content or a component gains a WordPress class while the development server is already running, run `npm run css:reference` again (a rebuild always does). Recheck desktop, mobile and interactive states after changing the generator, and make sure class names that are assembled at runtime appear as literals in the markup scan (`buildCorpus` in `scripts/css-prune.mjs`).

Hero backgrounds and the large background photos of the service and about pages use optimized WebP derivatives with their original JPEGs as fallbacks (`image-set()` in `app/interior-reference.css`). A derivative keeps the JPEG's dimensions and colour profile and is encoded at quality 80, for example with Pillow (`quality=80`, `method=6`, `icc_profile` copied from the JPEG). The hero of each page that has one is preloaded through the `heroImages` map in `app/[[...slug]]/page.jsx`. If an original image is replaced, regenerate its `-optimized.webp` file as well and verify the result at mobile and desktop sizes.
# Payload CMS

Via `/admin/` kan redaktører endre innholdet på forsiden: toppbildet, introduksjonen, Manuvision, «Min tilgang», tjenestekortene, logoene og spørsmål og svar. Overskrifter og tekst kan formateres, bilder byttes ut og ekstra bildekort legges inn etter seksjonene. Introduksjonen, portrettet og seksjonen «Uddannelse og erfaring» på «Om mig» har egne redigeringsfelt. Prissidens korttekster, bookinglenker og kortplassering er redigerbare. Telefonnummer, adresse og e-post øverst på kontaktsiden og første konsultasjons pris og varighet har egne felt. Menyen har egne felt, mens footeren fortsatt vedlikeholdes i prosjektfilene. Eksisterende tekst og bilder brukes som reserve når de nye feltene er tomme eller databasen ikke er tilgjengelig. Resten av «Om mig», de øvrige sidene, SEO-felt og blogginnlegg er foreløpig ikke koblet til Payload.

Oversikten i administrasjonen viser hvilke områder som kan redigeres. Velg «Rediger side» for skjemaet eller «Rediger visuelt» for å se endringer i en forhåndsvisning mens du skriver; klikk på innholdet i forhåndsvisningen for å finne feltet. Lagreknappen oppdaterer nettstedet direkte; det er ikke satt opp en separat publiseringsflyt. Innloggede redaktører kan legge til, lese og løse private designnotater på introduksjonen i forhåndsvisningen. Alle innloggede redaktører kan se disse notatene. Øvrige sider kan åpnes for visning fra oversikten, men må fortsatt endres i prosjektfilene.

Bildene i biblioteket lagres lokalt under `.data/cms-media` ved lokal utvikling. På Vercel krever opplasting en tilkoblet offentlig Vercel Blob-lagring med miljøvariabelen `BLOB_READ_WRITE_TOKEN`; uten denne er opplasting slått av i produksjon. Lagrede bildekort støtter bildetekst, størrelse, justering og sortering. Farge, skriftfamilie og skriftstørrelse i tekstfelt bruker forhåndsdefinerte valg som deles mellom editoren og den offentlige visningen i `cms/text-styles.js`.

Oppsettet krever Node `^22.23.5`, `^24.22.3` eller `>=26.13.1`. Legg `PAYLOAD_CONTENT_ENABLED=true`, en tilfeldig, hemmelig `PAYLOAD_SECRET` og `PAYLOAD_DATABASE_URL=file:.data/payload.sqlite` i `.env.local`, og start utviklingsserveren. Gå til `/admin/` og opprett den første redaktøren selv. Hold serveren på localhost mens ingen bruker er opprettet. Start lokalt med `pnpm dev --hostname 127.0.0.1 --port 3000`.

Automatisk skjemaoppdatering er slått av ved vanlig oppstart. Ved oppsett av en ny, tom lokal database kan skjemaet opprettes ved å starte serveren én gang med `PAYLOAD_SCHEMA_PUSH=true` og åpne `/admin/`; stopp deretter serveren og start den uten variabelen. Eksisterende databaser må sikkerhetskopieres og endringer testes på en kopi før et skjema oppdateres. Endret Payload-konfigurasjon krever en separat, kontrollert databaseoppdatering. Det er ikke satt opp e-post for nullstilling av passord.

På Vercel bruker Payload en egen Neon Postgres-database via `LENEEGE_CMS_DATABASE_URL`, i tillegg til en serverhemmelighet `PAYLOAD_SECRET` og `PAYLOAD_CONTENT_ENABLED=true`. Miljøvariablene er satt for produksjon, ikke preview. Payload åpnes ikke i produksjon dersom noen av disse mangler. Førstegangsregistrering via nett er blokkert i produksjon; en administrator opprettes i stedet med `payload run cms/bootstrap-editor.js` mot en migrert database og en passordfil som bare eieren kan lese. Verken passordfilen, `.env.local` eller databasen skal legges i Git. Passordgjenoppretting via e-post er ikke konfigurert.

Skjemaendringer ligger i `cms/migrations/` og kjøres kontrollert med Payloads migreringskommando mot en direkte databaseforbindelse etter testing. Ikke bruk en produksjonsdatabase til lokale redigeringstester. Den separate SQLite-databasen brukes fortsatt lokalt. Oppsettet har ikke automatiserte sikkerhetskopier konfigurert; etabler og test en rutine for dette før viktig innhold legges inn. Kommentarfeltet bruker sin egen `DATABASE_URL` og er ikke koblet til CMS-databasen.

De seks behandlingssidene har redigeringsfelt for toppseksjon, hovedavsnitt, booking og praktisk informasjon. Ydelser, kontakt, personvern, CV og klinikksiden har egne innholdsfelt. De eksisterende blogginnleggene har egne redigeringsfelt; nye innlegg opprettes i samlingen «Blogindlæg» og kan lagres som utkast før publisering. Når et felt ikke er endret, brukes det eksisterende innholdet. Prisredigeringen har valg for kortenes plassering og egne tekstfelt.
