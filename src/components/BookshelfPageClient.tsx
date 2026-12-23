"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  BOOKS,
  BOOKSHELF_COPY,
  packBooksIntoShelves,
  type BookCategory,
} from "@/data/books";
import { DynamicBookshelfScene3D } from "@/components/three/ThreeCanvasWrappers";

const CATEGORY_ORDER: BookCategory[] = [
  "all",
  "startup",
  "tech",
  "science",
  "history",
  "philosophy",
  "literature",
];

export function BookshelfPageClient() {
  const { locale, setLocale } = useLanguage();
  const copy = BOOKSHELF_COPY[locale];

  const [activeCategory, setActiveCategory] = useState<BookCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [hoveredBookId, setHoveredBookId] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<BookCategory, number> = {
      all: BOOKS.length,
      startup: 0,
      tech: 0,
      science: 0,
      history: 0,
      philosophy: 0,
      literature: 0,
    };
    for (const book of BOOKS) {
      counts[book.category] += 1;
    }
    return counts;
  }, []);

  const filteredBooks = useMemo(() => {
    const byCat =
      activeCategory === "all"
        ? BOOKS
        : BOOKS.filter((b) => b.category === activeCategory);
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    if (!q) return byCat;
    return byCat.filter(
      (b) =>
        b.title.toLocaleLowerCase("tr-TR").includes(q) ||
        b.author.toLocaleLowerCase("tr-TR").includes(q)
    );
  }, [activeCategory, searchQuery]);

  const shelfCount = useMemo(
    () => packBooksIntoShelves(filteredBooks).length,
    [filteredBooks]
  );

  const scrollSpacerHeight = Math.max(100, shelfCount * 38 + 46);

  const selectedBook = useMemo(
    () => BOOKS.find((b) => b.id === selectedBookId) ?? null,
    [selectedBookId]
  );

  const hoveredBook = useMemo(
    () => BOOKS.find((b) => b.id === hoveredBookId) ?? null,
    [hoveredBookId]
  );

  const handleCategoryChange = (nextCategory: BookCategory) => {
    setActiveCategory(nextCategory);
    setSelectedBookId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stepBook = (dir: -1 | 1) => {
    if (filteredBooks.length === 0) return;
    if (!selectedBookId) {
      setSelectedBookId(filteredBooks[0].id);
      return;
    }
    const idx = filteredBooks.findIndex((b) => b.id === selectedBookId);
    const currentIdx = idx === -1 ? 0 : idx;
    const nextIdx =
      (currentIdx + dir + filteredBooks.length) % filteredBooks.length;
    setSelectedBookId(filteredBooks[nextIdx].id);
  };

  useEffect(() => {
    if (!selectedBookId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedBookId(null);
      } else if (event.key === "ArrowLeft") {
        const idx = filteredBooks.findIndex((b) => b.id === selectedBookId);
        if (filteredBooks.length > 0) {
          const next =
            (Math.max(idx, 0) - 1 + filteredBooks.length) %
            filteredBooks.length;
          setSelectedBookId(filteredBooks[next].id);
        }
      } else if (event.key === "ArrowRight") {
        const idx = filteredBooks.findIndex((b) => b.id === selectedBookId);
        if (filteredBooks.length > 0) {
          const next = (Math.max(idx, 0) + 1) % filteredBooks.length;
          setSelectedBookId(filteredBooks[next].id);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedBookId, filteredBooks]);

  return (
    <div className="relative min-h-screen text-[#f4f4f5]">
      {/* Fixed full-viewport 3D Wooden Bookcase */}
      <DynamicBookshelfScene3D
        allBooks={BOOKS}
        filteredBooks={filteredBooks}
        selectedBookId={selectedBookId}
        onSelectBook={setSelectedBookId}
        onHoverBook={setHoveredBookId}
      />

      {/* Minimal Floating Top Controls */}
      <header
        data-ui-overlay="true"
        className="fixed top-2.5 right-2.5 left-2.5 z-30 mx-auto max-w-6xl rounded-xl border border-white/[0.1] bg-[#120d0a]/82 px-3 py-2.5 backdrop-blur-md sm:top-3 sm:right-3 sm:left-3 sm:px-5"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <Link
                href="/"
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-[#d6cec2] transition-colors hover:text-[#f4f4f5]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.backToPortfolio}</span>
              </Link>
              <span className="text-white/20">/</span>
              <h1 className="truncate text-sm font-semibold tracking-tight text-[#f4f4f5]">
                {copy.title}
              </h1>
              <span className="hidden font-mono text-[11px] text-[#9c9286] sm:inline">
                ({filteredBooks.length} {copy.booksCountLabel})
              </span>
            </div>

            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex shrink-0 items-center rounded-md border border-white/[0.1] p-0.5 font-mono text-[11px] sm:hidden"
            >
              <button
                type="button"
                onClick={() => setLocale("tr")}
                aria-pressed={locale === "tr"}
                className={`rounded px-2 py-0.5 transition-colors ${
                  locale === "tr"
                    ? "bg-[#f4f4f5] font-medium text-[#120d0a]"
                    : "text-[#a69d92] hover:text-[#f4f4f5]"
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
                    ? "bg-[#f4f4f5] font-medium text-[#120d0a]"
                    : "text-[#a69d92] hover:text-[#f4f4f5]"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative w-full sm:w-52">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9c9286]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedBookId(null);
                }}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                className="w-full rounded-md border border-white/[0.1] bg-black/35 py-1.5 pr-2.5 pl-8 text-xs text-[#f4f4f5] placeholder:text-[#8c8378] focus:border-white/[0.28] focus:outline-none"
              />
            </div>

            <div
              role="group"
              aria-label="Language switch"
              className="hidden shrink-0 items-center rounded-md border border-white/[0.1] p-0.5 font-mono text-[11px] sm:inline-flex"
            >
              <button
                type="button"
                onClick={() => setLocale("tr")}
                aria-pressed={locale === "tr"}
                className={`rounded px-2 py-0.5 transition-colors ${
                  locale === "tr"
                    ? "bg-[#f4f4f5] font-medium text-[#120d0a]"
                    : "text-[#a69d92] hover:text-[#f4f4f5]"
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
                    ? "bg-[#f4f4f5] font-medium text-[#120d0a]"
                    : "text-[#a69d92] hover:text-[#f4f4f5]"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        <nav
          aria-label="Book categories"
          className="no-scrollbar mt-2 flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:mt-2.5"
        >
          {CATEGORY_ORDER.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={active}
                className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? "bg-[#f4f4f5] font-medium text-[#120d0a]"
                    : "border border-white/[0.08] text-[#b8afa4] hover:border-white/[0.2] hover:text-[#f4f4f5]"
                }`}
              >
                {copy.categories[category]} ({categoryCounts[category]})
              </button>
            );
          })}
        </nav>
      </header>

      {/* Empty search message if nothing matches */}
      {filteredBooks.length === 0 && (
        <div
          data-ui-overlay="true"
          className="fixed inset-x-4 top-1/2 z-20 mx-auto max-w-md -translate-y-1/2 rounded-xl border border-white/[0.12] bg-[#120d0a]/90 p-6 text-center backdrop-blur-md"
        >
          <p className="text-sm text-[#d6cec2]">{copy.noMatches}</p>
        </div>
      )}

      {/* Minimal Floating Bottom Status Pill */}
      {!selectedBook && filteredBooks.length > 0 && (
        <div className="pointer-events-none fixed right-3 bottom-3 left-3 z-20 flex justify-center sm:right-4 sm:bottom-4 sm:left-4">
          <div className="max-w-full truncate rounded-full border border-white/[0.1] bg-[#120d0a]/82 px-3.5 py-1.5 text-center font-mono text-[11px] text-[#e5dfd5] backdrop-blur-md sm:px-4 sm:text-xs">
            {hoveredBook
              ? `${hoveredBook.title} — ${hoveredBook.author}`
              : copy.scrollExploreHint}
          </div>
        </div>
      )}

      {/* Floating Selected Book Inspection Panel */}
      {selectedBook && (
        <aside
          data-ui-overlay="true"
          aria-label={selectedBook.title}
          className="fixed right-3 bottom-3 left-3 z-30 max-h-[56dvh] overflow-y-auto rounded-xl border border-white/[0.14] bg-[#140f0c]/92 p-4 backdrop-blur-md sm:p-5 md:top-28 md:right-8 md:bottom-auto md:left-auto md:max-h-[calc(100dvh-8.5rem)] md:w-[350px] md:p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="rounded border border-white/[0.12] px-2 py-0.5 font-mono text-[11px] text-[#c8bfb3]">
              {copy.categories[selectedBook.category]}
            </span>
            <button
              type="button"
              onClick={() => setSelectedBookId(null)}
              aria-label={copy.closeDetail}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.1] text-[#b8afa4] transition-colors hover:text-[#f4f4f5]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#f4f4f5]">
            {selectedBook.title}
          </h2>
          <p className="mt-1 text-sm text-[#c8bfb3]">{selectedBook.author}</p>

          {(selectedBook.yearRead ||
            selectedBook.pages ||
            selectedBook.rating) && (
            <div className="mt-4 grid grid-cols-3 gap-3 border-y border-white/[0.08] py-3 font-mono text-xs">
              {selectedBook.yearRead && (
                <div>
                  <div className="text-[10px] text-[#8c8378]">
                    {copy.yearLabel}
                  </div>
                  <div className="mt-0.5 text-[#f4f4f5]">
                    {selectedBook.yearRead}
                  </div>
                </div>
              )}
              {selectedBook.pages && (
                <div>
                  <div className="text-[10px] text-[#8c8378]">
                    {copy.pagesLabel}
                  </div>
                  <div className="mt-0.5 text-[#f4f4f5]">
                    {selectedBook.pages}
                  </div>
                </div>
              )}
              {selectedBook.rating && (
                <div>
                  <div className="text-[10px] text-[#8c8378]">
                    {copy.ratingLabel}
                  </div>
                  <div className="mt-0.5 text-[#f4f4f5]">
                    {selectedBook.rating}/5
                  </div>
                </div>
              )}
            </div>
          )}

          {selectedBook.note && (
            <div className="mt-4">
              <div className="font-mono text-[10px] text-[#8c8378] uppercase">
                {copy.noteLabel}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#e5dfd5]">
                {selectedBook.note[locale]}
              </p>
            </div>
          )}

          {selectedBook.quote && (
            <blockquote className="mt-4 border-l border-white/[0.2] pl-3 text-xs italic leading-relaxed text-[#c8bfb3]">
              “{selectedBook.quote[locale]}”
            </blockquote>
          )}

          <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4 font-mono text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepBook(-1)}
                className="inline-flex items-center gap-1 rounded border border-white/[0.1] px-2.5 py-1 text-[#e5dfd5] hover:border-white/[0.28]"
              >
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                <span>{copy.prevBook}</span>
              </button>
              <button
                type="button"
                onClick={() => stepBook(1)}
                className="inline-flex items-center gap-1 rounded border border-white/[0.1] px-2.5 py-1 text-[#e5dfd5] hover:border-white/[0.28]"
              >
                <span>{copy.nextBook}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSelectedBookId(null)}
              className="text-[#b8afa4] hover:text-[#f4f4f5]"
            >
              {copy.closeDetail}
            </button>
          </div>
        </aside>
      )}

      {/* Transparent scroll spacer matching the vertical height of the 3D wooden bookcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0"
        style={{ height: `${scrollSpacerHeight}vh` }}
      />

      {/* SEO-indexable semantic catalog for search engines & screen readers */}
      <section className="sr-only" aria-label={copy.title}>
        <p>{copy.subtitle}</p>
        <ul>
          {BOOKS.map((book) => (
            <li key={book.id}>
              {book.title} — {book.author} ({copy.categories[book.category]})
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
