export async function readForm(request) {
  const origin = process.env.LENEEGE_ORIGIN || new URL(request.url).origin;
  if (request.headers.get("origin") !== origin) return { status: 403 };

  const type = request.headers.get("content-type")?.split(";")[0].trim();
  if (type !== "application/x-www-form-urlencoded") return { status: 415 };

  const limit = 125000;
  if (Number(request.headers.get("content-length")) > limit) return { status: 413 };

  const reader = request.body?.getReader();
  if (!reader) return { status: 400 };

  const decoder = new TextDecoder();
  let length = 0;
  let body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > limit) {
        await reader.cancel();
        return { status: 413 };
      }
      body += decoder.decode(value, { stream: true });
    }
  } catch {
    return { status: 400 };
  } finally {
    reader.releaseLock();
  }
  return { input: new URLSearchParams(body + decoder.decode()) };
}

export function formRedirect(request, path) {
  return Response.redirect(new URL(path, process.env.LENEEGE_ORIGIN || request.url), 303);
}

export function validEmail(email) {
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email);
}
