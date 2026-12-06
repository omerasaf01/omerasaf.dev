import type { Locale } from "@/data/portfolio";

export interface PublishedApp {
  slug: string;
  name: string;
  packageName: string;
  platform: string;
  status: Record<Locale, string>;
  category: Record<Locale, string>;
  tagline: Record<Locale, string>;
  description: Record<Locale, string>;
  privacyUpdated: Record<Locale, string>;
  contactEmail: string;
  highlights: Record<Locale, string[]>;
}

export const PUBLISHED_APPS: PublishedApp[] = [
  {
    slug: "bloxora",
    name: "Bloxora",
    packageName: "dev.omerasaf.bloxora",
    platform: "Android",
    status: {
      tr: "Yayınlandı",
      en: "Published",
    },
    category: {
      tr: "Çevrimdışı Bulmaca Oyunu",
      en: "Offline Puzzle Game",
    },
    tagline: {
      tr: "Tamamen çevrimdışı çalışan, reklamsız ve veri toplamayan minimalist blok bulmaca oyunu.",
      en: "A minimalist block puzzle game that runs completely offline with zero data collection.",
    },
    description: {
      tr: "Bloxora, internet bağlantısına ihtiyaç duymadan her yerde oynanabilen, kullanıcı gizliliğini merkeze alan bir bulmaca oyunudur. Hiçbir kişisel veri toplamaz, analiz SDK'sı veya üçüncü taraf izleyici barındırmaz.",
      en: "Bloxora is a privacy-first puzzle game playable anywhere without an internet connection. It collects zero personal data and includes no analytics SDKs or third-party trackers.",
    },
    privacyUpdated: {
      tr: "5 Aralık 2026",
      en: "December 5, 2026",
    },
    contactEmail: "omerasafkarasu06@gmail.com",
    highlights: {
      tr: [
        "Tamamen çevrimdışı (offline) çalışır; internet izni gerektirmez.",
        "Kişisel veri, konum, cihaz kimliği veya kullanım analitiği toplamaz.",
        "Oyun ilerlemesi ve en yüksek skorlar yalnızca cihazınızda yerel olarak saklanır.",
        "Üçüncü taraf reklam ağı veya izleme SDK'sı içermez.",
      ],
      en: [
        "Works 100% offline with no internet connection required.",
        "Collects zero personal data, location, device identifiers, or analytics.",
        "Game progress and high scores are stored locally on your device only.",
        "Contains no third-party ad networks or tracking SDKs.",
      ],
    },
  },
];

export interface AppsCopy {
  title: string;
  subtitle: string;
  packageLabel: string;
  platformLabel: string;
  viewApp: string;
  privacyPolicy: string;
  backToApps: string;
  highlightsTitle: string;
}

export const APPS_COPY: Record<Locale, AppsCopy> = {
  tr: {
    title: "Yayınlanan Uygulamalar",
    subtitle:
      "Geliştirip yayınladığım mobil ve masaüstü uygulamalar, teknik detayları ve gizlilik politikaları.",
    packageLabel: "Paket Adı",
    platformLabel: "Platform",
    viewApp: "Uygulamayı İncele",
    privacyPolicy: "Gizlilik Politikası",
    backToApps: "Tüm Uygulamalar",
    highlightsTitle: "Öne Çıkan Özellikler",
  },
  en: {
    title: "Published Apps",
    subtitle:
      "Mobile and desktop applications I have built and released, along with their technical details and privacy policies.",
    packageLabel: "Package",
    platformLabel: "Platform",
    viewApp: "View App",
    privacyPolicy: "Privacy Policy",
    backToApps: "All Apps",
    highlightsTitle: "Highlights",
  },
};
