import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared helpers for pruning imported WordPress/Elementor/BeTheme CSS down to the rules this app can actually match.
//
// A rule is kept when every class, id and tag named in at least one of its selectors occurs somewhere in the
// markup that loads the stylesheet (HTML snapshots, JSX class names and the route manifest's body classes). This is
// deliberately conservative: it ignores combinators, pseudo-classes (:hover, :focus, ::before ...), arguments of
// :not()/:is()/:where() and attribute selectors, so it can keep a rule that never matches but should never drop one
// that does. Used by scripts/prune-reference-css.mjs (the global stylesheet) and scripts/build-route-styles.mjs
// (the homepage and interior stylesheets, each pruned against the markup of the pages that load it).

const FUNCTIONAL_PSEUDO = /:(?:not|is|where|matches|has|nth-child|nth-last-child|nth-of-type|nth-last-of-type|lang|dir|host|host-context|-webkit-any|-moz-any)\(/gi;
const TAG_NAME = /^[a-zA-Z][a-zA-Z0-9-]*$/;
const CONDITIONAL_AT_RULES = new Set(["media", "supports", "layer", "container", "document", "-moz-document"]);

// Characters allowed in class and id names: word characters, hyphens and everything above ASCII. The class is built
// from code points so this file stays plain ASCII.
const NAME_CHARS = "[\\w" + String.fromCharCode(0xa0) + "-" + String.fromCharCode(0xffff) + "-]";
const NAME_TOKEN = new RegExp("^" + NAME_CHARS + "+$");
const classNames = () => new RegExp("\\.((?:\\\\.|" + NAME_CHARS + ")+)", "g");
const idNames = () => new RegExp("#((?:\\\\.|" + NAME_CHARS + ")+)", "g");

async function sourceFiles(dir, test) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? sourceFiles(path, test) : test.test(entry.name) ? [path] : [];
  }))).flat();
}

function addTokens(set, text) {
  for (const token of String(text).split(/[\s,;]+/)) if (NAME_TOKEN.test(token)) set.add(token);
}

