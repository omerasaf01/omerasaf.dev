import type { Metadata } from "next";
import { AppPrivacyClient } from "@/components/AppPrivacyClient";

const SITE_URL = "https://omerasaf.dev";

export const metadata: Metadata = {
  title: "Bloxora — Gizlilik Politikası / Privacy Policy",
  description:
    "Bloxora (dev.omerasaf.bloxora) gizlilik politikası: tamamen çevrimdışı çalışan ve hiçbir kişisel veri toplamayan bulmaca oyunu.",
  alternates: {
    canonical: "/apps/bloxora/privacy-policy",
  },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/apps/bloxora/privacy-policy`,
    title: "Bloxora — Gizlilik Politikası / Privacy Policy",
    description:
      "Bloxora (dev.omerasaf.bloxora) için resmi gizlilik politikası.",
  },
};

export default function BloxoraPrivacyPolicyPage() {
  return <AppPrivacyClient slug="bloxora" />;
}
