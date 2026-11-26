import { closeSync, mkdirSync, openSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

let database;

export function submissionsDatabase() {
  if (database) return database;

  if (process.env.VERCEL) {
    throw new Error("SQLite is not persistent on Vercel; configure DATABASE_URL for PostgreSQL.");
  }
  if (process.env.NODE_ENV === "production" && !process.env.LENEEGE_DB_PATH) {
    throw new Error("Set LENEEGE_DB_PATH to a persistent private database path before accepting submissions in production.");
  }
  const path = resolve(/* turbopackIgnore: true */ process.env.LENEEGE_DB_PATH || ".data/submissions.sqlite");
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  closeSync(openSync(/* turbopackIgnore: true */ path, "a", 0o600));
  const db = new DatabaseSync(path);
  try {
    db.exec(`
      PRAGMA busy_timeout = 5000;
      PRAGMA journal_mode = WAL;

      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        emailed_at TEXT
      );

      CREATE TABLE IF NOT EXISTS comments (
        id INTEGER PRIMARY KEY,
        post TEXT NOT NULL,
        author TEXT NOT NULL,
        email TEXT NOT NULL,
        website TEXT NOT NULL,
        comment TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        approved INTEGER NOT NULL DEFAULT 0 CHECK (approved IN (0, 1))
      );

      CREATE INDEX IF NOT EXISTS comments_public ON comments(post, approved, id);
    `);
    const messageColumns = new Set(db.prepare("PRAGMA table_info(messages)").all().map((column) => column.name));
    for (const column of ["email_attempting_at", "email_delivery_key", "email_provider_id"]) {
      if (messageColumns.has(column)) continue;
      try {
        db.exec(`ALTER TABLE messages ADD COLUMN ${column} TEXT`);
      } catch (error) {
        // Another server process may have completed the same migration.
        if (!db.prepare("PRAGMA table_info(messages)").all().some((entry) => entry.name === column)) throw error;
      }
    }
  } catch (error) {
    db.close();
    throw error;
  }

  database = db;
  return db;
}
