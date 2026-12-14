import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { getPayload } from 'payload';
import config from '@payload-config';
import Preview from './preview';
export const dynamic = 'force-dynamic';
export default async function Page() {
  if (process.env.PAYLOAD_CONTENT_ENABLED !== 'true' || process.env.NODE_ENV === 'production') notFound();
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) notFound();
  const intro = await payload.findGlobal({ slug: 'forside-introduktion', user, overrideAccess: false, depth: 0 });
  return <Preview initialData={intro} />;
}
