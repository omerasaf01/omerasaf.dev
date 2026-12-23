"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpenText, Clock, FileText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Article } from "@/types/article";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface ArticlesListClientProps {
  articles: Article[];
}

export function ArticlesListClient({ articles }: ArticlesListClientProps) {
  const { locale } = useLanguage();
  const [selectedTag, setSelectedTag] = useState<string>("all");

  const tags = useMemo(() => {
    const set = new Set<string>();
    for (const art of articles) {
      for (const t of art.tags) {
        set.add(t);
      }
    }
    return Array.from(set).slice(0, 10);
  }, [articles]);

  const filtered = useMemo(() => {
    if (selectedTag === "all") return articles;
    return articles.filter((a) => a.tags.includes(selectedTag));
  }, [articles, selectedTag]);

  const formatDate = (iso: string | null) => {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      <Navbar />

      <main id="main-content" className="flex-1 px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="border-b border-white/[0.08] pb-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-xs text-[#a1a1aa]">
                <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {articles.length}{" "}
                  {locale === "tr" ? "YAYINLANMIŞ MAKALE" : "PUBLISHED ARTICLES"}
                </span>
              </div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl">
                {locale === "tr" ? "Bilimsel Makaleler" : "Scientific Articles"}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                {locale === "tr"
                  ? "Yazılım mimarisi, yapay zeka, dağıtık sistemler ve bilgisayar bilimleri üzerine araştırma notları ve makaleler."
                  : "Research notes and technical papers on software architecture, AI, distributed systems, and computer science."}
              </p>
            </div>
          </div>

          {tags.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedTag("all")}
                aria-pressed={selectedTag === "all"}
                className={`rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                  selectedTag === "all"
                    ? "bg-[#f4f4f5] font-medium text-[#08080a]"
                    : "border border-white/[0.08] text-[#a1a1aa] hover:text-[#f4f4f5]"
                }`}
              >
                {locale === "tr" ? "Tümü" : "All"}
              </button>
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  aria-pressed={selectedTag === tag}
                  className={`rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                    selectedTag === tag
                      ? "bg-[#f4f4f5] font-medium text-[#08080a]"
                      : "border border-white/[0.08] text-[#a1a1aa] hover:text-[#f4f4f5]"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="mt-12 rounded-xl border border-white/[0.08] bg-[#111114]/60 p-10 text-center">
              <FileText
                className="mx-auto h-7 w-7 text-[#71717a]"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm text-[#a1a1aa]">
                {locale === "tr"
                  ? "Henüz yayınlanmış makale bulunmuyor."
                  : "No published articles yet."}
              </p>
            </div>
          ) : (
            <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {filtered.map((article) => (
                <article key={article.id} className="group py-8">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#a1a1aa]">
                    {article.publishedAt && (
                      <time dateTime={article.publishedAt}>
                        {formatDate(article.publishedAt)}
                      </time>
                    )}
                    <span className="inline-flex items-center gap-1 text-[#71717a]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {article.readingTimeMinutes}{" "}
                      {locale === "tr" ? "dk okuma" : "min read"}
                    </span>
                    {article.journal && (
                      <span className="rounded border border-white/[0.12] bg-white/[0.04] px-2 py-0.5 text-[11px] text-[#f4f4f5]">
                        {article.journal}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/articles/${article.slug}`}
                    className="mt-3 block"
                  >
                    <h2 className="inline-flex items-start gap-2 break-words text-xl font-medium tracking-tight text-[#f4f4f5] transition-colors group-hover:text-white sm:text-2xl">
                      <span>{article.title}</span>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-[#71717a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f4f4f5]"
                        aria-hidden="true"
                      />
                    </h2>
                  </Link>

                  <p className="mt-2.5 max-w-3xl break-words text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                    {article.abstract}
                  </p>

                  {article.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
