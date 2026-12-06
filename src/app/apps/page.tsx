import type { Metadata } from "next";
import { AppsPageClient } from "@/components/AppsPageClient";

const SITE_URL = "https://omerasaf.dev";

export const metadata: Metadata = {
  title: "Uygulamalar",
  description:
    "Ömer Asaf Karasu tarafından geliştirilip yayınlanan uygulamalar ve gizlilik politikaları.",
  alternates: {
    canonical: "/apps",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/apps`,
    title: "Uygulamalar | Ömer Asaf Karasu",
    description:
      "Yayınlanan mobil ve masaüstü uygulamalar ile gizlilik politikaları.",
  },
};

export default function AppsPage() {
  return <AppsPageClient />;
}
