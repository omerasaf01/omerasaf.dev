import type { Metadata } from "next";
import { BOOKS } from "@/data/books";
import { BookshelfPageClient } from "@/components/BookshelfPageClient";
import { safeJsonLd } from "@/lib/security";

const SITE_URL = "https://omerasaf.dev";

export const metadata: Metadata = {
  title: "Kitaplık",
  description:
    "Ömer Asaf Karasu'nun girişimcilik, yazılım, bilim, tarih, felsefe ve edebiyat kitaplarından oluşan etkileşimli 3D kitaplığı.",
  alternates: {
    canonical: "/books",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/books`,
    title: "Kitaplık | Ömer Asaf Karasu",
    description:
      "Startup, yazılım mühendisliği, bilim, tarih ve edebiyat üzerine kişisel kütüphane.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kitaplık | Ömer Asaf Karasu",
    description:
      "Startup, yazılım mühendisliği, bilim, tarih ve edebiyat üzerine kişisel kütüphane.",
  },
};

const booksJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: `${SITE_URL}/books`,
  name: "Ömer Asaf Karasu — Kitaplık",
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: BOOKS.length,
    itemListElement: BOOKS.map((book, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Book",
        name: book.title,
        author: {
          "@type": "Person",
          name: book.author,
        },
        ...(book.pages ? { numberOfPages: book.pages } : {}),
      },
    })),
  },
};

export default function BooksPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(booksJsonLd) }}
      />
      <BookshelfPageClient />
    </>
  );
}
