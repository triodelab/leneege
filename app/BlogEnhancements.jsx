"use client";

import { useEffect, useState } from "react";

// Blog enhancements render no server markup; keep their code off other pages.
export default function BlogEnhancements({ post, showCounts }) {
  const [Enhancement, setEnhancement] = useState(null);

  useEffect(() => {
    let active = true;
    if (post || showCounts) {
      import("./BlogComments").then((module) => {
        if (active) setEnhancement(() => post ? module.default : module.BlogCommentCounts);
      }).catch(() => {});
    }
    return () => { active = false; };
  }, [post, showCounts]);

  return Enhancement ? <Enhancement post={post} /> : null;
}
