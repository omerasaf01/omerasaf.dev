export type Locale = "tr" | "en";

export type SkillCategoryKey = "backend" | "fullstack" | "ai" | "devops";

export type CertificateCategory =
  | "all"
  | "backend"
  | "ai"
  | "frontend"
  | "devops"
  | "language";

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  workMode: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillGroup {
  key: SkillCategoryKey;
  label: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  note?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificateCategory, "all">;
}

export interface PortfolioContent {
  profile: {
    name: string;
    role: string;
    tagline: string;
    bio: string;
    location: string;
    email: string;
    linkedin: string;
    github: string;
    website: string;
    languages: { name: string; level: string }[];
  };
  nav: {
    home: string;
    projects: string;
    articles: string;
    experience: string;
    about: string;
    apps: string;
    books: string;
    contact: string;
    skipToContent: string;
  };
  hero: {
    ctaPrimary: string;
    ctaSecondary: string;
    scrollHint: string;
  };
  projects: {
    title: string;
    subtitle: string;
    allLanguages: string;
    showAll: string;
    showCurated: string;
    viewOnGithub: string;
    liveDemo: string;
    noDescription: string;
    updatedLabel: string;
  };
  experience: {
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  skills: {
    title: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  education: {
    title: string;
    educationTitle: string;
    certificatesTitle: string;
    showAllCerts: string;
    showFewerCerts: string;
    filterLabels: Record<CertificateCategory, string>;
    items: EducationItem[];
    certificates: CertificateItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    copyEmail: string;
    copiedEmail: string;
    emailLabel: string;
    locationLabel: string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
}

export const PORTFOLIO_DATA: Record<Locale, PortfolioContent> = {
  tr: {
    profile: {
      name: "Ömer Asaf Karasu",
      role: "Backend Developer",
      tagline:
        ".NET, Next.js ve AI tabanlı ölçeklenebilir sistemler geliştiren yazılım geliştirici.",
      bio: "Çok katmanlı backend tasarımından DevOps hatlarına ve NLP / LLM iş akışlarına kadar üretim seviyesinde yazılımlar geliştiriyorum. Şu anda Clean Architecture ve CQRS standartlarını uygulayan açık kaynaklı bir e-posta istemcisi üzerinde çalışıyorum.",
      location: "Ankara, Türkiye",
      email: "omerasafkarasu06@gmail.com",
      linkedin: "https://www.linkedin.com/in/omerasaf",
      github: "https://github.com/omerasaf01",
      website: "https://omerasaf.dev",
      languages: [
        { name: "Türkçe", level: "Ana Dil" },
        { name: "İngilizce", level: "Profesyonel Çalışma" },
      ],
    },
    nav: {
      home: "Ana Sayfa",
      projects: "Projeler",
      articles: "Makaleler",
      experience: "Deneyim",
      about: "Hakkında",
      apps: "Uygulamalar",
      books: "Kitaplık",
      contact: "İletişim",
      skipToContent: "Ana içeriğe atla",
    },
    hero: {
      ctaPrimary: "GitHub Projeleri",
      ctaSecondary: "İletişim",
      scrollHint: "Aşağı kaydır",
    },
    projects: {
      title: "GitHub Projeleri",
      subtitle:
        "Doğrudan github.com/omerasaf01 profilimden çekilen açık kaynak depolar ve mühendislik çalışmaları.",
      allLanguages: "Tümü",
      showAll: "Tümünü Göster",
      showCurated: "Öne Çıkanlar",
      viewOnGithub: "GitHub",
      liveDemo: "Canlı",
      noDescription: "Açık kaynak geliştirme deposu — kaynak kodu GitHub üzerinde incelenebilir.",
      updatedLabel: "Güncellendi",
    },
    experience: {
      title: "Deneyim",
      subtitle:
        "Lojistik platformları, teknokent içi BT sistemleri ve girişim ortaklığı boyunca edindiğim üretim tecrübesi.",
      items: [
        {
          id: "flo-group",
          company: "FLO Group",
          role: "Satış Danışmanı",
          period: "Eyl 2026 – Günümüz",
          duration: "4 ay",
          location: "Ankara, Türkiye",
          workMode: "Yerinde",
          summary:
            "Müşteri ihtiyaç analizi, yüksek tempolu ekip koordinasyonu ve çözüm odaklı iletişim süreçleri.",
          highlights: [
            "Doğrudan müşteri iletişimi ile ihtiyaç analizi ve hızlı çözüm sunumu.",
            "Ekip içi operasyonel koordinasyon ve hedef odaklı performans.",
          ],
          technologies: ["Müşteri İlişkileri", "İletişim", "Ekip Çalışması"],
        },
        {
          id: "niafix",
          company: "Niafix",
          role: "Ortak Kurucu (Co-Founder)",
          period: "Kas 2025 – Kas 2026",
          duration: "1 yıl 1 ay",
          location: "Birleşik Krallık",
          workMode: "Uzaktan",
          summary:
            "Birleşik Krallık merkezli girişimde ürün vizyonu, teknik mimari kararları ve yazılım tasarımının yönetilmesi.",
          highlights: [
            "Ürün stratejisi, teknik yol haritası ve mimari kararların alınması.",
            "Uluslararası pazar standartlarında yazılım tasarımı ve operasyon yönetimi.",
          ],
          technologies: ["Ürün Mimarisi", "Yazılım Tasarımı", "Girişimcilik"],
        },
        {
          id: "ayesas",
          company: "AYESAŞ (Aydın Yazılım ve Elektronik Sanayi A.Ş.)",
          role: "BT Stajyeri",
          period: "Eyl 2024 – Haz 2025",
          duration: "10 ay",
          location: "Ankara · ODTÜ Teknokent",
          workMode: "Yerinde",
          summary:
            "BT departmanı tarafından aktif olarak kullanılmaya başlanan uçtan uca envanter takip sisteminin .NET ve Next.js ile geliştirilmesi.",
          highlights: [
            ".NET ve Next.js kullanarak full-stack envanter takip sistemini tasarlayıp canlıya aldı.",
            "Sürdürülebilir ve ölçeklenebilir kod tabanı için çok katmanlı mimari prensiplerini uyguladı.",
            "Gereksinimleri toplamak ve işlevselliği yinelemeli olarak geliştirmek için son kullanıcılarla doğrudan çalıştı.",
          ],
          technologies: [".NET", "Next.js", "Çok Katmanlı Mimari", "REST API"],
        },
        {
          id: "newky",
          company: "Newky",
          role: "Full Stack Developer",
          period: "Şub 2024 – Ağu 2024",
          duration: "7 ay",
          location: "İstanbul, Türkiye",
          workMode: "Uzaktan",
          summary:
            "Önceki stajdaki güçlü .NET temelleri sonrasında davet edilerek eski PHP kod tabanının modern MVC mimarisine dönüştürülmesi.",
          highlights: [
            "Önceki deneyimdeki .NET başarısı sonrası liderlik davetiyle backend ekibine katıldı.",
            "Eski PHP uygulamasının modern framework ve tasarım desenlerine göçünü tasarladı ve uyguladı.",
            "Kod sürdürülebilirliğini artırarak üretim seviyesinde yazılım görevlerini üstlendi.",
          ],
          technologies: [".NET", "Modern MVC", "PHP Migration", "Backend"],
        },
        {
          id: "lojipark",
          company: "Lojipark",
          role: "Full-Stack Developer",
          period: "Ara 2022 – Ara 2023",
          duration: "1 yıl 1 ay",
          location: "İstanbul, Türkiye",
          workMode: "Uzaktan",
          summary:
            "Bir lojistik platformunda 12 ay boyunca .NET backend geliştirici olarak Hangfire ve çok katmanlı mimari üzerinde üretim kodlaması.",
          highlights: [
            "Lojistik platformunda .NET backend geliştirici olarak Hangfire ile iş zamanlama ve çok katmanlı mimari deneyimi kazandı.",
            "Kod kalitesi, kod incelemesi (code review) ve deployment süreçlerinde profesyonel disiplin geliştirdi.",
          ],
          technologies: [".NET (C#)", "Hangfire", "Multi-Tier", "Code Review"],
        },
      ],
    },
    skills: {
      title: "Teknik Yetkinlikler",
      subtitle:
        "Üretim projelerinde aktif kullandığım backend, full-stack, yapay zeka ve DevOps teknolojileri.",
      groups: [
        {
          key: "backend",
          label: "Backend & Mimari",
          description:
            "Clean Architecture, CQRS, çok katmanlı .NET servisleri ve arka plan iş zamanlama.",
          skills: [
            ".NET (C#)",
            "ASP.NET Core",
            "Clean Architecture",
            "CQRS",
            "Multi-Tier Architecture",
            "Hangfire",
            "REST Web API",
          ],
        },
        {
          key: "fullstack",
          label: "Frontend & Web",
          description:
            "SEO odaklı Next.js ve React arayüzleri, TypeScript ve modern durum yönetimi.",
          skills: [
            "Next.js",
            "React",
            "TypeScript",
            "Angular",
            "Redux",
            "Firebase",
            "UI/UX (Adobe XD)",
          ],
        },
        {
          key: "ai",
          label: "Yapay Zeka & NLP",
          description:
            "Python, doğal dil işleme modelleri ve LangChain tabanlı iş akışları.",
          skills: ["Python", "NLP", "spaCy", "LangChain", "FastAPI"],
        },
        {
          key: "devops",
          label: "DevOps & Güvenlik",
          description:
            "CI/CD otomasyonu, uygulama güvenliği ve versiyon kontrol süreçleri.",
          skills: [
            "Jenkins",
            "DevOps Pipelines",
            "Git & GitHub",
            "ASP.NET Core Security",
            "Microsoft 365",
          ],
        },
      ],
    },
    education: {
      title: "Eğitim & Sertifikalar",
      educationTitle: "Eğitim",
      certificatesTitle: "Sertifikalar",
      showAllCerts: "Tümünü Göster",
      showFewerCerts: "Daha Az Göster",
      filterLabels: {
        all: "Tümü",
        backend: "Backend",
        ai: "AI & NLP",
        frontend: "Frontend",
        devops: "DevOps",
        language: "Dil",
      },
      items: [
        {
          id: "deu",
          institution: "Dokuz Eylül Üniversitesi",
          degree: "Önlisans · Bilgisayar Programcılığı",
          period: "Ağu 2026 – Haz 2028",
          location: "Türkiye",
          note: "Beklenen Mezuniyet: 2028",
        },
        {
          id: "yamanturk",
          institution: "Yamantürk Mesleki ve Teknik Anadolu Lisesi",
          degree: "Bilişim Teknolojileri · Yazılım Geliştirme",
          period: "Eyl 2021 – Haz 2025",
          location: "Ankara, Türkiye",
        },
      ],
      certificates: [
        {
          id: "btk-nlp-intro",
          title: "Introduction to Natural Language Processing",
          issuer: "BTK Akademi",
          date: "Haz 2025",
          category: "ai",
        },
        {
          id: "teol-english",
          title: "English Upper Intermediate",
          issuer: "TEOL",
          date: "Mar 2025",
          category: "language",
        },
        {
          id: "btk-ai-summit",
          title: "Artificial Intelligence Summit 2024",
          issuer: "BTK Akademi",
          date: "Ara 2024",
          category: "ai",
        },
        {
          id: "udemy-aspnet-sec",
          title: "ASP.NET Core Security",
          issuer: "Udemy",
          date: "Ağu 2024",
          category: "backend",
        },
        {
          id: "miuul-nlp",
          title: "Natural Language Processing",
          issuer: "Miuul",
          date: "May 2024",
          category: "ai",
        },
        {
          id: "udemy-react",
          title: "Hands-on React Development from Scratch: Hooks, Redux & Firebase",
          issuer: "Udemy",
          date: "Ara 2022",
          category: "frontend",
        },
        {
          id: "btk-jenkins",
          title: "DevOps Solutions (Jenkins)",
          issuer: "BTK Akademi",
          date: "Tem 2022",
          category: "devops",
        },
        {
          id: "btk-social-eng",
          title: "Social Engineering and Phishing",
          issuer: "BTK Akademi",
          date: "Haz 2022",
          category: "devops",
        },
        {
          id: "udemy-dotnet-angular",
          title: "Project Development with .NET Core Web API & Angular",
          issuer: "Udemy",
          date: "May 2022",
          category: "backend",
        },
        {
          id: "btk-git",
          title: "Version Control: Git and GitHub",
          issuer: "BTK Akademi",
          date: "May 2022",
          category: "devops",
        },
        {
          id: "btk-adobexd",
          title: "UI/UX Design with Adobe XD",
          issuer: "BTK Akademi",
          date: "May 2022",
          category: "frontend",
        },
      ],
    },
    contact: {
      title: "İletişim",
      subtitle:
        "Backend mimarisi, .NET / Next.js projeleri veya iş birlikleri için e-posta üzerinden ulaşabilirsiniz.",
      copyEmail: "Kopyala",
      copiedEmail: "Kopyalandı",
      emailLabel: "E-posta",
      locationLabel: "Konum",
    },
    footer: {
      rights: "Ömer Asaf Karasu",
      backToTop: "Yukarı",
    },
  },
  en: {
    profile: {
      name: "Ömer Asaf Karasu",
      role: "Backend Developer",
      tagline:
        "Software developer building .NET systems, Next.js interfaces, and AI-powered applications.",
      bio: "Experienced across the backend stack — from multi-layered system design and DevOps pipelines to NLP and LLM workflows. Currently developing an open-source email client applying Clean Architecture and CQRS at production standards.",
      location: "Ankara, Turkey",
      email: "omerasafkarasu06@gmail.com",
      linkedin: "https://www.linkedin.com/in/omerasaf",
      github: "https://github.com/omerasaf01",
      website: "https://omerasaf.dev",
      languages: [
        { name: "Turkish", level: "Native" },
        { name: "English", level: "Professional Working" },
      ],
    },
    nav: {
      home: "Home",
      projects: "Projects",
      articles: "Articles",
      experience: "Experience",
      about: "About",
      apps: "Apps",
      books: "Books",
      contact: "Contact",
      skipToContent: "Skip to main content",
    },
    hero: {
      ctaPrimary: "GitHub Projects",
      ctaSecondary: "Contact",
      scrollHint: "Scroll down",
    },
    projects: {
      title: "GitHub Projects",
      subtitle:
        "Open-source repositories and engineering work synced live from github.com/omerasaf01.",
      allLanguages: "All",
      showAll: "Show All",
      showCurated: "Featured",
      viewOnGithub: "GitHub",
      liveDemo: "Live",
      noDescription: "Open-source repository — source code available on GitHub.",
      updatedLabel: "Updated",
    },
    experience: {
      title: "Experience",
      subtitle:
        "Production engineering across logistics platforms, defense/technopark IT systems, and startup founding.",
      items: [
        {
          id: "flo-group",
          company: "FLO Group",
          role: "Sales Consultant",
          period: "Sep 2026 – Present",
          duration: "4 mos",
          location: "Ankara, Turkey",
          workMode: "On-site",
          summary:
            "Customer needs analysis, fast-paced team coordination, and solution-oriented communication.",
          highlights: [
            "Direct customer consultation and tailored solution delivery.",
            "Team coordination and goal-oriented operational execution.",
          ],
          technologies: ["Client Relations", "Communication", "Teamwork"],
        },
        {
          id: "niafix",
          company: "Niafix",
          role: "Co-Founder",
          period: "Nov 2025 – Nov 2026",
          duration: "1 yr 1 mo",
          location: "United Kingdom",
          workMode: "Remote",
          summary:
            "Co-founded a UK-based venture, driving product vision, technical architecture decisions, and software design.",
          highlights: [
            "Led product strategy, technical roadmap, and architectural decision-making.",
            "Built software design foundations aligned with international market needs.",
          ],
          technologies: ["Product Architecture", "Software Design", "Leadership"],
        },
        {
          id: "ayesas",
          company: "AYESAŞ (Aydın Yazılım ve Elektronik Sanayi A.Ş.)",
          role: "IT Intern",
          period: "Sep 2024 – Jun 2025",
          duration: "10 mos",
          location: "Ankara · METU Teknokent",
          workMode: "On-site",
          summary:
            "Designed and delivered a full-stack inventory tracking system using .NET and Next.js, adopted by the IT department.",
          highlights: [
            "Designed and delivered a full-stack inventory tracking system using .NET and Next.js, adopted by the IT department.",
            "Applied multi-layered architecture principles to structure a maintainable, scalable codebase.",
            "Collaborated directly with end users to gather requirements and iterate on functionality.",
          ],
          technologies: [".NET", "Next.js", "Multi-Layered Architecture", "REST API"],
        },
        {
          id: "newky",
          company: "Newky",
          role: "Full Stack Developer",
          period: "Feb 2024 – Aug 2024",
          duration: "7 mos",
          location: "Istanbul, Turkey",
          workMode: "Remote",
          summary:
            "Invited by leadership after strong .NET fundamentals; modernized a legacy PHP codebase into a structured MVC architecture.",
          highlights: [
            "Invited by leadership to join the backend team after strong performance at a previous internship.",
            "Contributed to migrating a legacy PHP application to modern frameworks and MVC patterns, improving maintainability.",
            "Delivered production-grade software tasks in an agile remote team.",
          ],
          technologies: [".NET", "Modern MVC", "PHP Migration", "Backend"],
        },
        {
          id: "lojipark",
          company: "Lojipark",
          role: "Full-Stack Developer",
          period: "Dec 2022 – Dec 2023",
          duration: "1 yr 1 mo",
          location: "Istanbul, Turkey",
          workMode: "Remote",
          summary:
            "Worked as a .NET backend developer for 12 months on a production logistics platform using Hangfire and multi-tier architecture.",
          highlights: [
            "Worked as a .NET backend developer for 12 months on a logistics platform, gaining experience with Hangfire for job scheduling and multi-tier architecture.",
            "Built strong engineering habits around code quality, code review, and deployment processes.",
          ],
          technologies: [".NET (C#)", "Hangfire", "Multi-Tier", "Code Review"],
        },
      ],
    },
    skills: {
      title: "Technical Stack",
      subtitle:
        "Core backend, full-stack, AI/NLP, and DevOps technologies used in production.",
      groups: [
        {
          key: "backend",
          label: "Backend & Architecture",
          description:
            "Clean Architecture, CQRS, multi-layered .NET services, and background job scheduling.",
          skills: [
            ".NET (C#)",
            "ASP.NET Core",
            "Clean Architecture",
            "CQRS",
            "Multi-Tier Architecture",
            "Hangfire",
            "REST Web API",
          ],
        },
        {
          key: "fullstack",
          label: "Frontend & Web",
          description:
            "SEO-ready Next.js and React applications, TypeScript, and UI/UX engineering.",
          skills: [
            "Next.js",
            "React",
            "TypeScript",
            "Angular",
            "Redux",
            "Firebase",
            "UI/UX (Adobe XD)",
          ],
        },
        {
          key: "ai",
          label: "AI & NLP",
          description:
            "Python tooling, natural language processing pipelines, and LangChain workflows.",
          skills: ["Python", "NLP", "spaCy", "LangChain", "FastAPI"],
        },
        {
          key: "devops",
          label: "DevOps & Security",
          description:
            "CI/CD pipelines, ASP.NET Core security hardening, and version control.",
          skills: [
            "Jenkins",
            "DevOps Pipelines",
            "Git & GitHub",
            "ASP.NET Core Security",
            "Microsoft 365",
          ],
        },
      ],
    },
    education: {
      title: "Education & Certifications",
      educationTitle: "Education",
      certificatesTitle: "Certifications",
      showAllCerts: "Show All",
      showFewerCerts: "Show Less",
      filterLabels: {
        all: "All",
        backend: "Backend",
        ai: "AI & NLP",
        frontend: "Frontend",
        devops: "DevOps",
        language: "Language",
      },
      items: [
        {
          id: "deu",
          institution: "Dokuz Eylül University",
          degree: "Associate Degree · Computer Programming",
          period: "Aug 2026 – Jun 2028",
          location: "Turkey",
          note: "Expected Graduation: 2028",
        },
        {
          id: "yamanturk",
          institution: "Yamantürk Vocational and Technical High School",
          degree: "IT Technologies · Software Development",
          period: "Sep 2021 – Jun 2025",
          location: "Ankara, Turkey",
        },
      ],
      certificates: [
        {
          id: "btk-nlp-intro",
          title: "Introduction to Natural Language Processing",
          issuer: "BTK Akademi",
          date: "Jun 2025",
          category: "ai",
        },
        {
          id: "teol-english",
          title: "English Upper Intermediate",
          issuer: "TEOL",
          date: "Mar 2025",
          category: "language",
        },
        {
          id: "btk-ai-summit",
          title: "Artificial Intelligence Summit 2024",
          issuer: "BTK Akademi",
          date: "Dec 2024",
          category: "ai",
        },
        {
          id: "udemy-aspnet-sec",
          title: "ASP.NET Core Security",
          issuer: "Udemy",
          date: "Aug 2024",
          category: "backend",
        },
        {
          id: "miuul-nlp",
          title: "Natural Language Processing",
          issuer: "Miuul",
          date: "May 2024",
          category: "ai",
        },
        {
          id: "udemy-react",
          title:
            "Hands-on React Development from Scratch: Hooks, Redux & Firebase",
          issuer: "Udemy",
          date: "Dec 2022",
          category: "frontend",
        },
        {
          id: "btk-jenkins",
          title: "DevOps Solutions (Jenkins)",
          issuer: "BTK Akademi",
          date: "Jul 2022",
          category: "devops",
        },
        {
          id: "btk-social-eng",
          title: "Social Engineering and Phishing",
          issuer: "BTK Akademi",
          date: "Jun 2022",
          category: "devops",
        },
        {
          id: "udemy-dotnet-angular",
          title: "Project Development with .NET Core Web API & Angular",
          issuer: "Udemy",
          date: "May 2022",
          category: "backend",
        },
        {
          id: "btk-git",
          title: "Version Control: Git and GitHub",
          issuer: "BTK Akademi",
          date: "May 2022",
          category: "devops",
        },
        {
          id: "btk-adobexd",
          title: "UI/UX Design with Adobe XD",
          issuer: "BTK Akademi",
          date: "May 2022",
          category: "frontend",
        },
      ],
    },
    contact: {
      title: "Contact",
      subtitle:
        "Reach out via email for backend architecture, .NET / Next.js projects, or collaborations.",
      copyEmail: "Copy",
      copiedEmail: "Copied",
      emailLabel: "Email",
      locationLabel: "Location",
    },
    footer: {
      rights: "Ömer Asaf Karasu",
      backToTop: "Top",
    },
  },
};
