import type { Metadata } from "next";
import { AppDetailClient } from "@/components/AppDetailClient";

const SITE_URL = "https://omerasaf.dev";

export const metadata: Metadata = {
  title: "DragonDoro",
  description:
    "DragonDoro (dev.omerasaf.dragondoro) — Hesap gerektirmeyen, ejderha arkadaşlı sakin Pomodoro odak zamanlayıcısı.",
  alternates: {
    canonical: "/apps/dragondoro",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/apps/dragondoro`,
    title: "DragonDoro | Ömer Asaf Karasu",
    description:
      "Hesap gerektirmeyen, ejderha arkadaşlı sakin Pomodoro odak zamanlayıcısı.",
  },
};

export default function DragonDoroPage() {
  return <AppDetailClient slug="dragondoro" />;
}
