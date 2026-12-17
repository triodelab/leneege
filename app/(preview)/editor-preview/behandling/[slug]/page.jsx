import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getPayload } from 'payload';
import config from '@payload-config';
import { payloadEnabled } from '../../../../../cms/runtime';
import { treatmentPages, treatmentDefaults } from '../../../../../cms/treatment-pages';
import { widgetDefaults } from '../../../../../cms/widget-pages';
import Preview from './preview';
export const dynamic = 'force-dynamic';
export default async function Page({ params }) {
  if (!payloadEnabled()) notFound();
  const { slug } = await params;
  const page = treatmentPages.find((item) => item.slug === slug);
  if (!page) notFound();
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) notFound();
  const [content, navigation, html] = await Promise.all([
    payload.findGlobal({ slug, user, overrideAccess: false, depth: 1 }),
    payload.findGlobal({ slug: 'navigation', user, overrideAccess: false, depth: 1 }),
    readFile(join(process.cwd(), 'app/content', page.file), 'utf8'),
  ]);
  return <Preview initialData={content} navigation={navigation} html={html} defaults={treatmentDefaults(page)} page={page} extraDefaults={widgetDefaults(page).map(({ id, text }) => ({ id, text }))} path={page.path} />;
}
