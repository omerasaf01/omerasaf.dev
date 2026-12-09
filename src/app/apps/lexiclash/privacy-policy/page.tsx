import type { Metadata } from "next";
import { AppPrivacyClient } from "@/components/AppPrivacyClient";

const SITE_URL = "https://omerasaf.dev";

export const metadata: Metadata = {
  title: "LexiClash — Gizlilik Politikası / Privacy Policy",
  description:
    "LexiClash (dev.omerasaf.lexiclash) resmi gizlilik politikası.",
  alternates: {
    canonical: "/apps/lexiclash/privacy-policy",
  },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/apps/lexiclash/privacy-policy`,
    title: "LexiClash — Gizlilik Politikası / Privacy Policy",
    description: "LexiClash (dev.omerasaf.lexiclash) için resmi gizlilik politikası.",
  },
};

export default function LexiClashPrivacyPolicyPage() {
  return <AppPrivacyClient slug="lexiclash" />;
}
