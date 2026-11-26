import { closeSync, openSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";
import { submissionsDatabase } from "../lib/submissions.js";
import { deliverMessage } from "../lib/delivery.js";

const [command, arg] = process.argv.slice(2);
const validId = /^\d+$/.test(arg ?? "") && Number.isSafeInteger(Number(arg)) && Number(arg) > 0;
const output = (records) => console.log(JSON.stringify(records, null, 2));

if (process.env.DATABASE_URL) {
  const { runPostgresCommand } = await import("./submissions-postgres.js");
  await runPostgresCommand(command, arg);
} else switch (command) {
  case "messages":
    output(submissionsDatabase().prepare("SELECT * FROM messages ORDER BY id DESC").all());
    break;
  case "comments":
    output(submissionsDatabase().prepare("SELECT * FROM comments ORDER BY approved, id DESC").all());
    break;
  case "status":
    output(submissionsDatabase().prepare(`SELECT COUNT(*) AS total,
      COUNT(*) FILTER (WHERE emailed_at IS NULL AND email_attempting_at IS NULL) AS awaiting_email,
      COUNT(*) FILTER (WHERE emailed_at IS NULL AND email_attempting_at IS NOT NULL) AS needs_delivery_review
      FROM messages`).get());
    break;
  case "retry": {
    if (!validId) { console.error("Provide a valid message ID."); process.exitCode = 1; break; }
    const result = await deliverMessage(submissionsDatabase(), Number(arg));
    console.log(`Delivery result: ${result}`);
    if (result !== "sent") process.exitCode = 1;
    break;
  }
  case "backup": {
    if (!arg) { console.error("Provide a new backup file path in a private directory."); process.exitCode = 1; break; }
    const destination = resolve(arg);
    const db = submissionsDatabase();
    // Exclusive creation prevents overwrites and creates the snapshot with private permissions.
    let created = false;
    try {
      closeSync(openSync(destination, "wx", 0o600));
      created = true;
      db.prepare("VACUUM INTO ?").run(destination);
      console.log(`Database snapshot saved to ${destination}.`);
    } catch {
      if (created) { try { unlinkSync(destination); } catch {} }
      console.error("Backup failed; ensure the destination is new and its private directory is writable.");
      process.exitCode = 1;
    }
    break;
  }
  case "approve":
  case "hide": {
    if (!validId) { console.error("Provide a valid comment ID."); process.exitCode = 1; break; }
    const { changes } = submissionsDatabase().prepare("UPDATE comments SET approved = ? WHERE id = ?").run(command === "approve" ? 1 : 0, Number(arg));
    if (!changes) { console.error("No comment found for that ID."); process.exitCode = 1; }
    else console.log(command === "approve" ? "Comment published." : "Comment hidden.");
    break;
  }
  case "delete": {
    if (!validId) { console.error("Provide a valid comment ID."); process.exitCode = 1; break; }
    const { changes } = submissionsDatabase().prepare("DELETE FROM comments WHERE id = ?").run(Number(arg));
    if (!changes) { console.error("No comment found for that ID."); process.exitCode = 1; }
    else console.log("Comment deleted.");
    break;
  }
  default:
    console.error("Usage: npm run submissions -- messages | comments | status | retry ID | backup PATH | approve ID | hide ID | delete ID");
    process.exitCode = 1;
}
