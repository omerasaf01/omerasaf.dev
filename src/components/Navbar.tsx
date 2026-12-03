"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { scrollState } from "@/lib/scrollStore";

export function Navbar() {
  const { locale, setLocale, content } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const syncBar = () => {
      rafId = window.requestAnimationFrame(syncBar);
      if (progressRef.current) {
        const p = Math.min(Math.max(scrollState.progress, 0), 1);
        progressRef.current.style.transform = `scaleX(${p})`;
      }
    };
    rafId = window.requestAnimationFrame(syncBar);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const navLinks = [
    { href: "#projects", label: content.nav.projects },
    { href: "#experience", label: content.nav.experience },
    { href: "#about", label: content.nav.about },
    { href: "#contact", label: content.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#08080a]/80 backdrop-blur-md">
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[1px] origin-left bg-[#f4f4f5]/50"
        style={{ transform: "scaleX(0)" }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#f4f4f5] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[#08080a]"
      >
        {content.nav.skipToContent}
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#hero"
          className="text-sm font-medium tracking-tight text-[#f4f4f5] transition-opacity hover:opacity-80"
        >
          {content.profile.name}
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="studio-link text-sm text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center rounded-md border border-white/[0.1] p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLocale("tr")}
              aria-pressed={locale === "tr"}
              className={`rounded px-2 py-0.5 transition-colors ${
                locale === "tr"
                  ? "bg-[#f4f4f5] font-medium text-[#08080a]"
                  : "text-[#a1a1aa] hover:text-[#f4f4f5]"
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded px-2 py-0.5 transition-colors ${
                locale === "en"
                  ? "bg-[#f4f4f5] font-medium text-[#08080a]"
                  : "text-[#a1a1aa] hover:text-[#f4f4f5]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] text-[#f4f4f5] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/[0.07] bg-[#08080a] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm text-[#d4d4d8] hover:text-[#f4f4f5]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
