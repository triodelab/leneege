import { mkdir, stat, writeFile } from "node:fs/promises";
import { resolve, sep } from "node:path";

const api = new URL("https://leneege.com/wp-json/wp/v2/media");
api.searchParams.set("per_page", "100");
api.searchParams.set("_fields", "source_url,media_details,mime_type");
const uploadRoot = resolve("public/media/leneege.com/wp-content/uploads");
const paths = new Set();
let recordCount = 0;
let pages = 1;

for (let page = 1; page <= pages; page++) {
  api.searchParams.set("page", String(page));
  const response = await fetch(api, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`WordPress media API page ${page}: HTTP ${response.status}`);
  pages = Number(response.headers.get("x-wp-totalpages") || 1);
  if (!Number.isInteger(pages) || pages < 1 || pages > 10) throw new Error("Unexpected WordPress media page count");
  const items = await response.json();
  if (!Array.isArray(items)) throw new Error("Unexpected WordPress media response");
  for (const item of items) {
    if (!item.mime_type?.startsWith("image/")) continue;
    recordCount++;
    const candidates = [item.source_url, ...Object.values(item.media_details?.sizes || {}).map((size) => size.source_url)];
    for (const candidate of candidates) {
      if (!candidate) continue;
      const url = new URL(candidate);
      if (!["leneege.com", "www.leneege.com"].includes(url.hostname) || !url.pathname.startsWith("/wp-content/uploads/")) continue;
      paths.add(url.pathname);
    }
  }
}

const available = [];
const missing = [];
for (const oldPath of [...paths].sort()) {
  const relative = decodeURIComponent(oldPath.slice("/wp-content/uploads/".length));
  const filename = resolve(uploadRoot, relative);
  if (!filename.startsWith(uploadRoot + sep)) throw new Error(`Invalid media path: ${oldPath}`);
  let exists = false;
  try { exists = (await stat(filename)).isFile(); } catch (error) { if (error.code !== "ENOENT") throw error; }
  (exists ? available : missing).push(oldPath);
}

const inventory = {
  source: "https://leneege.com/wp-json/wp/v2/media",
  retrievedAt: new Date().toISOString(),
  note: "WordPress-listed image URLs and variants, not a Search Console export or proof that each old URL currently responds. Missing means absent from the local uploads directory.",
  imageRecords: recordCount,
  listedUrls: paths.size,
  availableLocally: available.length,
  missingLocally: missing.length,
  available,
  missing,
};
await mkdir("migration", { recursive: true });
await writeFile("migration/legacy-media-inventory.json", JSON.stringify(inventory, null, 2) + "\n");
console.log(`Inventoried ${paths.size} WordPress-listed image URLs: ${available.length} available locally, ${missing.length} absent locally.`);
