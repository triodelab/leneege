import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { getPayload } from 'payload';
import config from '@payload-config';
import { payloadEnabled } from '../../../../../cms/runtime';
import Preview from './preview';

export const dynamic = 'force-dynamic';
export default async function Page({ params }) {
  if (!payloadEnabled()) notFound();
  const { id } = await params;
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) notFound();
  let post;
  try { post = await payload.findByID({ collection: 'blog-posts', id, user, overrideAccess: false, draft: true, depth: 1 }); }
  catch { notFound(); }
  const navigation = await payload.findGlobal({ slug: 'navigation', user, overrideAccess: false, depth: 1 });
  return <Preview initialData={post} navigation={navigation} />;
}
