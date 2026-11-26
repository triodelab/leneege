import { readFile } from "node:fs/promises";
import { Pool } from "pg";

export async function runPostgresCommand(command, arg) {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 2, connectionTimeoutMillis: 10000 });
  const validId = /^\d+$/.test(arg ?? "") && Number.isSafeInteger(Number(arg)) && Number(arg) > 0;
  const output = (rows) => console.log(JSON.stringify(rows, null, 2));
  try {
    switch (command) {
      case "migrate": {
        const client = await pool.connect();
        try {
          await client.query("BEGIN");
          await client.query(await readFile(new URL("../db/submissions-postgres.sql", import.meta.url), "utf8"));
          await client.query("COMMIT");
          console.log("PostgreSQL submissions schema is ready.");
        } catch (error) { await client.query("ROLLBACK"); throw error; }
        finally { client.release(); }
        break;
      }
      case "comments": output((await pool.query("SELECT * FROM comments ORDER BY approved, id DESC")).rows); break;
      case "status": {
        const { rows } = await pool.query(`SELECT COUNT(*)::int AS total,
          COUNT(*) FILTER (WHERE approved = 0)::int AS pending,
          COUNT(*) FILTER (WHERE approved = 1)::int AS approved FROM comments`);
        output(rows[0]);
        break;
      }
      case "approve":
      case "hide": {
        if (!validId) { console.error("Provide a valid comment ID."); process.exitCode = 1; break; }
        const result = await pool.query("UPDATE comments SET approved = $1 WHERE id = $2", [command === "approve" ? 1 : 0, Number(arg)]);
        if (!result.rowCount) { console.error("No comment found for that ID."); process.exitCode = 1; }
        else console.log(command === "approve" ? "Comment published." : "Comment hidden.");
        break;
      }
      case "delete": {
        if (!validId) { console.error("Provide a valid comment ID."); process.exitCode = 1; break; }
        const result = await pool.query("DELETE FROM comments WHERE id = $1", [Number(arg)]);
        if (!result.rowCount) { console.error("No comment found for that ID."); process.exitCode = 1; }
        else console.log("Comment deleted.");
        break;
      }
      case "backup":
        console.error("The SQLite backup command does not back up PostgreSQL. Use the database provider's private backup and tested export process.");
        process.exitCode = 1;
        break;
      default:
        console.error("Usage: npm run submissions -- migrate | comments | status | approve ID | hide ID | delete ID");
        process.exitCode = 1;
    }
  } finally { await pool.end(); }
}
