import config from '@payload-config';
import '@payloadcms/next/css';
import './studio.css';
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts';
import { importMap } from './admin/importMap.js';
import { payloadEnabled } from '../../cms/runtime.js';

const serverFunction = async function (args) {
  'use server';
  if (!payloadEnabled()) {
    throw new Error('Payload administration is disabled');
  }
  return handleServerFunctions({ ...args, config, importMap });
};
export default function Layout({ children }) {
  return <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>{children}</RootLayout>;
}
