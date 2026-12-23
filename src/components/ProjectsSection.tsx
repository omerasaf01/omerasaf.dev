"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Star } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";
import type { GithubRepo } from "@/lib/github";
import { sanitizeExternalUrl } from "@/lib/security";

gsap.registerPlugin(ScrollTrigger);

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  Python: "#3572A5",
  "C#": "#178600",
  Rust: "#dea584",
  Kotlin: "#A97BFF",
  JavaScript: "#f1e05a",
  PHP: "#4F5D95",
  HTML: "#e34c26",
  Lua: "#000080",
};

interface ProjectsSectionProps {
  repos: GithubRepo[];
}

export function ProjectsSection({ repos }: ProjectsSectionProps) {
  const { content, locale } = useLanguage();
  const { projects, profile } = content;

  const sectionRef = useRef<HTMLElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);

  const [selectedLang, setSelectedLang] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([lang]) => lang);
  }, [repos]);

  const visibleRepos = useMemo(() => {
    const byLang =
      selectedLang === "all"
        ? repos
        : repos.filter((r) => r.language === selectedLang);

    if (showAll || selectedLang !== "all") {
      return byLang;
    }

    const featured = byLang.filter((r) => r.isFeatured);
    return featured.length >= 6 ? featured.slice(0, 10) : byLang.slice(0, 10);
  }, [repos, selectedLang, showAll]);

  const leftRepos = visibleRepos.filter((_, idx) => idx % 2 === 0);
  const rightRepos = visibleRepos.filter((_, idx) => idx % 2 === 1);

  useEffect(() => {
    const section = sectionRef.current;
    const leftCol = leftColRef.current;
    const rightCol = rightColRef.current;
    if (!section || !leftCol || !rightCol) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          leftCol,
          { y: 18 },
          {
            y: -26,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );

        gsap.fromTo(
          rightCol,
          { y: -18 },
          {
            y: 34,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [visibleRepos.length, selectedLang, showAll]);

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
        year: "numeric",
        month: "short",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 7);
    }
  };

  const renderCard = (repo: GithubRepo) => {
    const langColor = repo.language
      ? LANGUAGE_COLORS[repo.language] ?? "#a1a1aa"
      : "#71717a";
    const safeHomepage = sanitizeExternalUrl(repo.homepage);

    return (
      <article
        key={repo.id}
        className="group min-w-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#111114]/80 p-5 transition-colors duration-200 hover:border-white/[0.2] hover:bg-[#141418] sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-medium tracking-tight text-[#f4f4f5]">
              {repo.name}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono text-xs text-[#a1a1aa]">
              {repo.language && (
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: langColor }}
                  />
                  <span>{repo.language}</span>
                </span>
              )}
              {repo.stars > 0 && (
                <span className="inline-flex items-center gap-1 text-[#d4d4d8]">
                  <Star className="h-3 w-3" aria-hidden="true" />
                  <span>{repo.stars}</span>
                </span>
              )}
              <span className="text-[#71717a]">
                {projects.updatedLabel}: {formatDate(repo.pushedAt)}
              </span>
            </div>
          </div>

          <a
            href={repo.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${repo.name} ${projects.viewOnGithub}`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/[0.1] text-[#a1a1aa] transition-colors group-hover:border-white/[0.25] group-hover:text-[#f4f4f5]"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-4 break-words text-sm leading-relaxed text-[#a1a1aa]">
          {repo.description ?? projects.noDescription}
        </p>

        {(repo.topics.length > 0 || safeHomepage) && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {repo.topics.slice(0, 4).map((topic) => (
              <span
                key={topic}
                className="rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa]"
              >
                {topic}
              </span>
            ))}
            {safeHomepage && (
              <a
                href={safeHomepage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-white/[0.16] px-2 py-0.5 font-mono text-[11px] text-[#f4f4f5] transition-colors hover:bg-[#f4f4f5] hover:text-[#08080a]"
              >
                <span>{projects.liveDemo}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative border-b border-white/[0.07] px-5 py-16 sm:px-8 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
              {projects.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
              {projects.subtitle}
            </p>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="studio-link w-fit text-sm text-[#d4d4d8] hover:text-[#f4f4f5]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>@omerasaf01 ({repos.length})</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Language filter bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-white/[0.08] py-3.5">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSelectedLang("all")}
              aria-pressed={selectedLang === "all"}
              className={`rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                selectedLang === "all"
                  ? "bg-[#f4f4f5] font-medium text-[#08080a]"
                  : "text-[#a1a1aa] hover:text-[#f4f4f5]"
              }`}
            >
              {projects.allLanguages}
            </button>
            {languages.map((lang) => {
              const active = selectedLang === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLang(lang)}
                  aria-pressed={active}
                  className={`rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                    active
                      ? "bg-[#f4f4f5] font-medium text-[#08080a]"
                      : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>

          {selectedLang === "all" && repos.length > 10 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="font-mono text-xs text-[#a1a1aa] underline-offset-4 hover:text-[#f4f4f5] hover:underline"
            >
              {showAll
                ? projects.showCurated
                : `${projects.showAll} (${repos.length})`}
            </button>
          )}
        </div>

        {/* Dual-column asymmetric parallax grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-start">
          <div ref={leftColRef} className="min-w-0 space-y-6">
            {leftRepos.map(renderCard)}
          </div>
          <div ref={rightColRef} className="min-w-0 space-y-6 md:pt-12">
            {rightRepos.map(renderCard)}
          </div>
        </div>
      </div>
    </section>
  );
}
