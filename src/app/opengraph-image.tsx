import { ImageResponse } from "next/og";

export const alt = "Ömer Asaf Karasu — Backend Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const stack = [".NET / C#", "Clean Architecture", "CQRS", "Next.js", "Python"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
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
            width: "100%",
            paddingBottom: "24px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              fontWeight: 500,
              color: "#f4f4f5",
            }}
          >
            omerasaf.dev
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "18px",
              color: "#a1a1aa",
            }}
          >
            Ankara, Türkiye
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "72px",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              color: "#f4f4f5",
            }}
          >
            Ömer Asaf Karasu
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              fontWeight: 400,
              color: "#a1a1aa",
            }}
          >
            Backend Developer — .NET, Next.js & Scalable Systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          {stack.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                fontSize: "18px",
                color: "#d4d4d8",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
