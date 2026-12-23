import type { Metadata } from "next";
import { getPublishedArticles } from "@/lib/articles";
import { ArticlesListClient } from "@/components/ArticlesListClient";
import { safeJsonLd } from "@/lib/security";

export const revalidate = 300;

const SITE_URL = "https://omerasaf.dev";

export const metadata: Metadata = {
  title: "Bilimsel Makaleler",
  description:
    "Ömer Asaf Karasu tarafından yazılım mimarisi, yapay zeka, dağıtık sistemler ve bilgisayar bilimleri üzerine yazılan bilimsel makaleler ve araştırma notları.",
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/articles`,
    title: "Bilimsel Makaleler | Ömer Asaf Karasu",
    description:
      "Yazılım mimarisi, yapay zeka ve bilgisayar bilimleri üzerine bilimsel makaleler.",
  },
};

export default async function ArticlesPage() {
  const articles = await getPublishedArticles();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: `${SITE_URL}/articles`,
    name: "Bilimsel Makaleler — Ömer Asaf Karasu",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: articles.length,
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/articles/${article.slug}`,
        name: article.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <ArticlesListClient articles={articles} />
    </>
  );
}