// Collects the class names, ids and tags used by the markup. By default that is everything under app/. Pass `include`
// (paths relative to `root`) to scan only the files that render a particular page type, `exclude` to leave files out,
// and `routeBodyClasses: false` to skip the body classes of the content routes in app/content/routes.json.
export async function buildCorpus(root = ".", { include, exclude = [], routeBodyClasses = true } = {}) {
  const classes = new Set();
  const ids = new Set();
  const tags = new Set(["html", "head", "body"]);
  const included = include && new Set(include.map((path) => join(root, path)));
  const excluded = new Set(exclude.map((path) => join(root, path)));
  const wanted = (file) => (!included || included.has(file)) && !excluded.has(file);

  // HTML snapshots are inserted into the page as-is.
  for (const file of (await sourceFiles(join(root, "app"), /\.html$/)).filter(wanted)) {
    const html = await readFile(file, "utf8");
    for (const m of html.matchAll(/\sclass\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) addTokens(classes, m[1] ?? m[2]);
    for (const m of html.matchAll(/\sid\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) addTokens(ids, m[1] ?? m[2]);
    for (const m of html.matchAll(/<([a-zA-Z][a-zA-Z0-9-]*)/g)) tags.add(m[1].toLowerCase());
  }

  // React components: class names and ids appear as string literals inside className/id attributes.
  for (const file of (await sourceFiles(join(root, "app"), /\.(?:jsx?|mjs)$/)).filter(wanted)) {
    const code = await readFile(file, "utf8");
    for (const m of code.matchAll(/\b(className|id)\s*=\s*(?:\{([^}]*)\}|"([^"]*)"|'([^']*)')/g)) {
      const target = m[1] === "id" ? ids : classes;
      const expression = m[2];
      if (expression === undefined) addTokens(target, m[3] ?? m[4]);
      else for (const literal of expression.matchAll(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)) addTokens(target, literal[1] ?? literal[2] ?? literal[3]);
    }
    for (const m of code.matchAll(/<([a-zA-Z][a-zA-Z0-9-]*)/g)) tags.add(m[1].toLowerCase());
  }

  // Body classes come from the route manifest (and the homepage default in the layout, which is a className literal).
  if (routeBodyClasses) {
    const routes = JSON.parse(await readFile(join(root, "app/content/routes.json"), "utf8"));
    for (const route of Object.values(routes)) addTokens(classes, route.bodyClass ?? "");
  }

  if (tags.has("table")) tags.add("tbody"); // the HTML parser inserts <tbody>
  return { classes, ids, tags };
}

function removeFunctionalPseudos(selector) {
  let result = "";
  for (let i = 0; i < selector.length;) {
    FUNCTIONAL_PSEUDO.lastIndex = i;
    const m = FUNCTIONAL_PSEUDO.exec(selector);
    if (!m || m.index !== i) { result += selector[i++]; continue; }
    let depth = 1;
    i += m[0].length;
    while (i < selector.length && depth > 0) {
      if (selector[i] === "\\") i++;
      else if (selector[i] === "(") depth++;
      else if (selector[i] === ")") depth--;
      i++;
    }
  }
  return result;
}

function unescapeCss(text) {
  return text
    .replace(/\\([0-9a-fA-F]{1,6})\s?/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/\\(.)/g, "$1");
}

export function selectorRequirements(selector) {
  let s = removeFunctionalPseudos(selector);
  s = s.replace(/\[(?:[^\]"']|"[^"]*"|'[^']*')*\]/g, ""); // attribute selectors are never used to drop a rule
  const classes = [...s.matchAll(classNames())].map((m) => unescapeCss(m[1]));
  const ids = [...s.matchAll(idNames())].map((m) => unescapeCss(m[1]));
  const rest = s
    .replace(classNames(), "")
    .replace(idNames(), "")
    .replace(/::?[\w-]+/g, "");
  const tags = rest.split(/[\s>+~,]+/).map((part) => part.trim().toLowerCase()).filter((part) => TAG_NAME.test(part));
  return { classes, ids, tags };
}

export function selectorUsed(selector, corpus) {
  const { classes, ids, tags } = selectorRequirements(selector);
  return classes.every((name) => corpus.classes.has(name)) && ids.every((name) => corpus.ids.has(name)) && tags.every((name) => corpus.tags.has(name));
}

const isKeyframes = (node) => node?.type === "atrule" && /(?:^|-)keyframes$/.test(node.name);

// Prunes a postcss Root in place. `usageCss` is other CSS that is loaded together with this file and may use its
// @font-face families and @keyframes (for example the route stylesheets), so those definitions must survive.
export function pruneRoot(root, corpus, { usageCss = "" } = {}) {
  const stats = { rules: 0, rulesRemoved: 0, selectorsRemoved: 0, fontFacesRemoved: 0, keyframesRemoved: 0, emptyAtRulesRemoved: 0 };
  root.walkComments((comment) => comment.remove());
  root.walkRules((rule) => {
    if (isKeyframes(rule.parent)) return;
    stats.rules++;
    const kept = rule.selectors.filter((selector) => selectorUsed(selector, corpus));
    if (kept.length === 0) {
      rule.remove();
      stats.rulesRemoved++;
    } else if (kept.length < rule.selectors.length) {
      stats.selectorsRemoved += rule.selectors.length - kept.length;
      rule.selectors = kept;
    }
  });
  for (let changed = true; changed;) {
    changed = false;
    root.walkAtRules((atRule) => {
      if (CONDITIONAL_AT_RULES.has(atRule.name) && atRule.nodes && atRule.nodes.length === 0) {
        atRule.remove();
        stats.emptyAtRulesRemoved++;
        changed = true;
      }
    });
  }
  // Declaration values (including custom properties) show which font families and animations are still referenced.
  let values = ` ${usageCss.toLowerCase()} `;
  root.walkDecls((decl) => { values += ` ${decl.value.toLowerCase()} `; });
  root.walkAtRules((atRule) => {
    if (atRule.name === "font-face") {
      let family = "";
      atRule.walkDecls("font-family", (decl) => { family = decl.value.replace(/["']/g, "").trim().toLowerCase(); });
      if (family && !values.includes(family)) { atRule.remove(); stats.fontFacesRemoved++; }
    } else if (isKeyframes(atRule) && !values.includes(atRule.params.trim().toLowerCase())) {
      atRule.remove();
      stats.keyframesRemoved++;
    }
  });
  return stats;
}
