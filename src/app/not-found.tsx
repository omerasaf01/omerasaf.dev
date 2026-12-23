import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      <Navbar />

      <main
        id="main-content"
        className="flex flex-1 items-center justify-center px-5 py-24 sm:px-8"
      >
        <div className="w-full max-w-md rounded-xl border border-white/[0.08] bg-[#111114]/80 p-8 text-center">
          <p className="font-mono text-xs tracking-[0.18em] text-[#a1a1aa] uppercase">
            404
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#f4f4f5]">
            Sayfa bulunamadı.
          </h1>
          <p className="mt-2 text-sm text-[#a1a1aa]">
            Aradığınız sayfa taşınmış, silinmiş veya mevcut olmayabilir.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-[#f4f4f5] px-4 py-2 text-xs font-medium text-[#08080a] transition-opacity hover:opacity-90"
          >
            Ana Sayfaya Dön
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
