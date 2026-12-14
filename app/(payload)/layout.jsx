import config from '@payload-config';
import '@payloadcms/next/css';
import './studio.css';
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts';
import { importMap } from './admin/importMap.js';

const serverFunction = async function (args) {
  'use server';
  if (process.env.PAYLOAD_CONTENT_ENABLED !== 'true' || process.env.NODE_ENV === 'production') {
    throw new Error('Payload administration is disabled');
  }
  return handleServerFunctions({ ...args, config, importMap });
};
export default function Layout({ children }) {
  return <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>{children}</RootLayout>;
}
