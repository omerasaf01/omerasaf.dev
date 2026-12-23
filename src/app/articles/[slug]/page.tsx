import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { extractHeadings, getArticleBySlug } from "@/lib/articles";
import { ArticleDetailClient } from "@/components/ArticleDetailClient";
import {
  isValidArticleSlug,
  safeJsonLd,
  sanitizeExternalUrl,
} from "@/lib/security";

export const revalidate = 300;

const SITE_URL = "https://omerasaf.dev";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isValidArticleSlug(slug)) {
    return {
      title: "Makale Bulunamadı",
      robots: { index: false, follow: false },
    };
  }
  const article = await getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Makale Bulunamadı",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: article.title,
    description: article.abstract,
    keywords: article.tags,
    authors: [{ name: article.authorName, url: SITE_URL }],
    alternates: {
      canonical: `/articles/${article.slug}`,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/articles/${article.slug}`,
      title: article.title,
      description: article.abstract,
      publishedTime: article.publishedAt ?? article.createdAt,
      modifiedTime: article.updatedAt,
      authors: [article.authorName],
      tags: article.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.abstract,
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  if (!isValidArticleSlug(slug)) {
    notFound();
  }
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const headings = extractHeadings(article.content);
  const safeJournalUrl = sanitizeExternalUrl(article.journalUrl);

  const scholarlyJsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: article.title,
    abstract: article.abstract,
    description: article.abstract,
    inLanguage: article.language === "tr" ? "tr-TR" : "en-US",
    datePublished: article.publishedAt ?? article.createdAt,
    dateModified: article.updatedAt,
    keywords: article.tags.join(", "),
    url: `${SITE_URL}/articles/${article.slug}`,
    mainEntityOfPage: `${SITE_URL}/articles/${article.slug}`,
    author: {
      "@type": "Person",
      name: article.authorName,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: article.authorName,
      url: SITE_URL,
    },
    ...(article.journal
      ? {
          isPartOf: {
            "@type": "Periodical",
            name: article.journal,
            ...(safeJournalUrl ? { url: safeJournalUrl } : {}),
          },
        }
      : {}),
    ...(safeJournalUrl ? { sameAs: safeJournalUrl } : {}),
    ...(article.doi ? { identifier: article.doi } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(scholarlyJsonLd) }}
      />
      <ArticleDetailClient article={article} headings={headings} />
    </>
  );
}
