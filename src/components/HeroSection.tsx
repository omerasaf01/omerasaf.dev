"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { content } = useLanguage();
  const { profile, hero } = content;
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    if (!section || !inner) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-fade", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.to(inner, {
        scale: 0.95,
        yPercent: -6,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[calc(100svh-4rem)] items-center border-b border-white/[0.07] px-5 py-14 sm:px-8 sm:py-20"
    >
      <div
        ref={innerRef}
        className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-14"
      >
        <div className="max-w-3xl">
          <p className="hero-fade font-mono text-xs text-[#a1a1aa]">
            {profile.role} · {profile.location}
          </p>

          <h1 className="hero-fade mt-5 text-[clamp(2.15rem,7.5vw,5.75rem)] font-semibold tracking-[-0.035em] leading-[0.98] text-[#f4f4f5]">
            {profile.name}
          </h1>

          <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-[#a1a1aa] sm:text-xl">
            {profile.tagline}
          </p>

          <p className="hero-fade mt-4 max-w-xl text-sm leading-relaxed text-[#71717a] sm:text-base">
            {profile.bio}
          </p>

          <div className="hero-fade mt-9 flex flex-wrap items-center gap-x-5 gap-y-3.5 text-sm sm:gap-6">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f5] px-5 py-2.5 font-medium text-[#08080a] transition-transform hover:-translate-y-0.5"
            >
              <span>{hero.ctaPrimary}</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-link text-[#d4d4d8] hover:text-[#f4f4f5]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-link text-[#d4d4d8] hover:text-[#f4f4f5]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="studio-link text-[#a1a1aa] hover:text-[#f4f4f5]"
            >
              <span>{hero.ctaSecondary}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
