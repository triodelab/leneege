// Older documents have both sections in one Lexical field. Split at the
// start of the education paragraph without changing stored content.
export function splitAboutSections(doc) {
  if (doc?.aboutProfessional != null) return doc;
  const intro = doc?.aboutIntroduction;
  const blocks = intro?.root?.children;
  if (!Array.isArray(blocks)) return doc;
  const plainText = (node) => (node?.text || '') + (node?.children || []).map(plainText).join('');
  const boundary = blocks.findIndex((block) => plainText(block).trim().startsWith('Jeg er uddannet psykomotorisk terapeut og har gennem'));
  if (boundary < 1) return doc;
  const withBlocks = (children) => ({ ...intro, root: { ...intro.root, children } });
  return { ...doc, aboutIntroduction: withBlocks(blocks.slice(0, boundary)), aboutProfessional: withBlocks(blocks.slice(boundary)) };
}
