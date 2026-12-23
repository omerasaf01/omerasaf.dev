"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { CertificateCategory } from "@/data/portfolio";

const FILTER_ORDER: CertificateCategory[] = [
  "all",
  "backend",
  "ai",
  "frontend",
  "devops",
  "language",
];

export function EducationCertificatesSection() {
  const { content } = useLanguage();
  const { education } = content;
  const [selectedCategory, setSelectedCategory] =
    useState<CertificateCategory>("all");
  const [expanded, setExpanded] = useState(false);

  const filteredCertificates =
    selectedCategory === "all"
      ? education.certificates
      : education.certificates.filter(
          (cert) => cert.category === selectedCategory
        );

  const visibleCertificates =
    selectedCategory === "all" && !expanded
      ? filteredCertificates.slice(0, 6)
      : filteredCertificates;

  return (
    <section
      id="education"
      className="relative border-b border-white/[0.07] px-5 py-16 sm:px-8 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
          {education.title}
        </h2>

        {/* Education */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {education.items.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-white/[0.08] bg-[#111114]/75 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#a1a1aa]">
                <span>{item.period}</span>
                <span>{item.location}</span>
              </div>
              <h3 className="mt-3 text-lg font-medium text-[#f4f4f5]">
                {item.institution}
              </h3>
              <p className="mt-1 text-sm text-[#d4d4d8]">{item.degree}</p>
              {item.note && (
                <p className="mt-2 font-mono text-xs text-[#71717a]">
                  {item.note}
                </p>
              )}
            </article>
          ))}
        </div>

        {/* Certificates */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 pb-5 sm:flex-row sm:items-center">
            <h3 className="text-xl font-medium text-[#f4f4f5]">
              {education.certificatesTitle} ({education.certificates.length})
            </h3>

            <div className="flex flex-wrap gap-2">
              {FILTER_ORDER.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                      active
                        ? "bg-[#f4f4f5] font-medium text-[#08080a]"
                        : "border border-white/[0.08] text-[#a1a1aa] hover:text-[#f4f4f5]"
                    }`}
                  >
                    {education.filterLabels[category]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {visibleCertificates.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <h4 className="min-w-0 break-words text-sm font-medium text-[#f4f4f5]">
                  {cert.title}
                </h4>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#a1a1aa] sm:shrink-0">
                  <span>{cert.issuer}</span>
                  <span className="text-[#71717a]">{cert.date}</span>
                </div>
              </article>
            ))}
          </div>

          {selectedCategory === "all" && filteredCertificates.length > 6 && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-5 font-mono text-xs text-[#a1a1aa] underline-offset-4 hover:text-[#f4f4f5] hover:underline"
            >
              {expanded
                ? education.showFewerCerts
                : `${education.showAllCerts} (${filteredCertificates.length})`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
