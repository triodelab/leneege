import test from "node:test";
import assert from "node:assert/strict";
import { sendContactEmail } from "../lib/contact-email.js";

const message = { name:"Test", email:"test@example.test", subject:"Hello", message:"Synthetic message" };
process.env.RESEND_API_KEY = "re_test";
process.env.LENEEGE_MAIL_FROM = "site@example.test";
process.env.LENEEGE_MAIL_TO = "recipient@example.test";

test("contact messages are sent directly through Resend", async () => {
  const result = await sendContactEmail(message, async (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    assert.match(options.headers["Idempotency-Key"], /^contact\//);
    const body = JSON.parse(options.body);
    assert.equal(body.reply_to, message.email);
    assert.deepEqual(body.to, ["recipient@example.test"]);
    assert.match(body.text, /Synthetic message/);
    return Response.json({ id:"test-id" });
  });
  assert.equal(result, "sent");
});

test("contact failures and uncertain results are not reported as success", async () => {
  assert.equal(await sendContactEmail(message, async () => new Response(null, {status:422})), "failed");
  assert.equal(await sendContactEmail(message, async () => {throw new Error("network timeout");}), "unconfirmed");
  assert.equal(await sendContactEmail(message, async () => Response.json({})), "unconfirmed");
});
