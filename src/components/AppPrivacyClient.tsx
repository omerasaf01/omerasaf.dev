"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { APPS_COPY, getAppBySlug, type PrivacySection } from "@/data/apps";
import { sanitizeExternalUrl } from "@/lib/security";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface AppPrivacyClientProps {
  slug: string;
}

function renderPolicySection(sec: PrivacySection) {
  const safeLinks = (sec.links ?? [])
    .map((link) => {
      const href = sanitizeExternalUrl(link.href);
      return href ? { label: link.label, href } : null;
    })
    .filter((item): item is { label: string; href: string } => item !== null);

  return (
    <div key={sec.heading}>
      <h3 className="text-base font-medium text-[#f4f4f5]">{sec.heading}</h3>
      <p className="mt-2 break-words text-sm leading-relaxed text-[#a1a1aa]">
        {sec.body}
      </p>

      {sec.bullets && sec.bullets.length > 0 && (
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#a1a1aa]">
          {sec.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#71717a]"
              />
              <span className="break-words">{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {safeLinks.length > 0 && (
        <ul className="mt-3 space-y-1.5 text-xs font-mono">
          {safeLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-link break-all text-[#d4d4d8] hover:text-[#f4f4f5]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function AppPrivacyClient({ slug }: AppPrivacyClientProps) {
  const { locale } = useLanguage();
  const copy = APPS_COPY[locale];
  const app = getAppBySlug(slug);

  const policyBlocks = [
    {
      title: "Türkçe",
      sections: app.privacySections.tr,
      withDivider: true,
    },
    {
      title: "English",
      sections: app.privacySections.en,
      withDivider: false,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      <Navbar />

      <main id="main-content" className="flex-1 px-5 py-12 sm:px-8 sm:py-20">
        <article className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#a1a1aa]">
            <Link
              href={`/apps/${app.slug}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f4f4f5]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{app.name}</span>
            </Link>
            <span>/</span>
            <Link
              href="/apps"
              className="transition-colors hover:text-[#f4f4f5]"
            >
              {copy.backToApps}
            </Link>
          </div>

          <h1 className="mt-6 break-words text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            {app.name} — Gizlilik Politikası / Privacy Policy
          </h1>

          <div className="mt-6 space-y-2 rounded-xl border border-white/[0.08] bg-[#111114]/80 p-4 font-mono text-xs text-[#a1a1aa] sm:p-5">
            <div>
              <span className="text-[#f4f4f5]">
                Son Güncelleme / Last Updated:
              </span>{" "}
              {app.privacyUpdated.tr} / {app.privacyUpdated.en}
            </div>
            <div>
              <span className="text-[#f4f4f5]">Paket Adı / Package:</span>{" "}
              <code className="break-all rounded bg-white/[0.06] px-1.5 py-0.5 text-[#f4f4f5]">
                {app.packageName}
              </code>
            </div>
            <div>
              <span className="text-[#f4f4f5]">İletişim / Contact:</span>{" "}
              <a
                href={`mailto:${app.contactEmail}`}
                className="studio-link break-all text-[#f4f4f5]"
              >
                {app.contactEmail}
              </a>
            </div>
          </div>

          {policyBlocks.map((block) => (
            <section
              key={block.title}
              className={`mt-12 space-y-6 ${
                block.withDivider ? "border-b border-white/[0.08] pb-12" : ""
              }`}
            >
              <h2 className="border-b border-white/[0.08] pb-2 text-2xl font-semibold text-[#f4f4f5]">
                {block.title}
              </h2>
              {block.sections.map(renderPolicySection)}
            </section>
          ))}
        </article>
      </main>

      <Footer />
    </div>
  );
}
