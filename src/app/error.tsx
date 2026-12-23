"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      <Navbar />

      <main
        id="main-content"
        className="flex flex-1 items-center justify-center px-5 py-24 sm:px-8"
      >
        <div className="w-full max-w-md rounded-xl border border-white/[0.08] bg-[#111114]/80 p-8 text-center">
          <p className="font-mono text-xs tracking-[0.18em] text-[#a1a1aa] uppercase">
            Hata
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#f4f4f5]">
            Bir hata oluştu.
          </h1>
          <p className="mt-2 text-sm text-[#a1a1aa]">
            Beklenmeyen bir sorun meydana geldi. Sayfayı yeniden yüklemeyi
            deneyebilirsiniz.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center rounded-md bg-[#f4f4f5] px-4 py-2 text-xs font-medium text-[#08080a] transition-opacity hover:opacity-90"
            >
              Tekrar Dene
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md border border-white/[0.14] px-4 py-2 text-xs font-medium text-[#f4f4f5] transition-colors hover:bg-white/[0.06]"
            >
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
