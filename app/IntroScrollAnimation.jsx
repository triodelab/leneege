"use client";

import { useEffect } from "react";

export default function IntroScrollAnimation() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll(
      ".elementor-element-137f9bd h2, .elementor-element-137f9bd .home-intro-rich-heading, .elementor-element-941a239 p"
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.classList.add("intro-reveal-ready");
        entry.target.classList.toggle("intro-reveal-visible", entry.isIntersecting);
      }
    }, { threshold: 0.1, rootMargin: "-5% 0px -15% 0px" });

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove("intro-reveal-ready", "intro-reveal-visible"));
    };
  }, []);

  return null;
}
