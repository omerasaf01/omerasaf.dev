import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://omerasaf.dev",
      lastModified: new Date("2026-12-03T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://omerasaf.dev/books",
      lastModified: new Date("2026-12-03T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
