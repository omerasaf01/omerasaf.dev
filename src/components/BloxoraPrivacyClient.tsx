"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { APPS_COPY, PUBLISHED_APPS } from "@/data/apps";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function BloxoraPrivacyClient() {
  const { locale } = useLanguage();
  const copy = APPS_COPY[locale];
  const app = PUBLISHED_APPS[0];

  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      <Navbar />

      <main id="main-content" className="flex-1 px-5 py-16 sm:px-8 sm:py-24">
        <article className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#a1a1aa]">
            <Link
              href="/apps/bloxora"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f4f4f5]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{app.name}</span>
            </Link>
            <span>/</span>
            <Link
              href="/apps"
              className="transition-colors hover:text-[#f4f4f5]"
            >
              {copy.backToApps}
            </Link>
          </div>

          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            Bloxora — Gizlilik Politikası / Privacy Policy
          </h1>

          <div className="mt-6 space-y-1.5 rounded-xl border border-white/[0.08] bg-[#111114]/80 p-5 font-mono text-xs text-[#a1a1aa]">
            <div>
              <span className="text-[#f4f4f5]">
                Son Güncelleme / Last Updated:
              </span>{" "}
              5 Aralık 2026 / December 5, 2026
            </div>
            <div>
              <span className="text-[#f4f4f5]">Paket Adı / Package:</span>{" "}
              <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[#f4f4f5]">
                {app.packageName}
              </code>
            </div>
            <div>
              <span className="text-[#f4f4f5]">İletişim / Contact:</span>{" "}
              <a
                href={`mailto:${app.contactEmail}`}
                className="studio-link text-[#f4f4f5]"
              >
                {app.contactEmail}
              </a>
            </div>
          </div>

          {/* Turkish Section */}
          <section className="mt-12 space-y-6 border-b border-white/[0.08] pb-12">
            <h2 className="border-b border-white/[0.08] pb-2 text-2xl font-semibold text-[#f4f4f5]">
              Türkçe
            </h2>

            <div>
              <h3 className="text-base font-medium text-[#f4f4f5]">
                1. Genel Bakış
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                <strong>Bloxora</strong>, tamamen çevrimdışı (offline) çalışan
                bir bulmaca oyunudur. Kullanıcı gizliliğine saygı duyar ve
                hiçbir kişisel veriyi toplamaz, saklamaz, işlemez veya üçüncü
                taraflarla paylaşmaz.
              </p>
            </div>

            <div>
              <h3 className="text-base font-medium text-[#f4f4f5]">
                2. Toplanan Veriler ve Yerel Depolama
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Uygulama; ad, e-posta, konum, cihaz kimliği, IP adresi veya
                kullanım analitiği dahil olmak üzere hiçbir kişisel veri
                toplamaz. Oyun ayarları ve en yüksek skor gibi veriler yalnızca
                kendi cihazınızda yerel olarak saklanır ve hiçbir sunucuya
                gönderilmez.
              </p>
            </div>

            <div>
              <h3 className="text-base font-medium text-[#f4f4f5]">
                3. Üçüncü Taraf Hizmetler ve Reklamlar
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Bloxora herhangi bir reklam ağı, analitik servisi veya üçüncü
                taraf izleme SDK&apos;sı içermez ve internet bağlantısı
                gerektirmez.
              </p>
            </div>

            <div>
              <h3 className="text-base font-medium text-[#f4f4f5]">
                4. Çocukların Gizliliği
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Uygulama hiçbir kullanıcıdan (13 yaş altı çocuklar dahil)
                kişisel bilgi toplamadığı için tüm yaş grupları için güvenlidir.
              </p>
            </div>

            <div>
              <h3 className="text-base font-medium text-[#f4f4f5]">
                5. Değişiklikler ve İletişim
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Bu gizlilik politikası gerektiğinde güncellenebilir. Sorularınız
                için{" "}
                <a
                  href={`mailto:${app.contactEmail}`}
                  className="studio-link text-[#f4f4f5]"
                >
                  {app.contactEmail}
                </a>{" "}
                adresinden ulaşabilirsiniz.
              </p>
            </div>
          </section>

          {/* English Section */}
          <section className="mt-12 space-y-6">
            <h2 className="border-b border-white/[0.08] pb-2 text-2xl font-semibold text-[#f4f4f5]">
              English
            </h2>

            <div>
              <h3 className="text-base font-medium text-[#f4f4f5]">
                1. Overview
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                <strong>Bloxora</strong> is a completely offline puzzle game. It
                respects your privacy and does not collect, store, process, or
                share any personal data with third parties.
              </p>
            </div>

            <div>
              <h3 className="text-base font-medium text-[#f4f4f5]">
                2. Data Collection & Local Storage
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                The app collects no personal information whatsoever — including
                name, email, location, device identifiers, IP address, or usage
                analytics. Game preferences and high scores are stored strictly
                on your local device and are never transmitted to any server.
              </p>
            </div>

            <div>
              <h3 className="text-base font-medium text-[#f4f4f5]">
                3. Third-Party Services & Ads
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Bloxora contains no advertising networks, analytics tools, or
                third-party tracking SDKs, and does not require an internet
                connection.
              </p>
            </div>

            <div>
              <h3 className="text-base font-medium text-[#f4f4f5]">
                4. Children&apos;s Privacy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Because the app collects zero personal data from any user
                (including children under 13), it is safe for all age groups.
              </p>
            </div>

            <div>
              <h3 className="text-base font-medium text-[#f4f4f5]">
                5. Changes & Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                This privacy policy may be updated if needed. For any questions,
                contact{" "}
                <a
                  href={`mailto:${app.contactEmail}`}
                  className="studio-link text-[#f4f4f5]"
                >
                  {app.contactEmail}
                </a>
                .
              </p>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
