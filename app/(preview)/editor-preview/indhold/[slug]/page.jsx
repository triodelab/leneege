import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getPayload } from 'payload';
import config from '@payload-config';
import { payloadEnabled } from '../../../../../cms/runtime';
import { widgetPages, widgetDefaults } from '../../../../../cms/widget-pages';
import { contactValues } from '../../../../contact-content';
import Preview from './preview';

export const dynamic = 'force-dynamic';
export default async function Page({ params }) {
  if (!payloadEnabled()) notFound();
  const { slug } = await params;
  const page = widgetPages.find((item) => item.slug === slug);
  if (!page) notFound();
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) notFound();
  const [content, navigation, source, contact] = await Promise.all([
    payload.findGlobal({ slug, user, overrideAccess: false, depth: 1 }),
    payload.findGlobal({ slug: 'navigation', user, overrideAccess: false, depth: 1 }),
    readFile(join(process.cwd(), 'app/content', page.file), 'utf8'),
    page.path === 'kontakt' ? payload.findGlobal({ slug: 'kontaktoplysninger', user, overrideAccess: false, depth: 0 }) : null,
  ]);
  return <Preview initialData={content} navigation={navigation} html={contactValues(source, contact)} defaults={widgetDefaults(page).map(({ id, text }) => ({ id, text }))} page={page} />;
}
