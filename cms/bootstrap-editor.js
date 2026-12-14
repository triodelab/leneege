import { readFile, stat } from 'node:fs/promises';
import { getPayload } from 'payload';
import config from '../payload.config.js';

const email = process.env.PAYLOAD_BOOTSTRAP_EMAIL;
const passwordFile = process.env.PAYLOAD_BOOTSTRAP_PASSWORD_FILE;
if (!email || !passwordFile || !process.env.LENEEGE_CMS_DATABASE_URL || !process.env.PAYLOAD_SECRET) {
  throw new Error('Bootstrap requires an email, private password file, PostgreSQL connection, and Payload secret.');
}
if ((await stat(passwordFile)).mode & 0o077) throw new Error('The password file must be readable only by its owner.');
const password = (await readFile(passwordFile, 'utf8')).trim();
if (password.length < 24) throw new Error('Bootstrap password must contain at least 24 characters.');
const payload = await getPayload({ config });
try {
  if ((await payload.count({ collection: 'editors' })).totalDocs !== 0) throw new Error('An editor already exists; refusing to bootstrap.');
  await payload.create({ collection: 'editors', data: { email, password } });
  console.log('First editor created.');
} finally {
  await payload.destroy();
}
