"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Clock, Copy } from "lucide-react";
import type { Article } from "@/types/article";
import type { ArticleHeading } from "@/lib/articles";
import { sanitizeExternalUrl } from "@/lib/security";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface ArticleDetailClientProps {
  article: Article;
  headings: ArticleHeading[];
}

export function ArticleDetailClient({
  article,
  headings,
}: ArticleDetailClientProps) {
  const [copiedBib, setCopiedBib] = useState(false);
  const isTr = article.language === "tr";
  const safeJournalUrl = sanitizeExternalUrl(article.journalUrl);

  const formatDate = (iso: string | null) => {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat(isTr ? "tr-TR" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  const year = (article.publishedAt ?? article.updatedAt).slice(0, 4);
  const bibtex = `@article{karasu${year}_${article.slug.replace(/-/g, "_")},
  author = {${article.authorName}},
  title = {${article.title}},
  year = {${year}},${article.journal ? `\n  journal = {${article.journal}},` : ""}${article.doi ? `\n  doi = {${article.doi}},` : ""}
  url = {https://omerasaf.dev/articles/${article.slug}}
}`;

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedBib(true);
      window.setTimeout(() => setCopiedBib(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      <Navbar />

      <main id="main-content" className="flex-1 px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isTr ? "Tüm Makaleler" : "All Articles"}</span>
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Main Scholarly Article */}
            <article className="min-w-0 lg:col-span-8">
              <header className="border-b border-white/[0.08] pb-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#a1a1aa]">
                  <span>{article.authorName}</span>
                  <span>·</span>
                  {article.publishedAt && (
                    <time dateTime={article.publishedAt}>
                      {formatDate(article.publishedAt)}
                    </time>
                  )}
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {article.readingTimeMinutes}{" "}
                    {isTr ? "dk okuma" : "min read"}
                  </span>
                </div>

                <h1 className="mt-4 break-words text-2xl font-semibold tracking-tight leading-[1.15] text-[#f4f4f5] sm:text-4xl lg:text-5xl">
                  {article.title}
                </h1>

                {/* Optional Journal / Platform & DOI */}
                {(article.journal || article.doi) && (
                  <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs">
                    {article.journal && (
                      <span className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-md border border-white/[0.14] bg-[#111114] px-3 py-1 text-[#f4f4f5]">
                        <span className="break-words">
                          {isTr ? "Yayınlandığı Yer:" : "Published in:"}{" "}
                          {article.journal}
                        </span>
                        {safeJournalUrl && (
                          <a
                            href={safeJournalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={article.journal}
                            className="shrink-0 text-[#a1a1aa] hover:text-[#f4f4f5]"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </span>
                    )}
                    {article.doi && (
                      <span className="break-all rounded-md border border-white/[0.08] px-2.5 py-1 text-[#a1a1aa]">
                        DOI: {article.doi}
                      </span>
                    )}
                  </div>
                )}

                {article.tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/[0.08] bg-white/[0.02] px-2.5 py-0.5 font-mono text-[11px] text-[#a1a1aa]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </header>

              {/* GEO Answer-First Abstract Block */}
              <section
                aria-label={isTr ? "Özet" : "Abstract"}
                className="mt-8 rounded-xl border border-white/[0.1] bg-[#111114]/85 p-5 sm:p-6"
              >
                <div className="font-mono text-[11px] tracking-[0.14em] text-[#a1a1aa] uppercase">
                  {isTr ? "Özet / Abstract" : "Abstract"}
                </div>
                <p className="mt-2.5 break-words text-sm leading-relaxed text-[#e4e4e7] sm:text-base">
                  {article.abstract}
                </p>
              </section>

              {/* Mobile / Tablet Collapsible Table of Contents */}
              {headings.length > 0 && (
                <details className="mt-6 rounded-xl border border-white/[0.08] bg-[#111114]/60 p-4 lg:hidden">
                  <summary className="cursor-pointer font-mono text-[11px] tracking-[0.14em] text-[#a1a1aa] uppercase select-none">
                    {isTr ? "İçindekiler" : "Table of Contents"} ({headings.length})
                  </summary>
                  <nav aria-label="Mobile Table of Contents" className="mt-3 space-y-2 border-t border-white/[0.06] pt-3">
                    {headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={`block text-xs leading-snug text-[#a1a1aa] transition-colors hover:text-[#f4f4f5] ${
                          h.level === 3 ? "pl-3 text-[#71717a]" : "font-medium"
                        }`}
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </details>
              )}

              {/* Article Body */}
              <section className="mt-8">
                <MarkdownRenderer content={article.content} />
              </section>

              {/* GEO / Academic Citation Block */}
              <section className="mt-14 border-t border-white/[0.08] pt-8">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-mono text-xs tracking-[0.12em] text-[#a1a1aa] uppercase">
                    {isTr ? "Atıf / BibTeX" : "Cite This Article (BibTeX)"}
                  </h2>
                  <button
                    type="button"
                    onClick={handleCopyBibtex}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] px-3 py-1 font-mono text-xs text-[#d4d4d8] transition-colors hover:border-white/[0.3] hover:text-[#f4f4f5]"
                  >
                    {copiedBib ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isTr ? "Kopyalandı" : "Copied"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isTr ? "Kopyala" : "Copy"}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-3 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#111114] p-4 font-mono text-xs leading-relaxed text-[#a1a1aa]">
                  {bibtex}
                </pre>
              </section>
            </article>

            {/* Sticky Table of Contents */}
            {headings.length > 0 && (
              <aside className="hidden lg:col-span-4 lg:block">
                <div className="sticky top-24 rounded-xl border border-white/[0.08] bg-[#111114]/60 p-5">
                  <div className="font-mono text-[11px] tracking-[0.14em] text-[#a1a1aa] uppercase">
                    {isTr ? "İçindekiler" : "Table of Contents"}
                  </div>
                  <nav aria-label="Table of Contents" className="mt-4 space-y-2">
                    {headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={`block text-xs leading-snug text-[#a1a1aa] transition-colors hover:text-[#f4f4f5] ${
                          h.level === 3 ? "pl-3 text-[#71717a]" : "font-medium"
                        }`}
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </div>
              </aside>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
