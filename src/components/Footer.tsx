"use client";

import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { content } = useLanguage();
  const { footer } = content;

  return (
    <footer className="border-t border-white/[0.07] bg-[#08080a] px-5 py-7 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
        <p className="font-mono text-xs text-[#71717a]">
          © 2026 {footer.rights}
        </p>

        <a
          href="#hero"
          className="studio-link font-mono text-xs text-[#a1a1aa] hover:text-[#f4f4f5]"
        >
          <span>{footer.backToTop}</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
