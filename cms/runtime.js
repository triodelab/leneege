// Hosted administration must never fall back to an ephemeral SQLite database
// or a placeholder secret. Preview deployments stay disabled unless configured.
export function payloadEnabled() {
  return process.env.PAYLOAD_CONTENT_ENABLED === 'true' &&
    (process.env.NODE_ENV !== 'production' || Boolean(process.env.LENEEGE_CMS_DATABASE_URL && process.env.PAYLOAD_SECRET));
}
