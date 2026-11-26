import { sendContactEmail } from "../../../lib/contact-email";
import { formRedirect, readForm, validEmail } from "../../../lib/form-request";

export const runtime = "nodejs";

const contactPath = "/kontakt/";

export async function POST(request) {
  const { input, status } = await readForm(request);
  if (!input) return new Response(null, { status });

  const success = () => formRedirect(request, contactPath + "#kontakt-sendt");
  const fail = () => formRedirect(request, contactPath + "#kontakt-fejl");
  if (input.get("website")) return success();

  const message = {
    name: input.get("name")?.trim() ?? "",
    email: input.get("email")?.trim() ?? "",
    subject: input.get("subject")?.trim() ?? "",
    message: input.get("message")?.trim() ?? "",
  };

  if (!message.name || message.name.length > 160 ||
      message.email.length > 254 || !validEmail(message.email) ||
      message.subject.length > 200 || !message.message || message.message.length > 10000) {
    return fail();
  }

  try {
    const result = await sendContactEmail(message);
    if (result === "sent") return success();
    console.error("Contact email delivery failed or could not be confirmed");
    return fail();
  } catch {
    console.error("Contact email delivery could not be started");
    return fail();
  }
}
