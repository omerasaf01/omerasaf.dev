"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import type { Components } from "react-markdown";
import { slugify } from "@/lib/articles";
import { sanitizeExternalUrl, sanitizeMarkdownHref } from "@/lib/security";

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: React.ReactNode } }).props;
    return extractText(props?.children);
  }
  return "";
}

const components: Components = {
  h1: ({ children }) => (
    <h1 className="mt-10 mb-4 break-words text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
      {children}
    </h1>
  ),
  h2: ({ children }) => {
    const id = slugify(extractText(children));
    return (
      <h2
        id={id}
        className="mt-10 mb-4 scroll-mt-24 break-words border-b border-white/[0.08] pb-2.5 text-xl font-semibold tracking-tight text-[#f4f4f5] sm:mt-12 sm:text-2xl"
      >
        {children}
      </h2>
    );
  },
  h3: ({ children }) => {
    const id = slugify(extractText(children));
    return (
      <h3
        id={id}
        className="mt-8 mb-3 scroll-mt-24 break-words text-base font-medium text-[#f4f4f5] sm:text-lg"
      >
        {children}
      </h3>
    );
  },
  p: ({ children }) => (
    <p className="my-4 break-words text-[15px] leading-[1.78] text-[#d4d4d8] sm:text-[15.5px]">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="my-4 list-disc space-y-2 break-words pl-5 text-[15px] leading-[1.7] text-[#d4d4d8] sm:pl-6 sm:text-[15.5px]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 list-decimal space-y-2 break-words pl-5 text-[15px] leading-[1.7] text-[#d4d4d8] sm:pl-6 sm:text-[15.5px]">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-6 break-words border-l-2 border-white/25 pl-4 text-sm italic leading-relaxed text-[#a1a1aa]">
      {children}
    </blockquote>
  ),
  a: ({ href, children }) => {
    const safeHref = sanitizeMarkdownHref(href);
    if (!safeHref) {
      return <span className="break-words">{children}</span>;
    }
    const isExternal = /^https?:\/\//i.test(safeHref);
    return (
      <a
        href={safeHref}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="break-words text-[#f4f4f5] underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
      >
        {children}
      </a>
    );
  },
  img: ({ src, alt }) => {
    const safeSrc = typeof src === "string" ? sanitizeExternalUrl(src) : null;
    if (!safeSrc) return null;
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={safeSrc}
        alt={alt ?? ""}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="my-6 max-w-full rounded-xl border border-white/[0.08]"
      />
    );
  },
  code: ({ className, children }) => {
    const isBlock = Boolean(className);
    if (isBlock) {
      return (
        <code className={`${className} font-mono text-[13px] leading-relaxed text-[#e4e4e7]`}>
          {children}
        </code>
      );
    }
    return (
      <code className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[13px] text-[#f4f4f5]">
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#111114] p-4 font-mono text-xs sm:text-[13px]">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-white/[0.08]">
      <table className="w-full border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-white/[0.08] bg-[#111114] font-mono text-xs text-[#a1a1aa]">
      {children}
    </thead>
  ),
  th: ({ children }) => <th className="px-4 py-3 font-medium">{children}</th>,
  td: ({ children }) => (
    <td className="border-t border-white/[0.06] px-4 py-3 text-[#d4d4d8]">
      {children}
    </td>
  ),
  hr: () => <hr className="my-10 border-white/[0.08]" />,
};

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="markdown-body min-w-0 break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, { trust: false, strict: "ignore" }]]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
