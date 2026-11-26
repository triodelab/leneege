import { randomUUID } from "node:crypto";
import { asSubmissionStore } from "./submission-store.js";

// A database claim prevents concurrent processes from sending the same message.
// Uncertain attempts are held for review instead of being automatically retried.
export async function deliverMessage(db, id, sendRequest = fetch) {
  const { RESEND_API_KEY: key, LENEEGE_MAIL_FROM: from, LENEEGE_MAIL_TO: to } = process.env;
  if (!key || !from || !to) {
    console.error("Resend is not configured; message remains in the private inbox.");
    return "not_configured";
  }
  const store = asSubmissionStore(db);
  const claimed = await store.claimDelivery(id, `contact/${randomUUID()}`);
  if (!claimed) return "unavailable";
  const message = await store.deliveryMessage(id);
  let uncertain = true;
  try {
    const response = await sendRequest("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": message.email_delivery_key },
      body: JSON.stringify({
        from, to: [to], reply_to: message.email,
        subject: "Ny besked fra leneege.com",
        text: [`Navn: ${message.name}`, `E-mail: ${message.email}`, `Emne: ${message.subject}`, "", message.message].join("\n"),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) {
      // 409 and server errors can be ambiguous; leave the claim in place.
      uncertain = response.status >= 500 || response.status === 409 || response.status === 408;
      throw new Error("Resend rejected or could not complete the request");
    }
    const result = await response.json();
    if (typeof result.id !== "string" || !result.id) throw new Error("Resend did not provide an email ID");
    await store.markDelivered(id, result.id);
    return "sent";
  } catch {
    if (!uncertain) {
      try { await store.releaseDelivery(id); }
      catch { console.error("Could not release delivery claim for message", id); }
    }
    console.error("Contact email delivery failed or needs review for stored message", id);
    return uncertain ? "review" : "failed";
  }
}
