import config from '@payload-config';
import { notFound } from 'next/navigation';
import { RootPage, generatePageMetadata } from '@payloadcms/next/views';
import { importMap } from '../importMap.js';

export const generateMetadata = ({ params, searchParams }) => generatePageMetadata({ config, params, searchParams });
export default function Page({ params, searchParams }) {
  if (process.env.PAYLOAD_CONTENT_ENABLED !== 'true' || process.env.NODE_ENV === 'production') notFound();
  return RootPage({ config, params, searchParams, importMap });
}
