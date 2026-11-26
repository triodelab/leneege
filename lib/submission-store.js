import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";
import { submissionsDatabase } from "./submissions.js";

let pgPool;

function postgresPool() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL must point to a private PostgreSQL database.");
  if (!pgPool) {
    pgPool = new Pool({ connectionString: process.env.DATABASE_URL, max: 3, idleTimeoutMillis: 5000, connectionTimeoutMillis: 10000 });
    if (process.env.VERCEL) attachDatabasePool(pgPool);
  }
  return pgPool;
}

export function sqliteStore(db) {
  return {
    async createMessage(m) {
      return Number(db.prepare("INSERT INTO messages (name,email,subject,message) VALUES (?,?,?,?)").run(m.name,m.email,m.subject,m.message).lastInsertRowid);
    },
    async claimDelivery(id, key) {
      return db.prepare(`UPDATE messages SET email_attempting_at = CURRENT_TIMESTAMP,
        email_delivery_key = COALESCE(email_delivery_key, ?)
        WHERE id = ? AND emailed_at IS NULL AND email_attempting_at IS NULL`).run(key,id).changes > 0;
    },
    async deliveryMessage(id) { return db.prepare("SELECT name,email,subject,message,email_delivery_key FROM messages WHERE id = ?").get(id); },
    async markDelivered(id, providerId) { db.prepare("UPDATE messages SET emailed_at = CURRENT_TIMESTAMP, email_attempting_at = NULL, email_provider_id = ? WHERE id = ?").run(providerId,id); },
    async releaseDelivery(id) { db.prepare("UPDATE messages SET email_attempting_at = NULL WHERE id = ?").run(id); },
    async publicCounts() { return db.prepare("SELECT post, COUNT(*) AS count FROM comments WHERE approved = 1 GROUP BY post").all(); },
    async publicComments(post) { return db.prepare("SELECT id,author,website,comment,created_at FROM comments WHERE post = ? AND approved = 1 ORDER BY id").all(post); },
    async createComment(c) { db.prepare("INSERT INTO comments (post,author,email,website,comment) VALUES (?,?,?,?,?)").run(c.post,c.author,c.email,c.website,c.comment); },
  };
}

export function postgresStore(pool = postgresPool()) {
  return {
    async publicCounts() { return (await pool.query("SELECT post, COUNT(*)::int AS count FROM comments WHERE approved = 1 GROUP BY post")).rows; },
    async publicComments(post) {
      return (await pool.query("SELECT id,author,website,comment,to_char(created_at, 'YYYY-MM-DD HH24:MI:SS') AS created_at FROM comments WHERE post = $1 AND approved = 1 ORDER BY id", [post])).rows;
    },
    async createComment(c) { await pool.query("INSERT INTO comments (post,author,email,website,comment) VALUES ($1,$2,$3,$4,$5)", [c.post,c.author,c.email,c.website,c.comment]); },
  };
}

export function submissionStore() {
  if (process.env.DATABASE_URL) return postgresStore();
  // Vercel Functions have ephemeral storage, even when a local-looking path is configured.
  if (process.env.VERCEL) throw new Error("DATABASE_URL is required on Vercel; local SQLite is not persistent.");
  return sqliteStore(submissionsDatabase());
}

export function asSubmissionStore(storeOrDatabase) {
  return typeof storeOrDatabase.claimDelivery === "function" ? storeOrDatabase : sqliteStore(storeOrDatabase);
}
