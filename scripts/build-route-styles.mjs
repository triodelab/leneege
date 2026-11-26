import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import postcss from "postcss";
import { buildCorpus, pruneRoot } from "./css-prune.mjs";

// The homepage and the interior pages load different stylesheets: the imported interior stylesheet with app/site.css
// appended. Each is reduced to the rules that can match the markup of the pages that load it (see css-prune.mjs).
// On the homepage, rules whose every selector begins with an Elementor page class that is absent from the homepage
// and shared components are omitted first.
const sources = ["app/Homepage.jsx", "app/SiteHeader.jsx", "app/SiteFooter.jsx", "app/CookieConsent.jsx", "app/[[...slug]]/layout.jsx"];
const markup = (await Promise.all(sources.map((path) => readFile(path, "utf8")))).join("\n");
const homeIds = new Set(["5", "71", ...Array.from(markup.matchAll(/elementor-(\d+)(?![\w-])/g), (match) => match[1])]);
const interior = await readFile("app/interior-reference.css", "utf8");
const site = await readFile("app/site.css", "utf8");
const reference = await readFile("app/reference.css", "utf8");
const home = postcss.parse(interior, { from: "app/interior-reference.css" });
let removed = 0;
home.walkRules((rule) => {
  if (rule.selectors.every((selector) => {
    const id = selector.match(/^\s*\.elementor-(\d+)(?=[\s.#[:>+~]|$)/)?.[1];
    return id && !homeIds.has(id);
  })) {
    rule.remove();
    removed++;
  }
});

// Markup that renders on the homepage: the homepage component, the shared header, footer and cookie banner, and the
// page skeleton. Interior pages render everything else (the HTML snapshots, comments, blog extras).
const homeMarkup = [...sources, "app/[[...slug]]/page.jsx"];
const usageCss = `${reference}\n${site}`;
const homeStats = pruneRoot(home, await buildCorpus(".", { include: homeMarkup, routeBodyClasses: false }), { usageCss });
const interiorRoot = postcss.parse(interior, { from: "app/interior-reference.css" });
const interiorStats = pruneRoot(interiorRoot, await buildCorpus(".", { exclude: ["app/Homepage.jsx"] }), { usageCss });

await mkdir("public/generated-css", { recursive: true });
const variants = { home: `${home.toString()}\n${site}`, interior: `${interiorRoot.toString()}\n${site}` };
const paths = {};
for (const [name, css] of Object.entries(variants)) {
  const hash = createHash("sha256").update(css).digest("hex").slice(0, 12);
  const filename = `${name}.${hash}.css`;
  await writeFile(`public/generated-css/${filename}`, css);
  paths[name] = `/generated-css/${filename}`;
}
await writeFile("app/route-styles.json", JSON.stringify(paths, null, 2) + "\n");
console.log(`Homepage CSS: ${removed} unrelated Elementor rules omitted, ${homeStats.rulesRemoved} of ${homeStats.rules} remaining rules unused; ${Buffer.byteLength(interior)} → ${Buffer.byteLength(home.toString())} bytes.`);
console.log(`Interior CSS: ${interiorStats.rulesRemoved} of ${interiorStats.rules} rules unused; ${Buffer.byteLength(interior)} → ${Buffer.byteLength(interiorRoot.toString())} bytes.`);
