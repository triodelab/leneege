import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import postcss from "postcss";

const sourcePath = "styles/wordpress-block-library.source.css";
const targetPath = "app/interior-reference.css";
const startMarker = "/* wp-block-library-css */";
const endMarker = "/* elementor-post-1298-css */";

async function sourceFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? sourceFiles(path) : /\.(?:html|jsx?|json)$/.test(entry.name) ? [path] : [];
  }))).flat();
}

const files = await sourceFiles("app");
const content = (await Promise.all(files.map((path) => readFile(path, "utf8")))).join("\n");
const usedBlocks = new Set(content.match(/wp-block-[a-zA-Z0-9_-]+/g) || []);
const original = await readFile(sourcePath, "utf8");
const parsed = postcss.parse(original, { from: sourcePath });
let removed = 0;
parsed.walkRules((rule) => {
  // Only remove a rule when every selector starts with an unused, explicit
  // block class. Generic selectors and mixed selector lists remain untouched.
  if (rule.selectors.every((selector) => {
    const block = selector.trim().match(/^\.(wp-block-[a-zA-Z0-9_-]+)/)?.[1];
    return block && !usedBlocks.has(block);
  })) {
    rule.remove();
    removed++;
  }
});
const target = await readFile(targetPath, "utf8");
const start = target.indexOf(startMarker);
const end = target.indexOf(endMarker);
if (start < 0 || end <= start) throw new Error("WordPress block CSS boundaries are missing.");
const updated = target.slice(0, start) + parsed.toString() + target.slice(end);
if (updated !== target) await writeFile(targetPath, updated);
console.log(`WordPress block CSS: ${removed} unused rules removed; ${Buffer.byteLength(original)} → ${Buffer.byteLength(parsed.toString())} bytes.`);
