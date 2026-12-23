import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { safeJsonLd } from "@/lib/security";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://omerasaf.dev";

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ömer Asaf Karasu — Backend Developer",
    template: "%s | Ömer Asaf Karasu",
  },
  description:
    "Ömer Asaf Karasu — .NET, Clean Architecture, CQRS, Next.js ve açık kaynak projeler geliştiren Backend Developer portföyü.",
  keywords: [
    "Ömer Asaf Karasu",
    "Backend Developer",
    "Backend Specialist",
    ".NET Developer",
    "C# Developer",
    "Clean Architecture",
    "CQRS",
    "Next.js",
    "Three.js",
    "Ankara",
    "AYESAŞ",
    "Niafix",
    "Hangfire",
    "ASP.NET Core",
  ],
  authors: [{ name: "Ömer Asaf Karasu", url: SITE_URL }],
  creator: "Ömer Asaf Karasu",
  publisher: "Ömer Asaf Karasu",
  category: "technology",
  alternates: {
    canonical: "/",
    languages: {
      "tr-TR": "/",
      "en-US": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: "omerasaf.dev",
    title: "Ömer Asaf Karasu — Backend Developer",
    description:
      ".NET, Clean Architecture, CQRS ve Next.js ile ölçeklenebilir sistemler geliştiren Ömer Asaf Karasu'nun portföyü.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ömer Asaf Karasu — Backend Developer",
    description:
      ".NET, Clean Architecture, CQRS, Next.js ve AI odaklı sistemler geliştiren yazılım geliştirici portföyü.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Ömer Asaf Karasu",
      description:
        "Backend Developer portfolio built with Next.js and Three.js.",
      inLanguage: ["tr-TR", "en-US"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Ömer Asaf Karasu",
      url: SITE_URL,
      email: "mailto:omerasafkarasu06@gmail.com",
      jobTitle: "Backend Developer",
      description:
        "Self-driven backend developer with 2+ years of hands-on experience building production-grade .NET systems, Clean Architecture, CQRS, and Next.js applications.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ankara",
        addressCountry: "TR",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Dokuz Eylül Üniversitesi",
        },
        {
          "@type": "EducationalOrganization",
          name: "Yamantürk Mesleki ve Teknik Anadolu Lisesi",
        },
      ],
      knowsAbout: [
        ".NET",
        "C#",
        "ASP.NET Core",
        "Clean Architecture",
        "CQRS",
        "Next.js",
        "React",
        "TypeScript",
        "Hangfire",
        "Jenkins",
        "Python",
        "Natural Language Processing",
        "LangChain",
      ],
      sameAs: [
        "https://www.linkedin.com/in/omerasaf",
        "https://github.com/omerasaf01",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Ömer Asaf Karasu — Backend Developer",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} ${geistMono.variable} dark h-full`}
    >
      <body className="min-h-full bg-[#08080a] text-[#f4f4f5] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
