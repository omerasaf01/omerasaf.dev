"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const { content, locale } = useLanguage();
  const { experience } = content;
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".exp-row");
      items.forEach((row) => {
        gsap.from(row, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: row,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative border-b border-white/[0.07] px-5 py-16 sm:px-8 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            {experience.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            {experience.subtitle}
          </p>
        </div>

        <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {experience.items.map((item) => (
            <article
              key={item.id}
              className="exp-row grid gap-6 py-8 md:grid-cols-12"
            >
              <div className="min-w-0 md:col-span-4">
                <div className="font-mono text-xs text-[#a1a1aa]">
                  {item.period} · {item.duration}
                </div>
                <div className="mt-1.5 text-sm text-[#71717a]">
                  {item.location} · {item.workMode}
                </div>
              </div>

              <div className="min-w-0 md:col-span-8">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-lg font-medium text-[#f4f4f5] sm:text-xl">
                    {item.role}
                  </h3>
                  <span className="text-sm text-[#a1a1aa]">@ {item.company}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-[#d4d4d8]">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#71717a]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.08] bg-white/[0.02] px-2.5 py-0.5 font-mono text-[11px] text-[#a1a1aa]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
