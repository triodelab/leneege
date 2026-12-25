// Validate a running build against the saved WordPress URL inventory.
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { NOINDEX_PATHS, REVIEW_NOINDEX_PATHS } from "../app/indexing.js";

const args = process.argv.slice(2);
const origin = new URL(args.find((arg) => !arg.startsWith("--")) || "http://localhost:3000");
const mode = args.find((arg) => arg.startsWith("--mode="))?.slice(7) || "production";
const launch = args.includes("--launch");
if (!["production", "nonindex"].includes(mode)) throw new Error("Use --mode=production or --mode=nonindex");
if (launch && mode !== "production") throw new Error("--launch requires --mode=production");
const publicOrigin = "https://leneege.com";
const routes = JSON.parse(await readFile(new URL("../app/content/routes.json", import.meta.url), "utf8"));
const legacy = JSON.parse(await readFile(new URL("../migration/wordpress-page-paths.json", import.meta.url), "utf8"));
const media = JSON.parse(await readFile(new URL("../migration/legacy-media-inventory.json", import.meta.url), "utf8"));
const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map((match) => match[1].replaceAll("&amp;", "&"));
const request = (path) => fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(15000) });
const routePaths = ["/", "/book/", ...Object.keys(routes).map((path) => `/${path}/`)];
let failures = 0;
const fail = (message) => { console.error(`FAIL ${message}`); failures++; };

async function checkPage(path) {
  const response = await request(path);
  if (response.status !== 200) { fail(`${path}: HTTP ${response.status}`); return; }
  const html = await response.text();
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
  if (canonical !== publicOrigin + path) fail(`canonical ${path}: ${canonical || "missing"}`);
  const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1] || "";
  const headerRobots = response.headers.get("x-robots-tag") || "";
  const draft = NOINDEX_PATHS.has(path.replace(/^\/+|\/+$/g, ""));
  const shouldNoindex = mode === "nonindex" || draft;
  if (shouldNoindex && !/\bnoindex\b/i.test(robots)) fail(`robots ${path}: expected noindex, got ${robots || "missing"}`);
  if (!shouldNoindex && (!/\bindex\b/i.test(robots) || /\bnoindex\b/i.test(`${robots} ${headerRobots}`))) {
    fail(`robots ${path}: expected indexable response, got ${robots || "missing"} ${headerRobots}`.trim());
  }
}

for (const path of routePaths) await checkPage(path);

const robotsResponse = await request("/robots.txt");
const robotsText = await robotsResponse.text();
if (robotsResponse.status !== 200) fail(`robots.txt: HTTP ${robotsResponse.status}`);
if (mode === "production" && !new RegExp(`^sitemap:\\s*${publicOrigin.replaceAll(".", "\\.")}/sitemap\\.xml\\s*$`, "im").test(robotsText)) fail("robots.txt: production sitemap declaration missing");
if (mode === "production" && /^\s*disallow:\s*\/\s*$/im.test(robotsText)) fail("robots.txt: blocks the whole site");
if (mode === "nonindex" && /^\s*sitemap:/im.test(robotsText)) fail("robots.txt: nonindex build should not advertise a sitemap");
const sitemapResponse = await request("/sitemap.xml");
const sitemap = new Set(locs(await sitemapResponse.text()));
if (sitemapResponse.status !== 200) fail(`sitemap.xml: HTTP ${sitemapResponse.status}`);
const expected = mode === "production"
  ? new Set(routePaths.filter((path) => !NOINDEX_PATHS.has(path.replace(/^\/+|\/+$/g, ""))).map((path) => publicOrigin + path))
  : new Set();
for (const url of expected) if (!sitemap.has(url)) fail(`missing from sitemap: ${url}`);
for (const url of sitemap) {
  if (expected.has(url)) continue;
  const path = url.slice(publicOrigin.length);
  if (mode === "production" && url.startsWith(publicOrigin) && /^\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/.test(path)) {
    await checkPage(path);
  } else fail(`unexpected sitemap URL: ${url}`);
}

const redirects = new Map([
  ...["/wp-sitemap.xml", "/wp-sitemap-posts-post-1.xml", "/wp-sitemap-posts-page-1.xml", "/wp-sitemap-taxonomies-category-1.xml", "/wp-sitemap-users-1.xml"].map((path) => [path, "/sitemap.xml"]),
  ["/book-en-tid/", "/book/"],
  ["/ydelser/traumaterapi/", "/ydelser/traumeterapi/"],
  ["/es/ydelser/traumaterapi/", "/ydelser/traumeterapi/"],
  ["/es/services/", "/ydelser/"],
  ["/ar/contact/", "/kontakt/"],
  ["/ydelser/sportbehandling/", "/ydelser/"],
]);
for (const [path, destination] of redirects) {
  const response = await request(path);
  if (response.status < 300 || response.status >= 400 || response.headers.get("location") !== destination) {
    fail(`redirect ${path}: HTTP ${response.status} -> ${response.headers.get("location") || "missing"}`);
  }
}
for (const path of legacy.paths) {
  if (routePaths.includes(path) || redirects.has(path)) continue;
  fail(`unmapped WordPress sitemap path: ${path}`);
}

if (!media.available.length) fail("legacy media inventory has no available local image to test");
else {
  const path = media.available.find((item) => item.endsWith("/krop-terapi-1.jpg")) || media.available[0];
  const [oldResponse, newResponse] = await Promise.all([request(path), request(`/media/leneege.com${path}`)]);
  const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
  if (oldResponse.status !== 200 || newResponse.status !== 200 || !oldResponse.headers.get("content-type")?.startsWith("image/") ||
      digest(Buffer.from(await oldResponse.arrayBuffer())) !== digest(Buffer.from(await newResponse.arrayBuffer()))) {
    fail(`legacy image mapping: ${path}`);
  }
}
const missing = await request("/migration-check-missing-page/");
if (missing.status !== 404) fail(`unknown route: HTTP ${missing.status}`);
if (launch && REVIEW_NOINDEX_PATHS.size) fail(`launch review incomplete: ${[...REVIEW_NOINDEX_PATHS].join(", ")}`);
console.log(`Checked ${routePaths.length} routes, ${legacy.paths.length} saved WordPress paths, indexing, sitemap, redirects and a legacy image in ${mode} mode. Failures: ${failures}.`);
if (REVIEW_NOINDEX_PATHS.size) console.log(`Review drafts intentionally excluded from the sitemap: ${[...REVIEW_NOINDEX_PATHS].join(", ")}.`);
if (failures) process.exitCode = 1;
