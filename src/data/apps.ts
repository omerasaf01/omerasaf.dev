import type { Locale } from "@/data/portfolio";

export interface PrivacySection {
  heading: string;
  body: string;
  bullets?: string[];
  links?: { label: string; href: string }[];
}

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
    tr: PrivacySection[];
    en: PrivacySection[];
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
  {
    slug: "dragondoro",
    name: "DragonDoro",
    packageName: "dev.omerasaf.dragondoro",
    platform: "Android",
    status: {
      tr: "Yayınlandı",
      en: "Published",
    },
    category: {
      tr: "Pomodoro & Odaklanma",
      en: "Pomodoro & Focus Companion",
    },
    tagline: {
      tr: "Hesap gerektirmeyen, ejderha arkadaşlı sakin Pomodoro odak zamanlayıcısı.",
      en: "A calm Pomodoro focus timer and dragon companion app with no account required.",
    },
    description: {
      tr: "DragonDoro, kullanıcı hesabı veya bulut profili olmadan çalışan bir Pomodoro odak zamanlayıcısı ve ejderha yoldaş uygulamasıdır. İlerlemeniz cihazınızda yerel olarak saklanır; isteğe bağlı JSON yedekleme ve kişiselleştirilmemiş ödüllü reklam desteği sunar.",
      en: "DragonDoro is a calm Pomodoro focus timer and dragon companion mobile app designed to work without user accounts, sign-ups, or remote cloud profiles. Progress stays locally on your device, with optional JSON backup and optional non-personalized rewarded ads.",
    },
    privacyUpdated: {
      tr: "25 Aralık 2026",
      en: "December 25, 2026",
    },
    contactEmail: "omerasafkarasu06@gmail.com",
    highlights: {
      tr: [
        "Hesap kaydı veya uzak sunucu profili olmadan tüm temel özellikler çevrimdışı çalışır.",
        "Odak oturumları, ejderha evrimi ve tercihler yalnızca cihazınızda (AsyncStorage) saklanır.",
        "Ayarlar üzerinden manuel JSON yedek dışa/içe aktarma ve tek tıkla sıfırlama kontrolü sunar.",
        "İsteğe bağlı ödüllü reklamlar Google AdMob üzerinden yalnızca kişiselleştirilmemiş (non-personalized) olarak istenir; mikrofon kaydı yapmaz.",
      ],
      en: [
        "Core timer, calendar, and dragon cave features work offline without accounts or cloud profiles.",
        "Focus logs, dragon progress, and preferences are stored strictly on-device via AsyncStorage.",
        "Includes manual JSON backup export/import and one-tap progress reset directly in Settings.",
        "Optional rewarded ads use Google AdMob with non-personalized ad requests only; zero microphone recording.",
      ],
    },
    privacySections: {
      tr: [
        {
          heading: "1. Genel Bakış",
          body: "DragonDoro, sakin bir Pomodoro odak zamanlayıcısı ve ejderha yoldaş mobil uygulamasıdır. Gizliliğinize saygı duyar ve kullanıcı hesabı, kayıt veya uzak bulut profili gerektirmeden çalışacak şekilde tasarlanmıştır. Bu Gizlilik Politikası; cihazınızda yerel olarak hangi bilgilerin saklandığını, üçüncü taraf reklam hizmetleri tarafından hangi sınırlı teknik verilerin işlenebileceğini, cihaz izinlerinin nasıl kullanıldığını ve verilerinizi nasıl kontrol edip silebileceğinizi açıklar.",
        },
        {
          heading: "2. Toplamadığımız Bilgiler",
          body: "DragonDoro hesap kaydı gerektirmez ve geliştirici tarafından işletilen hiçbir sunucuda aşağıdaki verileri toplamaz, saklamaz veya iletmez:",
          bullets: [
            "Ad, e-posta adresi, telefon numarası veya hesap giriş bilgileri",
            "Kişiler, fotoğraflar, dosyalar, kesin GPS konumu veya sağlık verileri",
            "Mikrofon kayıtları veya ses girişi",
            "Geliştirici tarafından işletilen uzak analitik profilleri veya davranışsal izleme veritabanları",
          ],
        },
        {
          heading: "3. Cihazınızda Yerel Olarak Saklanan Veriler",
          body: "DragonDoro içindeki tüm üretkenlik ve yoldaş ilerlemesi yalnızca cihazınızda yerel uygulama depolamasında (AsyncStorage) saklanır ve siz açıkça dışa aktarmayı seçmedikçe cihazınızdan ayrılmaz:",
          bullets: [
            "Odak ve mola zamanlayıcı durumu, oturum sayıları ve ejderha evrim aşaması ilerlemesi",
            "Günlük odak süresi kayıtları, oturum etiketleri (Study, Work, Reading, Coding, Other) ve seri (streak) geçmişi",
            "Özel ejderha adı, toplanan ejderhalar, jeton bakiyesi ve kilidi açılmış pul renkleri, türler ve temalar",
            "Uygulama tercihleri (zamanlayıcı süreleri, otomatik başlatma ayarları, ortam sesi seçimi/ses düzeyi, bitiş zili ve dil tercihi)",
            "Günlük ödüllü reklam sayacı ve tarihi (yalnızca cihaz üzerinde isteğe bağlı günlük 10 reklam sınırını uygulamak için kullanılır)",
            "Manuel Yedekleme Dışa ve İçe Aktarma: Ayarlar'daki Yedek Dışa Aktar (JSON) özelliğini kullandığınızda JSON metni cihazınızda yerel olarak üretilir ve yalnızca sizin yönlendirmenizle sistem paylaşım menüsüne aktarılır; geliştirici yedeklerinizi almaz, barındırmaz veya erişmez.",
          ],
        },
        {
          heading: "4. Üçüncü Taraf Reklamlar (Google AdMob)",
          body: "DragonDoro, bonus odak jetonu kazanmak için izlemeyi seçebileceğiniz isteğe bağlı ödüllü video reklamlar (günde en fazla 10 adet) sunar. Reklamlar Google AdMob (react-native-google-mobile-ads) tarafından sağlanır. Uygulama yalnızca kişiselleştirilmemiş reklam (requestNonPersonalizedAdsOnly: true) isteyecek şekilde yapılandırılmıştır; ancak AdMob SDK reklam sunumu, sıklık sınırlama, toplu raporlama ve dolandırıcılık/suistimal önleme amacıyla sınırlı teknik verileri otomatik olarak işleyebilir:",
          bullets: [
            "IP adresi (genel/yaklaşık konum tahmini için kullanılabilir)",
            "Cihaz ve uygulama tanımlayıcıları (Android Reklam Kimliği / Advertising ID veya App Set ID gibi)",
            "Cihaz bilgileri (model, işletim sistemi sürümü, ekran boyutu, dil) ve reklam yükleme/gösterim tanı verileri",
          ],
          links: [
            {
              label: "Google Gizlilik Politikası (policies.google.com/privacy)",
              href: "https://policies.google.com/privacy",
            },
            {
              label: "Google İş Ortağı Site ve Uygulamalarından Elde Edilen Veriler",
              href: "https://policies.google.com/technologies/partner-sites",
            },
            {
              label: "Google Reklam Politikaları",
              href: "https://policies.google.com/technologies/ads",
            },
          ],
        },
        {
          heading: "5. Cihaz İzinleri ve Yerel Hizmetler",
          body: "DragonDoro yalnızca temel odak zamanlayıcısı ve isteğe bağlı reklam özellikleri için gereken izinleri talep eder:",
          bullets: [
            "Bildirimler ve Ön Plan Hizmeti (POST_NOTIFICATIONS, FOREGROUND_SERVICE, FOREGROUND_SERVICE_SPECIAL_USE, WAKE_LOCK, VIBRATE): Yalnızca aktif Pomodoro geri sayım bildirimini göstermek, arka planda süreyi doğru sürdürmek ve yerel oturum bitiş uyarıları vermek için kullanılır; uzaktan pazarlama bildirimi gönderilmez.",
            "Ses Oynatma (MODIFY_AUDIO_SETTINGS, arka plan ses oynatma): Yalnızca DragonDoro'nun yerleşik bitiş zilini ve yerel odak seslerini (yağmur, şömine, orman, beyaz gürültü) çalmak için kullanılır. Android/Expo ses bağımlılıkları birleştirilmiş manifestte RECORD_AUDIO bildirebilse de DragonDoro mikrofonunuza kesinlikle erişmez, ses kaydetmez veya ses verisi iletmez.",
            "Ağ Erişimi (INTERNET): Yalnızca mevcut olduğunda isteğe bağlı Google AdMob ödüllü reklamlarını yüklemek için kullanılır; temel zamanlayıcı, takvim ve mağara özellikleri çevrimdışı çalışır.",
          ],
        },
        {
          heading: "6. Veri Saklama, Kontrolleriniz ve Silme",
          body: "Yerel verileriniz ve reklam tercihleriniz üzerinde tam kontrole sahipsiniz:",
          bullets: [
            "Uygulama İçi Silme: Yerel olarak saklanan tüm ilerlemeyi, kayıtları ve tercihleri istediğiniz zaman Settings → Reset progress üzerinden silebilirsiniz.",
            "Cihaz Düzeyinde Silme: Cihaz ayarlarından DragonDoro'nun uygulama depolamasını temizleyerek veya uygulamayı kaldırarak tüm yerel verileri silebilirsiniz.",
            "Reklam Kimliği Kontrolleri: Android veya iOS gizlilik ayarlarından (ör. Android Ayarlar → Gizlilik → Reklamlar) Reklam Kimliğinizi istediğiniz zaman sıfırlayabilir veya sınırlandırabilirsiniz.",
          ],
        },
        {
          heading: "7. Çocukların Gizliliği",
          body: "DragonDoro genel kitleye yönelik bir üretkenlik aracıdır ve 13 yaşın (veya ülkenizdeki geçerli dijital rıza yaşının) altındaki çocuklara yönelik değildir. Çocuklardan bilerek kişisel bilgi toplamayız. Bir çocuğun bize kişisel veri sağladığına inanıyorsanız lütfen aşağıdaki e-posta adresinden bizimle iletişime geçin.",
        },
        {
          heading: "8. Uluslararası ve Bölgesel Gizlilik Hakları (GDPR, KVKK, CCPA/CPRA)",
          body: "Bulunduğunuz bölgeye göre (Avrupa Ekonomik Alanı, Birleşik Krallık, Türkiye 6698 sayılı KVKK ve Kaliforniya CCPA/CPRA dahil) kişisel verilere erişme, düzeltme, silme veya işlemeyi kısıtlama haklarına sahip olabilirsiniz. DragonDoro tüm kullanıcı ilerlemesini yalnızca cihazınızda sakladığı ve harici sunucularda kullanıcı hesabı tutmadığı için yerel verilerinizi doğrudan uygulama içinden dışa aktarabilir veya silebilirsiniz. İsteğe bağlı reklamlarla bağlantılı olarak Google AdMob tarafından işlenen veriler için cihazınızın reklam ayarları ve Google gizlilik kontrolleri üzerinden tercihlerinizi yönetebilirsiniz.",
        },
        {
          heading: "9. Gizlilik Politikasındaki Değişiklikler",
          body: "Bu Gizlilik Politikasını uygulama geliştirmelerini veya yasal gereksinimleri yansıtmak üzere zaman zaman güncelleyebiliriz. Tüm güncellemeler bu sayfanın üst kısmındaki güncellenmiş Son Güncelleme / Effective Date tarihiyle yayınlanır.",
        },
        {
          heading: "10. İletişim",
          body: "DragonDoro ile ilgili gizlilik soruları veya talepleriniz için geliştirici Ömer Asaf'a omerasafkarasu06@gmail.com adresinden ulaşabilirsiniz.",
        },
      ],
      en: [
        {
          heading: "1. Overview",
          body: "DragonDoro (\"we\", \"our\", or \"the App\") is a calm Pomodoro focus timer and dragon companion mobile application. We respect your privacy and designed DragonDoro to work without user accounts, sign-ups, or remote cloud profiles. This Privacy Policy explains what information is stored locally on your device, what limited technical data may be processed by third-party advertising services, how device permissions are used, and how you can control or delete your data.",
        },
        {
          heading: "2. Information We Do Not Collect",
          body: "DragonDoro does not require account registration and does not collect, store, or transmit on any developer-operated server:",
          bullets: [
            "Names, email addresses, phone numbers, or account credentials",
            "Contacts, photos, files, precise GPS location, or health data",
            "Microphone recordings or voice input",
            "Remote analytics profiles or behavioral tracking databases operated by the developer",
          ],
        },
        {
          heading: "3. Data Stored Locally on Your Device",
          body: "All productivity and companion progress in DragonDoro is stored strictly on your device using local application storage (AsyncStorage) and never leaves your device unless you explicitly choose to export it:",
          bullets: [
            "Focus and break timer state, session counts, and evolution stage progress",
            "Daily focus duration logs, session tags (Study, Work, Reading, Coding, Other), and streak history",
            "Custom dragon name, collected dragons, coin balance, and unlocked scale colors, species, and themes",
            "App preferences (timer durations, auto-start settings, ambient sound selection/volume, completion chime toggle, and language preference)",
            "Daily rewarded-ad counter and date (used solely on-device to enforce the optional 10-ad daily reward cap)",
            "Manual Backup Export & Import: DragonDoro includes an optional Export Backup (JSON) and Import from Backup feature in Settings. Exported JSON text is generated locally on your device and passed to your device's native share sheet only at your direction; we do not receive, host, or access your backups.",
          ],
        },
        {
          heading: "4. Third-Party Advertising (Google AdMob)",
          body: "DragonDoro offers optional rewarded video ads (up to 10 per day) that you may choose to watch to earn bonus focus coins. Ads are provided by Google AdMob (react-native-google-mobile-ads). DragonDoro is configured to request non-personalized ads (requestNonPersonalizedAdsOnly: true). Even when requesting non-personalized ads, the Google Mobile Ads SDK may automatically collect and process limited technical and device information for ad delivery, frequency capping, aggregated reporting, and fraud/abuse prevention:",
          bullets: [
            "IP address (which may be used to estimate general/approximate location)",
            "Device and app identifiers (such as Android Advertising ID or App Set ID)",
            "Device information (model, OS version, screen size, language) and app interaction/diagnostics related to ad loading and impressions",
          ],
          links: [
            {
              label: "Google Privacy Policy",
              href: "https://policies.google.com/privacy",
            },
            {
              label: "How Google Uses Information from Sites or Apps That Use Our Services",
              href: "https://policies.google.com/technologies/partner-sites",
            },
            {
              label: "Google Advertising Policies",
              href: "https://policies.google.com/technologies/ads",
            },
          ],
        },
        {
          heading: "5. Device Permissions & Local Services",
          body: "DragonDoro requests only the permissions needed for its core focus timer and optional ad features:",
          bullets: [
            "Notifications & Foreground Service (POST_NOTIFICATIONS, FOREGROUND_SERVICE, FOREGROUND_SERVICE_SPECIAL_USE, WAKE_LOCK, VIBRATE): Used solely to display your active Pomodoro countdown timer notification, keep timer completion accurate in the background, and deliver local session-completion alerts. DragonDoro does not send remote marketing push notifications.",
            "Audio Playback (MODIFY_AUDIO_SETTINGS, background audio playback): Used solely to play DragonDoro's built-in session completion chime and local ambient focus sounds (rain, fireplace, forest, white noise). Although Android/Expo audio dependencies may declare RECORD_AUDIO in merged manifests, DragonDoro does not access your microphone, record audio, or transmit any audio data.",
            "Network Access (INTERNET): Used solely to load optional Google AdMob rewarded advertisements when available. Core timer, calendar, and cave features work offline.",
          ],
        },
        {
          heading: "6. Data Retention, Your Controls, and Deletion",
          body: "You remain in full control of your local progress and device ad settings:",
          bullets: [
            "In-App Deletion: You can erase all locally stored progress, logs, and preferences at any time via Settings → Reset progress.",
            "Device-Level Deletion: You can remove all local data at any time by clearing DragonDoro's app storage in your device settings or uninstalling the App.",
            "Ad Identifier Controls: You can reset or limit your device's Advertising ID at any time in your Android or iOS privacy settings (e.g., Android Settings → Privacy → Ads).",
          ],
        },
        {
          heading: "7. Children's Privacy",
          body: "DragonDoro is a general-audience productivity tool and is not directed to children under the age of 13 (or the applicable age of digital consent in your jurisdiction). We do not knowingly collect personal information from children. If you believe a child has provided personal data to us, please contact us at the email below so we can assist promptly.",
        },
        {
          heading: "8. International & Regional Privacy Rights (GDPR, KVKK, CCPA/CPRA)",
          body: "Depending on your region (including the European Economic Area, the United Kingdom, Türkiye under Law No. 6698 / KVKK, and California under CCPA/CPRA), you may have rights to access, correct, delete, or restrict processing of personal data. Because DragonDoro stores all user progress strictly on your device and does not maintain user accounts on external servers, you already have direct control to export or erase your local data inside the App. For data processed by Google AdMob in connection with optional ads, you may also exercise your choices via your device's ad settings and Google's privacy controls.",
        },
        {
          heading: "9. Changes to This Privacy Policy",
          body: "We may update this Privacy Policy from time to time to reflect app improvements or legal requirements. Any updates will be posted with a revised Effective Date at the top of this page.",
        },
        {
          heading: "10. Contact Us",
          body: "If you have any questions or privacy requests regarding DragonDoro, please contact Developer Ömer Asaf at omerasafkarasu06@gmail.com.",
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
