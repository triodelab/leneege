export default function EditableImages({ blocks = [], visualPreview = false, field = 'imageBlocks' }) {
  const images = (Array.isArray(blocks) ? blocks : []).filter((block) => typeof block.image === 'object' && block.image?.url);
  if (!images.length) return null;
  return <section className={`editable-images editable-images--${field}`} aria-label="Billeder" data-visual-field={visualPreview ? field : undefined}>
    {images.map((block, index) => <figure key={block.id || index} className={`editable-image editable-image--${block.width || 'medium'} editable-image--${block.align || 'center'}`}>
      <img src={block.image.url} alt={block.image.alt || ''} loading="lazy" />
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>)}
  </section>;
}
