import type { Metadata } from "next";
import { AppDetailClient } from "@/components/AppDetailClient";

const SITE_URL = "https://omerasaf.dev";

export const metadata: Metadata = {
  title: "Bloxora",
  description:
    "Bloxora (dev.omerasaf.bloxora) — Tamamen çevrimdışı çalışan, veri toplamayan minimalist blok bulmaca oyunu.",
  alternates: {
    canonical: "/apps/bloxora",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/apps/bloxora`,
    title: "Bloxora | Ömer Asaf Karasu",
    description:
      "Tamamen çevrimdışı çalışan, reklamsız ve gizlilik odaklı bulmaca oyunu.",
  },
};

export default function BloxoraPage() {
  return <AppDetailClient slug="bloxora" />;
}
