// Shared by Payload's toolbar and the public rich-text renderer.
export const textStyles = {
  color: {
    green: { label: 'Grøn', css: { color: '#205c53' } },
    blue: { label: 'Blå', css: { color: '#3b5d73' } },
    plum: { label: 'Blomme', css: { color: '#66515b' } },
    black: { label: 'Sort', css: { color: '#222222' } },
  },
  fontSize: {
    small: { label: 'Lille', css: { fontSize: '0.875em' } },
    normal: { label: 'Normal', css: { fontSize: '1em' } },
    large: { label: 'Stor', css: { fontSize: '1.25em' } },
    larger: { label: 'Ekstra stor', css: { fontSize: '1.5em' } },
  },
  fontFamily: {
    body: { label: 'Brødtekst', css: { fontFamily: 'Roboto, sans-serif' } },
    heading: { label: 'Overskrift', css: { fontFamily: 'Krona One, sans-serif' } },
  },
};
