import Link from 'next/link';
import { headers } from 'next/headers';
import { getPayload } from 'payload';
import config from '@payload-config';
import { treatmentPages } from './treatment-pages';
import { articlePages } from './article-pages';
import { widgetPages } from './widget-pages';

export async function Dashboard() {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) return null;
  return <section className="lene-studio gutter gutter--left gutter--right">
    <header className="lene-studio-header"><p className="lene-studio-eyebrow">LENE EGE</p><h1>Indhold på hjemmesiden</h1><p>Vælg det område, du vil redigere. Gemte ændringer vises på hjemmesiden.</p></header>
    <h2>Hjemmesidens sider</h2>
    <div className="lene-studio-grid"><article className="lene-studio-card"><div><h3>Forside</h3><p>Rediger forsidens tekster, billeder, ydelseskort, logoer og spørgsmål. Navigation og footer styres separat.</p></div>
      <div className="lene-studio-actions"><Link href="/admin/globals/forside-introduktion?visualEdit=0">Rediger side</Link><Link className="lene-studio-primary" href="/admin/globals/forside-introduktion?visualEdit=1">Rediger visuelt</Link><Link href="/" target="_blank">Se siden ↗</Link></div>
    </article><article className="lene-studio-card"><div><h3>Om mig</h3><p>Rediger introduktion, portræt og afsnittet om uddannelse og erfaring. Resten af siden vedligeholdes i projektet.</p></div><div className="lene-studio-actions"><Link href="/admin/globals/om-mig?visualEdit=0">Rediger side</Link><Link className="lene-studio-primary" href="/admin/globals/om-mig?visualEdit=1">Rediger visuelt</Link><Link href="/om-mig/" target="_blank">Se siden ↗</Link></div></article><article className="lene-studio-card"><div><h3>Priser</h3><p>Rediger priskort, bookingknapper og kortenes placering. Pris og varighed styres under fælles indhold.</p></div><div className="lene-studio-actions"><Link href="/admin/globals/priser?visualEdit=0">Rediger side</Link><Link className="lene-studio-primary" href="/admin/globals/priser?visualEdit=1">Rediger visuelt</Link><Link href="/priser/" target="_blank">Se siden ↗</Link></div></article>{treatmentPages.map((page) => <article className="lene-studio-card" key={page.slug}><div><h3>{page.title}</h3><p>Rediger top, behandlingsafsnit og booking. Praktiske oplysninger efter booking vedligeholdes i projektet.</p></div><div className="lene-studio-actions"><Link href={`/admin/globals/${page.slug}?visualEdit=0`}>Rediger side</Link><Link className="lene-studio-primary" href={`/admin/globals/${page.slug}?visualEdit=1`}>Rediger visuelt</Link><Link href={`/${page.path}/`} target="_blank">Se siden ↗</Link></div></article>)}</div>
    <h2>Klinikker og blogartikler</h2><div className="lene-studio-actions"><Link href="/admin/collections/blog-posts">Se nye blogindlæg</Link><Link href="/admin/collections/blog-posts/create">Opret blogindlæg</Link></div><div className="lene-studio-grid">{articlePages.map((page) => <article className="lene-studio-card" key={page.slug}><div><h3>{page.title}</h3><p>Rediger sidens hovedtekst{page.path !== 'klinikker' ? ' og artikelbillede' : ''}.</p></div><div className="lene-studio-actions"><Link href={`/admin/globals/${page.slug}?visualEdit=0`}>Rediger side</Link><Link className="lene-studio-primary" href={`/admin/globals/${page.slug}?visualEdit=1`}>Rediger visuelt</Link><Link href={`/${page.path}/`} target="_blank">Se siden ↗</Link></div></article>)}</div>
    <h2>Øvrige sider</h2><div className="lene-studio-grid">{widgetPages.map((page) => <article className="lene-studio-card" key={page.slug}><div><h3>{page.title}</h3><p>Rediger sidens tekst, billeder og knapper.</p></div><div className="lene-studio-actions"><Link href={`/admin/globals/${page.slug}?visualEdit=0`}>Rediger side</Link><Link className="lene-studio-primary" href={`/admin/globals/${page.slug}?visualEdit=1`}>Rediger visuelt</Link><Link href={`/${page.path}/`} target="_blank">Se siden ↗</Link></div></article>)}</div>
    <section><h2>Fælles indhold</h2><div className="lene-studio-actions"><Link href="/admin/globals/navigation">Navigation på alle sider</Link><Link href="/admin/globals/konsultation">Første konsultation: pris og varighed</Link><Link href="/admin/collections/media">Billedbibliotek</Link></div>{process.env.NODE_ENV === 'production' && !process.env.BLOB_READ_WRITE_TOKEN && <p className="lene-studio-notice">Billedopload er ikke aktiveret på den offentlige hjemmeside. Kontakt webansvarlig for at tilslutte varig billedlagring.</p>}</section>
    <section><h2>Administration</h2><Link href="/admin/collections/editors">Redaktører</Link></section>
  </section>;
}
