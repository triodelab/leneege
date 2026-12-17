import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { getPayload } from 'payload';
import config from '@payload-config';
import Preview from './preview';
import { payloadEnabled } from '../../../../cms/runtime.js';
export const dynamic = 'force-dynamic';
export default async function Page() {
  if (!payloadEnabled()) notFound();
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) notFound();
  const intro = await payload.findGlobal({ slug: 'forside-introduktion', user, overrideAccess: false, depth: 1 });
  const navigation = await payload.findGlobal({ slug: 'navigation', user, overrideAccess: false, depth: 1 });
  return <Preview initialData={intro} navigation={navigation} />;
}
