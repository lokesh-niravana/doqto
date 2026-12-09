"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/*
 * Smooth scroll for fine pointers only. Touch keeps native inertia, reduced
 * motion keeps native scrolling, and the native scrollbar and scroll position
 * stay real either way, so find-in-page, anchors and the keyboard all work.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const sync = () => {
      lenis?.destroy();
      lenis = null;
      delete (window as unknown as { lenis?: Lenis }).lenis;
      if (reduced.matches) return;
      lenis = new Lenis({
        duration: 1.1,
        autoRaf: true,
        syncTouch: false,
        anchors: true,
      });
      (window as unknown as { lenis?: Lenis }).lenis = lenis;
    };

    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      lenis?.destroy();
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, []);

  return <>{children}</>;
}
