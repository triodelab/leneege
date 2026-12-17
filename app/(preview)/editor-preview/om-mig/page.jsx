import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getPayload } from 'payload';
import config from '@payload-config';
import { payloadEnabled } from '../../../../cms/runtime.js';
import Preview from './preview';
import { widgetDefaults, aboutWidgets } from '../../../../cms/widget-pages';
export const dynamic = 'force-dynamic';
export default async function Page() {
  if (!payloadEnabled()) notFound();
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) notFound();
  const [content, navigation, html] = await Promise.all([
    payload.findGlobal({ slug: 'om-mig', user, overrideAccess: false, depth: 1 }),
    payload.findGlobal({ slug: 'navigation', user, overrideAccess: false, depth: 1 }),
    readFile(join(process.cwd(), 'app/content/om-mig.html'), 'utf8'),
  ]);
  return <Preview initialData={content} navigation={navigation} html={html} cvDefaults={widgetDefaults(aboutWidgets).map(({ id, text }) => ({ id, text }))} />;
}
