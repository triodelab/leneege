import config from '@payload-config';
import { notFound } from 'next/navigation';
import { RootPage, generatePageMetadata } from '@payloadcms/next/views';
import { importMap } from '../importMap.js';
import { payloadEnabled } from '../../../../cms/runtime.js';

export const generateMetadata = ({ params, searchParams }) => generatePageMetadata({ config, params, searchParams });
export default function Page({ params, searchParams }) {
  if (!payloadEnabled()) notFound();
  return RootPage({ config, params, searchParams, importMap });
}
