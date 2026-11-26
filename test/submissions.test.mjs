import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import { submissionsDatabase } from "../lib/submissions.js";
import { deliverMessage } from "../lib/delivery.js";

const dir = mkdtempSync(join(tmpdir(), "leneege-test-"));
process.env.LENEEGE_DB_PATH = join(dir, "messages.sqlite");
process.env.RESEND_API_KEY = "re_test_key";
process.env.LENEEGE_MAIL_FROM = "site@example.test";
process.env.LENEEGE_MAIL_TO = "lene@example.test";
const db = submissionsDatabase();
const insert = () => db.prepare("INSERT INTO messages (name,email,subject,message) VALUES ('Test','test@example.test','Subject','Private test')").run().lastInsertRowid;
const row = (id) => db.prepare("SELECT emailed_at,email_attempting_at FROM messages WHERE id = ?").get(id);
test.after(() => { db.close(); rmSync(dir, {recursive:true, force:true}); });

test("Resend receives the expected request and acceptance prevents duplicate retry", async () => {
  const id = insert();
  let calls = 0;
  const send = async (url, options) => {
    calls++;
    assert.equal(url,"https://api.resend.com/emails");
    assert.equal(options.headers.Authorization,"Bearer re_test_key");
    assert.match(options.headers["Idempotency-Key"],/^contact\//);
    const body = JSON.parse(options.body);
    assert.equal(body.from,"site@example.test");
    assert.deepEqual(body.to,["lene@example.test"]);
    assert.equal(body.reply_to,"test@example.test");
    assert.match(body.text,/Private test/);
    return Response.json({id:"resend-test-id"});
  };
  assert.equal(await deliverMessage(db,id,send), "sent");
  assert.ok(row(id).emailed_at);
  assert.equal(db.prepare("SELECT email_provider_id FROM messages WHERE id = ?").get(id).email_provider_id,"resend-test-id");
  assert.equal(await deliverMessage(db,id,send), "unavailable");
  assert.equal(calls,1);
});

test("a rejected request stays stored and reuses the same key on manual retry", async () => {
  const id = insert();
  let firstKey;
  assert.equal(await deliverMessage(db,id,async (_, options) => {firstKey=options.headers["Idempotency-Key"]; return new Response(null,{status:422});}), "failed");
  assert.equal(row(id).emailed_at,null);
  assert.equal(row(id).email_attempting_at,null);
  assert.equal(await deliverMessage(db,id,async (_, options) => {assert.equal(options.headers["Idempotency-Key"],firstKey); return Response.json({id:"ok"});}), "sent");
});

test("uncertain network errors are held for review", async () => {
  const id = insert();
  assert.equal(await deliverMessage(db,id,async () => {throw new Error("offline");}), "review");
  assert.ok(row(id).email_attempting_at);
  assert.equal(await deliverMessage(db,id,async () => {throw new Error("must not send");}), "unavailable");
});

test("concurrent attempts do not send twice", async () => {
  const id = insert();
  let complete;
  const waiting = new Promise((resolve) => { complete = resolve; });
  const first = deliverMessage(db,id,async () => {await waiting; return Response.json({id:"ok"});});
  assert.equal(await deliverMessage(db,id,async () => {throw new Error("must not send");}), "unavailable");
  complete();
  assert.equal(await first, "sent");
});

test("backup is consistent, private, and does not overwrite existing files", () => {
  const target = join(dir,"backup.sqlite");
  const run = () => spawnSync(process.execPath,["scripts/submissions.js","backup",target],{cwd:process.cwd(),env:process.env,encoding:"utf8"});
  assert.equal(run().status,0);
  assert.equal(statSync(target).mode & 0o077,0);
  const snapshot = new DatabaseSync(target, {readOnly:true});
  assert.equal(snapshot.prepare("SELECT COUNT(*) AS count FROM messages").get().count,4);
  snapshot.close();
  assert.notEqual(run().status,0);
});

test("production refuses an unspecified database path", () => {
  const env = {...process.env, NODE_ENV:"production"};
  delete env.LENEEGE_DB_PATH;
  const result = spawnSync(process.execPath,["scripts/submissions.js","status"],{cwd:process.cwd(),env,encoding:"utf8"});
  assert.notEqual(result.status,0);
  assert.match(result.stderr,/LENEEGE_DB_PATH/);
});

test("upgrades the existing submissions schema without losing messages", () => {
  const legacy = join(dir,"legacy.sqlite");
  const old = new DatabaseSync(legacy);
  old.exec("CREATE TABLE messages (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, subject TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, emailed_at TEXT); INSERT INTO messages (name,email,subject,message) VALUES ('Old','old@example.test','Subject','Existing');");
  old.close();
  const result = spawnSync(process.execPath,["scripts/submissions.js","status"],{cwd:process.cwd(),env:{...process.env, LENEEGE_DB_PATH:legacy},encoding:"utf8"});
  assert.equal(result.status,0,result.stderr);
  assert.equal(JSON.parse(result.stdout).awaiting_email,1);
  const upgraded = new DatabaseSync(legacy,{readOnly:true});
  for (const name of ["email_attempting_at", "email_delivery_key", "email_provider_id"]) assert.ok(upgraded.prepare("PRAGMA table_info(messages)").all().some((column) => column.name === name));
  upgraded.close();
});

test("Vercel refuses local SQLite even when a path is configured", () => {
  const env = {...process.env, NODE_ENV:"production", VERCEL:"1", LENEEGE_DB_PATH:join(dir,"ephemeral.sqlite")};
  delete env.DATABASE_URL;
  const result = spawnSync(process.execPath,["scripts/submissions.js","status"],{cwd:process.cwd(),env,encoding:"utf8"});
  assert.notEqual(result.status,0);
  assert.match(result.stderr,/SQLite is not persistent on Vercel/);
});
