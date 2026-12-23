"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ContactSection() {
  const { content } = useLanguage();
  const { contact, profile } = content;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="relative px-5 py-16 sm:px-8 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            {contact.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            {contact.subtitle}
          </p>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-y border-white/[0.08] py-7 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="font-mono text-xs text-[#71717a]">
              {contact.emailLabel}
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="studio-link mt-1 break-all text-base font-medium text-[#f4f4f5] sm:text-2xl lg:text-3xl"
            >
              {profile.email}
            </a>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/[0.14] px-4 py-2 font-mono text-xs text-[#f4f4f5] transition-colors hover:bg-[#f4f4f5] hover:text-[#08080a]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{contact.copiedEmail}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{contact.copyEmail}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div>
            <div className="font-mono text-xs text-[#71717a]">
              {contact.locationLabel}
            </div>
            <div className="mt-1 text-sm text-[#d4d4d8]">
              {profile.location}
            </div>
          </div>

          <div>
            <div className="font-mono text-xs text-[#71717a]">GitHub</div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-link mt-1 text-sm text-[#d4d4d8] hover:text-[#f4f4f5]"
            >
              <span>github.com/omerasaf01</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div>
            <div className="font-mono text-xs text-[#71717a]">LinkedIn</div>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-link mt-1 text-sm text-[#d4d4d8] hover:text-[#f4f4f5]"
            >
              <span>linkedin.com/in/omerasaf</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
