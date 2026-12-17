import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getPayload } from 'payload';
import config from '@payload-config';
import { payloadEnabled } from '../../../../cms/runtime';
import Preview from './preview';
export const dynamic = 'force-dynamic';
export default async function Page() {
  if (!payloadEnabled()) notFound();
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) notFound();
  const [content, consultation, navigation, html] = await Promise.all([
    payload.findGlobal({ slug: 'priser', user, overrideAccess: false, depth: 1 }),
    payload.findGlobal({ slug: 'konsultation', user, overrideAccess: false, depth: 0 }),
    payload.findGlobal({ slug: 'navigation', user, overrideAccess: false, depth: 1 }),
    readFile(join(process.cwd(), 'app/content/priser.html'), 'utf8'),
  ]);
  return <Preview initialData={content} consultation={consultation} navigation={navigation} html={html} />;
}
