"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SECTION_IDS } from "@/lib/constants";
import Logo from "@/components/ui/Logo";

type LenisLike = { stop: () => void; start: () => void };
const lenis = () => (window as unknown as { lenis?: LenisLike }).lenis;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The open menu owns the page: scroll stops, Escape closes it and focus
  // goes back to the button that opened it.
  useEffect(() => {
    if (!open) return;
    const main = document.querySelector("main");
    main?.setAttribute("inert", "");
    lenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    sheetRef.current?.querySelector("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      main?.removeAttribute("inert");
      lenis()?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header>
      <nav className="nav" aria-label="Primary" data-scrolled={scrolled}>
        <div className="wrap nav__row">
          <Link href="/" className="nav__brand" aria-label="Doqto, home">
            <Logo />
            Doqto
          </Link>

          <div className="nav__links">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="link"
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="nav__end">
            <Link href={`/#${SECTION_IDS.download}`} className="btn btn--small">
              Get the app
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="nav-sheet"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </nav>

      <div id="nav-sheet" ref={sheetRef} className="nav__sheet" hidden={!open}>
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
