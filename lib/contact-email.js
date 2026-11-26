import { randomUUID } from "node:crypto";

// Contact messages are forwarded to Lene and are not written to the site database.
export async function sendContactEmail(message, sendRequest = fetch) {
  const { RESEND_API_KEY: key, LENEEGE_MAIL_FROM: from, LENEEGE_MAIL_TO: to } = process.env;
  if (!key || !from || !to) return "not_configured";
  try {
    const response = await sendRequest("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `contact/${randomUUID()}` },
      body: JSON.stringify({
        from, to: [to], reply_to: message.email,
        subject: "Ny besked fra leneege.com",
        text: [`Navn: ${message.name}`, `E-mail: ${message.email}`, `Emne: ${message.subject}`, "", message.message].join("\n"),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) return "failed";
    const result = await response.json();
    return typeof result.id === "string" && result.id ? "sent" : "unconfirmed";
  } catch {
    // The provider may have accepted a request before a timeout; do not claim delivery.
    return "unconfirmed";
  }
}
