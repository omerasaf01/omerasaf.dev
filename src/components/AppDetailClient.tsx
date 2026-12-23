"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { APPS_COPY, getAppBySlug } from "@/data/apps";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface AppDetailClientProps {
  slug: string;
}

export function AppDetailClient({ slug }: AppDetailClientProps) {
  const { locale } = useLanguage();
  const copy = APPS_COPY[locale];
  const app = getAppBySlug(slug);

  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      <Navbar />

      <main id="main-content" className="flex-1 px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.backToApps}</span>
          </Link>

          <div className="mt-8 border-b border-white/[0.08] pb-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#a1a1aa]">
              <span>{app.platform}</span>
              <span>·</span>
              <span>{app.category[locale]}</span>
              <span>·</span>
              <span className="text-[#f4f4f5]">{app.status[locale]}</span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl">
              {app.name}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a1a1aa]">
              {app.description[locale]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href={`/apps/${app.slug}/privacy-policy`}
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f5] px-5 py-2.5 text-sm font-medium text-[#08080a] transition-transform hover:-translate-y-0.5"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{copy.privacyPolicy}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-b border-white/[0.08] pb-8 font-mono text-xs sm:grid-cols-2 lg:grid-cols-3">
            <div className="min-w-0">
              <div className="text-[#71717a]">{copy.packageLabel}</div>
              <div className="mt-1 break-all text-[#f4f4f5]">{app.packageName}</div>
            </div>
            <div className="min-w-0">
              <div className="text-[#71717a]">{copy.platformLabel}</div>
              <div className="mt-1 text-[#f4f4f5]">{app.platform}</div>
            </div>
            <div className="min-w-0 sm:col-span-2 lg:col-span-1">
              <div className="text-[#71717a]">Contact</div>
              <a
                href={`mailto:${app.contactEmail}`}
                className="studio-link mt-1 break-all text-[#f4f4f5]"
              >
                {app.contactEmail}
              </a>
            </div>
          </div>

          <section className="mt-10">
            <h2 className="text-xl font-medium text-[#f4f4f5]">
              {copy.highlightsTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#d4d4d8]">
              {app.highlights[locale].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a1a1aa]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
