import { getPublishedArticles } from "@/lib/articles";

export const revalidate = 300;

const SITE_URL = "https://omerasaf.dev";

export async function GET() {
  const articles = await getPublishedArticles();

  const lines: string[] = [
    "# Ömer Asaf Karasu",
    "",
    "> Backend Developer specializing in .NET, Clean Architecture, CQRS, Next.js, and AI/NLP workflows. Based in Ankara, Turkey.",
    "",
    "## Links",
    `- Portfolio: ${SITE_URL}`,
    `- Articles: ${SITE_URL}/articles`,
    `- Published Apps: ${SITE_URL}/apps`,
    `- Bookshelf: ${SITE_URL}/books`,
    "- GitHub: https://github.com/omerasaf01",
    "- LinkedIn: https://www.linkedin.com/in/omerasaf",
    "- Email: omerasafkarasu06@gmail.com",
    "",
    "## Scientific Articles",
  ];

  if (articles.length === 0) {
    lines.push("- No published articles yet.");
  } else {
    for (const art of articles) {
      const metaParts = [
        art.publishedAt ? art.publishedAt.slice(0, 10) : null,
        art.journal ? `Published in: ${art.journal}` : null,
        art.doi ? `DOI: ${art.doi}` : null,
      ].filter(Boolean);

      lines.push(
        `- [${art.title}](${SITE_URL}/articles/${art.slug})${
          metaParts.length > 0 ? ` (${metaParts.join(" · ")})` : ""
        }: ${art.abstract}`
      );
    }
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
