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
  privacySections: {
    tr: { heading: string; body: string }[];
    en: { heading: string; body: string }[];
  };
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
    privacySections: {
      tr: [
        {
          heading: "1. Genel Bakış",
          body: "Bloxora, tamamen çevrimdışı (offline) çalışan bir bulmaca oyunudur. Kullanıcı gizliliğine saygı duyar ve hiçbir kişisel veriyi toplamaz, saklamaz, işlemez veya üçüncü taraflarla paylaşmaz.",
        },
        {
          heading: "2. Toplanan Veriler ve Yerel Depolama",
          body: "Uygulama; ad, e-posta, konum, cihaz kimliği, IP adresi veya kullanım analitiği dahil olmak üzere hiçbir kişisel veri toplamaz. Oyun ayarları ve en yüksek skor gibi veriler yalnızca kendi cihazınızda yerel olarak saklanır ve hiçbir sunucuya gönderilmez.",
        },
        {
          heading: "3. Üçüncü Taraf Hizmetler ve Reklamlar",
          body: "Bloxora herhangi bir reklam ağı, analitik servisi veya üçüncü taraf izleme SDK'sı içermez ve internet bağlantısı gerektirmez.",
        },
        {
          heading: "4. Çocukların Gizliliği",
          body: "Uygulama hiçbir kullanıcıdan (13 yaş altı çocuklar dahil) kişisel bilgi toplamadığı için tüm yaş grupları için güvenlidir.",
        },
        {
          heading: "5. Değişiklikler ve İletişim",
          body: "Bu gizlilik politikası gerektiğinde güncellenebilir. Sorularınız için omerasafkarasu06@gmail.com adresinden ulaşabilirsiniz.",
        },
      ],
      en: [
        {
          heading: "1. Overview",
          body: "Bloxora is a completely offline puzzle game. It respects your privacy and does not collect, store, process, or share any personal data with third parties.",
        },
        {
          heading: "2. Data Collection & Local Storage",
          body: "The app collects no personal information whatsoever — including name, email, location, device identifiers, IP address, or usage analytics. Game preferences and high scores are stored strictly on your local device and are never transmitted to any server.",
        },
        {
          heading: "3. Third-Party Services & Ads",
          body: "Bloxora contains no advertising networks, analytics tools, or third-party tracking SDKs, and does not require an internet connection.",
        },
        {
          heading: "4. Children's Privacy",
          body: "Because the app collects zero personal data from any user (including children under 13), it is safe for all age groups.",
        },
        {
          heading: "5. Changes & Contact",
          body: "This privacy policy may be updated if needed. For any questions, contact omerasafkarasu06@gmail.com.",
        },
      ],
    },
  },
  {
    slug: "lexiclash",
    name: "LexiClash",
    packageName: "dev.omerasaf.lexiclash",
    platform: "Android",
    status: {
      tr: "Yayınlandı",
      en: "Published",
    },
    category: {
      tr: "Kelime Oyunu",
      en: "Word Game",
    },
    tagline: {
      tr: "Kullanıcı gizliliğini önceleyen, sade ve hızlı kelime oyunu.",
      en: "A fast, focused word game built with user privacy in mind.",
    },
    description: {
      tr: "LexiClash, gereksiz izinler istemeyen, kullanıcı gizliliğine saygılı bir kelime oyunudur. Kişisel verileri toplamaz veya üçüncü taraflarla paylaşmaz.",
      en: "LexiClash is a privacy-respecting word game that avoids unnecessary permissions and does not collect or share personal data with third parties.",
    },
    privacyUpdated: {
      tr: "9 Aralık 2026",
      en: "December 9, 2026",
    },
    contactEmail: "omerasafkarasu06@gmail.com",
    highlights: {
      tr: [
        "Kişisel veri, konum veya cihaz kimliği toplamaz.",
        "Oyun ayarları ve skor ilerlemesi cihazınızda yerel olarak saklanır.",
        "Üçüncü taraf izleme veya veri satışı yapmaz.",
        "Tüm yaş grupları için güvenli, sade oyun deneyimi sunar.",
      ],
      en: [
        "Collects no personal data, location, or device identifiers.",
        "Game settings and score progress are stored locally on your device.",
        "No third-party tracking or data selling.",
        "Safe, clean gameplay experience for all age groups.",
      ],
    },
    privacySections: {
      tr: [
        {
          heading: "1. Genel Bakış",
          body: "LexiClash, kullanıcı gizliliğine saygı duyar ve hiçbir kişisel veriyi toplamaz, saklamaz, işlemez veya üçüncü taraflarla paylaşmaz.",
        },
        {
          heading: "2. Toplanan Veriler ve Yerel Depolama",
          body: "Uygulama; ad, e-posta, konum, cihaz kimliği veya kullanım analitiği gibi kişisel bilgileri toplamaz. Oyun tercihleri ve skorlar yalnızca cihazınızda yerel olarak saklanır.",
        },
        {
          heading: "3. Üçüncü Taraf Hizmetler",
          body: "LexiClash üçüncü taraf reklam ağları veya izleme SDK'ları aracılığıyla kişisel veri toplamaz.",
        },
        {
          heading: "4. Çocukların Gizliliği",
          body: "Uygulama hiçbir kullanıcıdan (13 yaş altı çocuklar dahil) kişisel bilgi toplamadığı için tüm yaş grupları için güvenlidir.",
        },
        {
          heading: "5. Değişiklikler ve İletişim",
          body: "Bu gizlilik politikası gerektiğinde güncellenebilir. Sorularınız için omerasafkarasu06@gmail.com adresinden ulaşabilirsiniz.",
        },
      ],
      en: [
        {
          heading: "1. Overview",
          body: "LexiClash respects your privacy and does not collect, store, process, or share any personal data with third parties.",
        },
        {
          heading: "2. Data Collection & Local Storage",
          body: "The app does not collect personal information such as name, email, location, device identifiers, or usage analytics. Game preferences and scores are stored locally on your device.",
        },
        {
          heading: "3. Third-Party Services",
          body: "LexiClash does not collect personal data through third-party ad networks or tracking SDKs.",
        },
        {
          heading: "4. Children's Privacy",
          body: "Because the app collects zero personal data from any user (including children under 13), it is safe for all age groups.",
        },
        {
          heading: "5. Changes & Contact",
          body: "This privacy policy may be updated if needed. For any questions, contact omerasafkarasu06@gmail.com.",
        },
      ],
    },
  },
];

export function getAppBySlug(slug: string): PublishedApp {
  return PUBLISHED_APPS.find((app) => app.slug === slug) ?? PUBLISHED_APPS[0];
}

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
