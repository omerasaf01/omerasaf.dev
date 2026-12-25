import type { Metadata } from "next";
import { AppPrivacyClient } from "@/components/AppPrivacyClient";

const SITE_URL = "https://omerasaf.dev";

export const metadata: Metadata = {
  title: "DragonDoro — Gizlilik Politikası / Privacy Policy",
  description:
    "DragonDoro (dev.omerasaf.dragondoro) resmi gizlilik politikası.",
  alternates: {
    canonical: "/apps/dragondoro/privacy-policy",
  },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/apps/dragondoro/privacy-policy`,
    title: "DragonDoro — Gizlilik Politikası / Privacy Policy",
    description:
      "DragonDoro (dev.omerasaf.dragondoro) için resmi gizlilik politikası.",
  },
};

export default function DragonDoroPrivacyPolicyPage() {
  return <AppPrivacyClient slug="dragondoro" />;
}
