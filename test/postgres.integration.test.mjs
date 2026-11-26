import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Pool } from "pg";
import { postgresStore } from "../lib/submission-store.js";

const connectionString = process.env.TEST_DATABASE_URL;
test("PostgreSQL stores comments privately until moderation", { skip: !connectionString }, async () => {
  const parsed = new URL(connectionString);
  assert.equal(parsed.hostname, "127.0.0.1", "Integration tests require an explicitly local database");
  assert.equal(parsed.pathname, "/leneege_test", "Integration tests require the dedicated test database");
  const pool = new Pool({ connectionString, max: 4 });
  try {
    await pool.query(await readFile(new URL("../db/submissions-postgres.sql", import.meta.url), "utf8"));
    await pool.query("TRUNCATE comments RESTART IDENTITY");
    const store = postgresStore(pool);
    await store.createComment({post:"uncategorized/stress", author:"Test", email:"private@example.test", website:"", comment:"Hello"});
    assert.deepEqual(await store.publicComments("uncategorized/stress"), []);
    await pool.query("UPDATE comments SET approved=1");
    const comments = await store.publicComments("uncategorized/stress");
    assert.equal(comments.length, 1);
    assert.equal(comments[0].comment, "Hello");
    assert.equal("email" in comments[0], false);
    assert.match(comments[0].created_at, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
    assert.deepEqual(await store.publicCounts(), [{post:"uncategorized/stress",count:1}]);
  } finally { await pool.end(); }
});
