import type { Metadata } from "next";
import { AppDetailClient } from "@/components/AppDetailClient";

const SITE_URL = "https://omerasaf.dev";

export const metadata: Metadata = {
  title: "LexiClash",
  description:
    "LexiClash (dev.omerasaf.lexiclash) — Kullanıcı gizliliğini önceleyen, sade ve hızlı kelime oyunu.",
  alternates: {
    canonical: "/apps/lexiclash",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/apps/lexiclash`,
    title: "LexiClash | Ömer Asaf Karasu",
    description: "Kullanıcı gizliliğini önceleyen, sade ve hızlı kelime oyunu.",
  },
};

export default function LexiClashPage() {
  return <AppDetailClient slug="lexiclash" />;
}
