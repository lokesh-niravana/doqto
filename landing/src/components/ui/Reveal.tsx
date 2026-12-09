"use client";

import { useEffect } from "react";

/*
 * The one reveal the site uses. Groups marked [data-reveal] that are still
 * below the fold are armed (hidden) and shown once as they arrive. Anything
 * already on screen is left alone, and reduced motion arms nothing.
 */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const groups = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "shown";
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    for (const el of groups) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.dataset.reveal = "armed";
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of groups) el.dataset.reveal = "";
    };
  }, []);

  return null;
}
