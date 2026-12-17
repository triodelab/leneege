// Build editable Lexical content from the existing strings without changing them.
export function legacyRichText(paragraphs) {
  const children = paragraphs.filter((value) => typeof value === 'string').map((value) => ({
    type: 'paragraph', version: 1, direction: null, format: '', indent: 0,
    textFormat: 0, textStyle: '',
    children: value.split('\n').flatMap((line, index) => [
      ...(index ? [{ type: 'linebreak', version: 1 }] : []),
      { type: 'text', version: 1, detail: 0, format: 0, mode: 'normal', style: '', text: line },
    ]),
  }));
  return { root: { children, direction: null, format: '', indent: 0, type: 'root', version: 1 } };
}
