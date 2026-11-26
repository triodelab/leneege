import routes from "../../content/routes.json";
import { formRedirect, readForm, validEmail } from "../../../lib/form-request";
import { submissionStore } from "../../../lib/submission-store";

export const runtime = "nodejs";

function validPost(post) {
  return typeof post === "string" && post.startsWith("uncategorized/") && Object.hasOwn(routes, post);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const counts = searchParams.get("counts") === "1";
  const post = searchParams.get("post");
  if (!counts && !validPost(post)) return new Response(null, { status: 404 });

  try {
    const store = submissionStore();
    const headers = { "Cache-Control": "no-store" };
    if (counts) {
      const rows = await store.publicCounts();
      return Response.json(Object.fromEntries(rows.map(({ post, count }) => [post, count])), { headers });
    }
    const comments = await store.publicComments(post);
    return Response.json(comments, { headers });
  } catch {
    console.error("Could not read published comments");
    return new Response(null, { status: 503 });
  }
}

export async function POST(request) {
  const { input, status } = await readForm(request);
  if (!input) return new Response(null, { status });

  const post = input.get("post");
  if (!validPost(post)) return new Response(null, { status: 404 });

  const path = `/${post}/`;
  const success = () => formRedirect(request, path + "#kommentar-modtaget");
  const fail = () => formRedirect(request, path + "#kommentar-fejl");
  if (input.get("company")) return success();

  const author = input.get("author")?.trim() ?? "";
  const email = input.get("email")?.trim() ?? "";
  const website = input.get("url")?.trim() ?? "";
  const comment = input.get("comment")?.trim() ?? "";
  if (!author || author.length > 245 || !validEmail(email) || email.length > 100 ||
      website.length > 200 || !comment || comment.length > 10000) return fail();

  let publicWebsite = "";
  if (website) {
    try {
      const url = new URL(website);
      if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password) {
        publicWebsite = url.href;
      }
    } catch {
      // The optional website is only published when it is a valid web URL.
    }
  }

  try {
    await submissionStore().createComment({post, author, email, website: publicWebsite, comment});
    return success();
  } catch {
    console.error("Could not save blog comment");
    return fail();
  }
}
