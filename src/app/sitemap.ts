import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/articles";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getPublishedArticles();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: "https://omerasaf.dev",
      lastModified: new Date("2026-12-23T00:00:00Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://omerasaf.dev/articles",
      lastModified: new Date("2026-12-23T00:00:00Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://omerasaf.dev/apps",
      lastModified: new Date("2026-12-25T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://omerasaf.dev/apps/bloxora",
      lastModified: new Date("2026-12-06T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://omerasaf.dev/apps/bloxora/privacy-policy",
      lastModified: new Date("2026-12-06T00:00:00Z"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: "https://omerasaf.dev/apps/lexiclash",
      lastModified: new Date("2026-12-09T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://omerasaf.dev/apps/lexiclash/privacy-policy",
      lastModified: new Date("2026-12-09T00:00:00Z"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: "https://omerasaf.dev/apps/dragondoro",
      lastModified: new Date("2026-12-25T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://omerasaf.dev/apps/dragondoro/privacy-policy",
      lastModified: new Date("2026-12-25T00:00:00Z"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: "https://omerasaf.dev/books",
      lastModified: new Date("2026-12-03T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = articles.map((art) => ({
    url: `https://omerasaf.dev/articles/${art.slug}`,
    lastModified: new Date(art.updatedAt || art.createdAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...articleRoutes];
}
