"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { scrollState } from "@/lib/scrollStore";

export function Navbar() {
  const { locale, setLocale, content } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const syncBar = () => {
      rafId = window.requestAnimationFrame(syncBar);
      if (!progressRef.current) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const fallbackProgress =
        docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      const p =
        pathname === "/"
          ? Math.min(Math.max(scrollState.progress || fallbackProgress, 0), 1)
          : fallbackProgress;
      progressRef.current.style.transform = `scaleX(${p})`;
    };
    rafId = window.requestAnimationFrame(syncBar);
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const homePrefix = pathname === "/" ? "" : "/";

  const navLinks = [
    { href: "/", label: content.nav.home, isRoute: true, exact: true },
    { href: `${homePrefix}#projects`, label: content.nav.projects, isRoute: false, exact: false },
    { href: "/articles", label: content.nav.articles, isRoute: true, exact: false },
    {
      href: `${homePrefix}#experience`,
      label: content.nav.experience,
      isRoute: false,
      exact: false,
    },
    { href: `${homePrefix}#about`, label: content.nav.about, isRoute: false, exact: false },
    { href: "/apps", label: content.nav.apps, isRoute: true, exact: false },
    { href: "/books", label: content.nav.books, isRoute: true, exact: false },
    { href: `${homePrefix}#contact`, label: content.nav.contact, isRoute: false, exact: false },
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

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap text-sm font-medium tracking-tight text-[#f4f4f5] transition-opacity hover:opacity-80"
        >
          {content.profile.name}
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {navLinks.map((link) => {
            const active =
              link.isRoute &&
              (link.exact
                ? pathname === link.href
                : pathname === link.href ||
                  pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`studio-link shrink-0 whitespace-nowrap text-sm transition-colors ${
                  active
                    ? "font-medium text-[#f4f4f5]"
                    : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] text-[#f4f4f5] lg:hidden"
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
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/[0.07] bg-[#08080a] px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const active =
                link.isRoute &&
                (link.exact
                  ? pathname === link.href
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2 text-sm ${
                    active
                      ? "font-medium text-[#f4f4f5]"
                      : "text-[#d4d4d8] hover:text-[#f4f4f5]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
