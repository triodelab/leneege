import { buildConfig } from 'payload';
import { sqliteAdapter } from '@payloadcms/db-sqlite';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { revalidatePath } from 'next/cache';
import introDefaults from './app/content/home-intro.json' with { type: 'json' };

const authenticated = ({ req }) => Boolean(req.user);
const postgresUrl = process.env.LENEEGE_CMS_DATABASE_URL;

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || 'local-placeholder-configure-before-use',
  admin: {
    user: 'editors', importMap: { baseDir: process.cwd() },
    components: { views: { dashboard: { Component: '/cms/Dashboard#Dashboard' } } },
  },
  routes: { api: '/api/payload' },
  // Schema changes are applied deliberately after a backup; automatic SQLite push
  // on every restart can fail on existing relationship indexes.
  db: postgresUrl
    ? postgresAdapter({ pool: { connectionString: postgresUrl, max: 3 }, push: false, migrationDir: './cms/migrations' })
    : sqliteAdapter({ client: { url: process.env.PAYLOAD_DATABASE_URL || 'file:.data/payload.sqlite' }, push: process.env.PAYLOAD_SCHEMA_PUSH === 'true' }),
  typescript: { autoGenerate: false },
  collections: [{
    slug: 'editors', auth: true,
    admin: { useAsTitle: 'email' },
    access: { read: authenticated, create: authenticated, update: authenticated, delete: authenticated },
    fields: [],
  }, {
    slug: 'design-notes', labels: { singular: 'Designnote', plural: 'Designnoter' },
    admin: { useAsTitle: 'note', group: 'Administration' },
    access: { read: authenticated, create: authenticated, update: authenticated, delete: authenticated },
    fields: [
      { name: 'page', type: 'select', options: ['forside'], required: true },
      { name: 'field', type: 'select', options: ['heading', 'paragraph1', 'paragraph2', 'paragraph3', 'paragraph4'], required: true },
      { name: 'note', label: 'Note', type: 'textarea', required: true, maxLength: 2000 },
      { name: 'x', type: 'number', min: 0, max: 1, required: true },
      { name: 'y', type: 'number', min: 0, max: 1, required: true },
      { name: 'status', type: 'select', options: ['open', 'resolved'], defaultValue: 'open', required: true },
    ],
  }],
  globals: [{
    slug: 'forside-introduktion',
    label: 'Forside – introduktion',
    admin: { livePreview: { url: '/editor-preview/forside/', openByDefault: false } },
    access: { read: authenticated, update: authenticated },
    hooks: { afterChange: [({ doc }) => { revalidatePath('/'); return doc; }] },
    fields: [
      { name: 'visualPreviewBridge', type: 'ui', admin: { components: { Field: '/cms/VisualPreviewBridge#VisualPreviewBridge' } } },
      { name: 'heading', label: 'Overskrift', type: 'text', required: true, defaultValue: introDefaults.heading },
      ...introDefaults.paragraphs.map((defaultValue, i) => ({ name: `paragraph${i + 1}`, label: `Afsnit ${i + 1}`, type: 'textarea', required: true, defaultValue })),
    ],
  }],
});
