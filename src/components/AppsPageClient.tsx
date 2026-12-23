"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Smartphone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { APPS_COPY, PUBLISHED_APPS } from "@/data/apps";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function AppsPageClient() {
  const { locale } = useLanguage();
  const copy = APPS_COPY[locale];

  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      <Navbar />

      <main id="main-content" className="flex-1 px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl border-b border-white/[0.08] pb-8">
            <div className="flex items-center gap-2 font-mono text-xs text-[#a1a1aa]">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {PUBLISHED_APPS.length}{" "}
                {PUBLISHED_APPS.length === 1 ? "APP" : "APPS"}
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PUBLISHED_APPS.map((app) => (
              <article
                key={app.slug}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114]/80 p-5 transition-colors hover:border-white/[0.2] sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="text-2xl font-medium tracking-tight text-[#f4f4f5]">
                        {app.name}
                      </h2>
                      <p className="mt-1 font-mono text-xs text-[#a1a1aa]">
                        {app.category[locale]}
                      </p>
                    </div>
                    <span className="shrink-0 rounded border border-white/[0.12] px-2.5 py-0.5 font-mono text-[11px] text-[#d4d4d8]">
                      {app.status[locale]}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#a1a1aa]">
                    {app.tagline[locale]}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-3 border-y border-white/[0.08] py-3 font-mono text-xs sm:grid-cols-2 sm:gap-4">
                    <div className="min-w-0">
                      <div className="text-[10px] text-[#71717a]">
                        {copy.packageLabel}
                      </div>
                      <div className="mt-0.5 break-all text-[#f4f4f5]">
                        {app.packageName}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-[#71717a]">
                        {copy.platformLabel}
                      </div>
                      <div className="mt-0.5 text-[#f4f4f5]">
                        {app.platform}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-sm">
                  <Link
                    href={`/apps/${app.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f5] px-4 py-2 text-xs font-medium text-[#08080a] transition-transform hover:-translate-y-0.5"
                  >
                    <span>{copy.viewApp}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <Link
                    href={`/apps/${app.slug}/privacy-policy`}
                    className="studio-link text-xs text-[#a1a1aa] hover:text-[#f4f4f5]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.privacyPolicy}</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
