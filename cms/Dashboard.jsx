import Link from 'next/link';
import { headers } from 'next/headers';
import { getPayload } from 'payload';
import config from '@payload-config';

const otherPages = [
  ['Kropsterapi', '/ydelser/kropsterapi/'], ['SE-terapi', '/ydelser/se-terapi/'],
  ['Traumeterapi', '/ydelser/traumeterapi/'], ['Smertebehandling', '/ydelser/smertebehandling/'],
  ['PTSD-behandling', '/ydelser/ptsd-behandling/'], ['Egenterapi', '/ydelser/egenterapi/'],
  ['Ydelser', '/ydelser/'], ['Priser', '/priser/'], ['Om mig', '/om-mig/'],
  ['Blog', '/blog/'], ['Kontakt', '/kontakt/'], ['Klinikker', '/klinikker/'],
];

export async function Dashboard() {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) return null;
  return <section className="lene-studio gutter gutter--left gutter--right">
    <header className="lene-studio-header"><p className="lene-studio-eyebrow">LENE EGE</p><h1>Indhold på hjemmesiden</h1><p>Vælg, hvordan du vil redigere. Ændringer gemmes lokalt og vises på den lokale hjemmeside.</p></header>
    <h2>Hjemmesidens sider</h2>
    <div className="lene-studio-grid"><article className="lene-studio-card"><div><h3>Forside</h3><p>Rediger introduktionens overskrift og fire afsnit. Resten af forsiden er endnu ikke koblet til redigering.</p></div>
      <div className="lene-studio-actions"><Link href="/admin/globals/forside-introduktion?visualEdit=0">Rediger side</Link><Link className="lene-studio-primary" href="/admin/globals/forside-introduktion?visualEdit=1">Rediger visuelt</Link><Link href="/" target="_blank">Se siden ↗</Link></div>
    </article></div>
    <h2>Øvrige sider</h2><p className="lene-studio-notice">Disse sider kan endnu ikke redigeres i Payload.</p>
    <div className="lene-studio-grid">{otherPages.map(([title, href]) => <article className="lene-studio-card" key={href}><div><h3>{title}</h3><p>Ikke tilgængelig for redigering endnu.</p></div><div className="lene-studio-actions"><Link href={href} target="_blank">Se siden ↗</Link></div></article>)}</div>
    <section><h2>Administration</h2><Link href="/admin/collections/editors">Redaktører</Link></section>
  </section>;
}
