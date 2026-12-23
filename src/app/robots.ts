import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/articles", "/llms.txt"],
        disallow: ["/admin"],
      },
    ],
    sitemap: "https://omerasaf.dev/sitemap.xml",
    host: "https://omerasaf.dev",
  };
}
