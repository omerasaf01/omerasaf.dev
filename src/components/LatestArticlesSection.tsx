"use client";

import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Article } from "@/types/article";

interface LatestArticlesSectionProps {
  articles: Article[];
}

export function LatestArticlesSection({ articles }: LatestArticlesSectionProps) {
  const { locale } = useLanguage();
  const isTr = locale === "tr";

  const formatDate = (iso: string | null) => {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat(isTr ? "tr-TR" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <section
      id="articles"
      className="relative border-b border-white/[0.07] px-5 py-16 sm:px-8 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
              {isTr ? "Son Makaleler" : "Latest Articles"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
              {isTr
                ? "Yazılım mimarisi, yapay zeka ve bilgisayar bilimleri üzerine son bilimsel yazılar."
                : "Recent scientific papers and research notes on software architecture, AI, and computer science."}
            </p>
          </div>

          <Link
            href="/articles"
            className="studio-link w-fit text-sm text-[#d4d4d8] hover:text-[#f4f4f5]"
          >
            <span>{isTr ? "Tüm Makaleler" : "All Articles"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {articles.length === 0 ? (
          <div className="mt-10 rounded-xl border border-white/[0.08] bg-[#111114]/60 p-8 text-sm text-[#a1a1aa]">
            <p>
              {isTr
                ? "Henüz yayınlanmış makale bulunmuyor. Yakında yeni bilimsel makaleler burada yayınlanacaktır."
                : "No published articles yet. New scientific articles will be published here soon."}
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <article
                key={article.id}
                className="group flex min-w-0 flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114]/80 p-5 transition-colors duration-200 hover:border-white/[0.2] hover:bg-[#141418] sm:p-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[#a1a1aa]">
                    {article.publishedAt && (
                      <time dateTime={article.publishedAt}>
                        {formatDate(article.publishedAt)}
                      </time>
                    )}
                    <span className="inline-flex items-center gap-1 text-[#71717a]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {article.readingTimeMinutes}{" "}
                      {isTr ? "dk" : "min"}
                    </span>
                  </div>

                  {article.journal && (
                    <div className="mt-2.5 inline-block max-w-full truncate rounded border border-white/[0.12] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#d4d4d8]">
                      {article.journal}
                    </div>
                  )}

                  <Link
                    href={`/articles/${article.slug}`}
                    className="mt-3 block"
                  >
                    <h3 className="break-words text-lg font-medium leading-snug tracking-tight text-[#f4f4f5] group-hover:text-white">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="mt-3 line-clamp-3 break-words text-sm leading-relaxed text-[#a1a1aa]">
                    {article.abstract}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/[0.08] px-2 py-0.5 font-mono text-[10px] text-[#a1a1aa]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/articles/${article.slug}`}
                    aria-label={article.title}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.1] text-[#a1a1aa] transition-colors group-hover:border-white/[0.25] group-hover:text-[#f4f4f5]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
