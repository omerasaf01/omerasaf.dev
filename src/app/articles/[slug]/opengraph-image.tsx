import { ImageResponse } from "next/og";
import { getArticleBySlug } from "@/lib/articles";
import { isValidArticleSlug } from "@/lib/security";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function ArticleOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = isValidArticleSlug(slug) ? await getArticleBySlug(slug) : null;

  const title = article?.title ?? "Bilimsel Makale";
  const subtitle =
    article?.abstract ??
    "Ömer Asaf Karasu — Bilimsel Araştırma ve Teknik Makaleler";
  const journal = article?.journal;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          backgroundColor: "#08080a",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "20px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <div style={{ display: "flex", fontSize: "20px", color: "#a1a1aa" }}>
            omerasaf.dev / articles
          </div>
          {journal && (
            <div
              style={{
                display: "flex",
                fontSize: "18px",
                color: "#f4f4f5",
                padding: "6px 14px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "8px",
              }}
            >
              {journal}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "52px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.12,
              color: "#f4f4f5",
            }}
          >
            {title.slice(0, 90)}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#a1a1aa",
              lineHeight: 1.4,
            }}
          >
            {subtitle.slice(0, 150)}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: "20px",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            fontSize: "20px",
            color: "#d4d4d8",
          }}
        >
          <div style={{ display: "flex" }}>Ömer Asaf Karasu</div>
          <div style={{ display: "flex", color: "#a1a1aa" }}>
            {article?.readingTimeMinutes
              ? `${article.readingTimeMinutes} min read`
              : "Scholarly Article"}
          </div>
        </div>
      </div>
    ),
    size
  );
}
