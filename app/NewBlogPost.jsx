import EditableRichText from './EditableRichText';

export default function NewBlogPost({ post, visualPreview = false }) {
  return <main id="main" className="new-blog-post">
    <article className="new-blog-post-inner">
      <p className="new-blog-eyebrow">BLOG</p>
      <h1 data-visual-field={visualPreview ? 'title' : undefined}>{post.title || 'Overskrift på indlægget'}</h1>
      <p className="new-blog-date">{new Date(post.publishedAt || post.createdAt || Date.now()).toLocaleDateString('da-DK', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Copenhagen' })}</p>
      {post.image?.url && <img className="new-blog-hero" src={post.image.url} alt={post.image.alt || ''} width={post.image.width || undefined} height={post.image.height || undefined} data-visual-field={visualPreview ? 'image' : undefined} />}
      <div className="new-blog-body" data-visual-field={visualPreview ? 'body' : undefined}><EditableRichText data={post.body} /></div>
      <p><a href="/blog/">← Tilbage til bloggen</a></p>
    </article>
  </main>;
}
