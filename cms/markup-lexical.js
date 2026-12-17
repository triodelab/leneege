const base = { version: 1, direction: null, format: '', indent: 0 };
function inline(nodes, format = 0) {
  return (nodes || []).flatMap((n) => {
    if (n.type === 'text') return n.data ? [{ type: 'text', version: 1, detail: 0, format, mode: 'normal', style: '', text: n.data }] : [];
    if (n.type !== 'tag') return [];
    if (n.name === 'br') return [{ type: 'linebreak', version: 1 }];
    const next = format | (['strong', 'b'].includes(n.name) ? 1 : 0) | (['em', 'i'].includes(n.name) ? 2 : 0) | (n.name === 'u' ? 8 : 0);
    if (n.name === 'a' && n.attribs?.href) return [{ type: 'link', ...base, version: 3, fields: { linkType: 'custom', url: n.attribs.href, newTab: n.attribs.target === '_blank' }, children: inline(n.children, next) }];
    return inline(n.children, next);
  });
}
export function lexicalFromElement(node) {
  const result = [];
  for (const child of node.children || []) {
    if (child.type === 'text' && child.data.trim()) {
      result.push({ type: 'paragraph', ...base, textFormat: 0, textStyle: '', children: inline([{ ...child, data: child.data.trim() }]) });
      continue;
    }
    if (child.type === 'tag' && ['span', 'em', 'strong', 'b', 'i', 'a'].includes(child.name)) {
      result.push({ type: 'paragraph', ...base, textFormat: 0, textStyle: '', children: inline([child]) });
      continue;
    }
    if (child.type !== 'tag') continue;
    if (/^h[1-6]$/.test(child.name)) result.push({ type: 'heading', ...base, tag: child.name, children: inline(child.children) });
    else if (child.name === 'p') result.push({ type: 'paragraph', ...base, textFormat: 0, textStyle: '', children: inline(child.children) });
    else if (['ul', 'ol'].includes(child.name)) result.push({ type: 'list', ...base, listType: child.name === 'ol' ? 'number' : 'bullet', start: 1, tag: child.name, children: (child.children || []).filter((n) => n.name === 'li').map((n, i) => ({ type: 'listitem', ...base, value: i + 1, children: inline(n.children) })) });
  }
  return { root: { type: 'root', ...base, children: result } };
}
