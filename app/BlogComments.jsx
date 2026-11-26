"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const profileKey = "leneege-comment-profile";
const profileFields = ["author", "email", "url"];
const dateFormat = new Intl.DateTimeFormat("da-DK", {
  dateStyle: "long",
  timeZone: "Europe/Copenhagen",
});

export default function BlogComments({ post }) {
  const [published, setPublished] = useState(null);

  useEffect(() => {
    const form = document.getElementById("commentform");
    const target = document.getElementById("published-comments");
    if (!form || !target) return;

    try {
      const profile = JSON.parse(localStorage.getItem(profileKey));
      if (profile) {
        for (const name of profileFields) {
          if (typeof profile[name] === "string" && !form.elements[name].value) {
            form.elements[name].value = profile[name];
          }
        }
        form.elements.remember.checked = true;
      }
    } catch {
      // The form still works when browser storage is unavailable.
    }

    function rememberProfile() {
      try {
        if (form.elements.remember.checked) {
          const profile = Object.fromEntries(profileFields.map((name) => [name, form.elements[name].value]));
          localStorage.setItem(profileKey, JSON.stringify(profile));
        } else {
          localStorage.removeItem(profileKey);
        }
      } catch {
        // Saving the browser profile is optional.
      }
    }

    const controller = new AbortController();
    form.addEventListener("submit", rememberProfile);
    fetch(`/api/comments/?post=${encodeURIComponent(post)}`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : [])
      .then((comments) => setPublished({ target, comments }))
      .catch(() => {});

    return () => {
      controller.abort();
      form.removeEventListener("submit", rememberProfile);
    };
  }, [post]);

  if (!published?.comments.length) return null;

  return createPortal(
    <>
      <h3>Kommentarer</h3>
      <ol className="commentlist">
        {published.comments.map(({ id, author, website, comment, created_at }) => {
          const timestamp = created_at.replace(" ", "T") + "Z";
          return (
            <li id={`kommentar-${id}`} key={id}>
              <article className="comment-body">
                <div className="comment-author">
                  {website ? <a className="fn" href={website} rel="ugc nofollow">{author}</a> : <span className="fn">{author}</span>}
                </div>
                <time className="comment-meta" dateTime={timestamp}>{dateFormat.format(new Date(timestamp))}</time>
                <p className="published-comment-text">{comment}</p>
              </article>
            </li>
          );
        })}
      </ol>
    </>,
    published.target,
  );
}

export function BlogCommentCounts() {
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/comments/?counts=1", { signal: controller.signal })
      .then((response) => response.ok ? response.json() : {})
      .then((counts) => {
        for (const link of document.querySelectorAll("main a.post-comments")) {
          const post = link.pathname.replace(/^\/|\/$/g, "");
          link.textContent = String(counts[post] ?? 0);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return null;
}
