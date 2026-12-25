import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { once } from "node:events";
import test from "node:test";
import { NOINDEX_PATHS } from "../app/indexing.js";

test("migration checks detect indexing and sitemap failures and block unfinished launch review", async () => {
  const routes = JSON.parse(await readFile(new URL("../app/content/routes.json", import.meta.url), "utf8"));
  const media = JSON.parse(await readFile(new URL("../migration/legacy-media-inventory.json", import.meta.url), "utf8"));
  const image = media.available.find((item) => item.endsWith("/krop-terapi-1.jpg")) || media.available[0];
  const paths = ["/", "/book/", ...Object.keys(routes).map((path) => `/${path}/`)];
  let mode = "production";
  let brokenMeta = false;
  let brokenSitemapDeclaration = false;
  const server = createServer((req, res) => {
    const path = new URL(req.url, "http://localhost").pathname;
    const redirects = new Map([
      ...["/wp-sitemap.xml", "/wp-sitemap-posts-post-1.xml", "/wp-sitemap-posts-page-1.xml", "/wp-sitemap-taxonomies-category-1.xml", "/wp-sitemap-users-1.xml"].map((item) => [item, "/sitemap.xml"]),
      ["/book-en-tid/", "/book/"],
      ["/ydelser/traumaterapi/", "/ydelser/traumeterapi/"],
      ["/es/ydelser/traumaterapi/", "/ydelser/traumeterapi/"],
      ["/es/services/", "/ydelser/"],
      ["/ar/contact/", "/kontakt/"],
      ["/ydelser/sportbehandling/", "/ydelser/"],
    ]);
    if (redirects.has(path)) { res.writeHead(308, { Location: redirects.get(path) }); res.end(); return; }
    if (path === "/robots.txt") { res.end(`User-Agent: *\nAllow: /\n${mode === "production" && !brokenSitemapDeclaration ? "Sitemap: https://leneege.com/sitemap.xml\n" : ""}`); return; }
    if (path === "/sitemap.xml") {
      const items = mode === "production" ? paths.filter((item) => !NOINDEX_PATHS.has(item.replace(/^\/+|\/+$/g, ""))) : [];
      res.end(`<urlset>${items.map((item) => `<url><loc>https://leneege.com${item}</loc></url>`).join("")}</urlset>`); return;
    }
    if (path === image || path === `/media/leneege.com${image}`) { res.writeHead(200, { "Content-Type": "image/jpeg" }); res.end("same image"); return; }
    if (paths.includes(path)) {
      const draft = NOINDEX_PATHS.has(path.replace(/^\/+|\/+$/g, ""));
      const robots = mode === "nonindex" || draft || (brokenMeta && path === "/") ? "noindex, follow" : "index, follow";
      res.end(`<meta name="robots" content="${robots}"><link rel="canonical" href="https://leneege.com${path}">`); return;
    }
    res.writeHead(404); res.end();
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const origin = `http://127.0.0.1:${server.address().port}`;
  const run = async (...args) => {
    const child = spawn(process.execPath, ["scripts/check-migration.mjs", origin, ...args]);
    let output = "";
    child.stdout.on("data", (chunk) => { output += chunk; });
    child.stderr.on("data", (chunk) => { output += chunk; });
    const [code] = await once(child, "close");
    return { code, output };
  };
  try {
    assert.equal((await run()).code, 0);
    brokenMeta = true;
    assert.match((await run()).output, /FAIL robots \//);
    brokenMeta = false;
    brokenSitemapDeclaration = true;
    assert.match((await run()).output, /production sitemap declaration missing/);
    brokenSitemapDeclaration = false;
    assert.match((await run("--launch")).output, /launch review incomplete/);
    mode = "nonindex";
    assert.equal((await run("--mode=nonindex")).code, 0);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
