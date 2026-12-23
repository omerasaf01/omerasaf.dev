import type { ArticleLanguage } from "@/types/article";

export interface ArticleTemplate {
  id: string;
  label: string;
  description: string;
  content: string;
}

export const ARTICLE_TEMPLATES: ArticleTemplate[] = [
  {
    id: "imrad",
    label: "Bilimsel Makale (IMRaD)",
    description: "Giriş, yöntem, matematiksel model, deneysel sonuçlar ve kaynakça",
    content: `## Giriş

Araştırma problemini, mevcut sistemlerdeki boşluğu ve bu çalışmanın temel katkısını özetleyin.

## İlgili Çalışmalar

Literatürdeki temel yaklaşımları ve bu çalışmanın ayrıştığı noktaları değerlendirin[^1].

## Yöntem ve Matematiksel Model

Önerilen mimari veya formülasyon:

$$
\\mathcal{L}(\\theta) = -\\sum_{i=1}^{N} y_i \\log(\\hat{y}_i) + \\lambda \\|\\theta\\|_2^2
$$

## Deneysel Sonuçlar

| Yöntem | Doğruluk (%) | Gecikme (p95) | Bellek |
| :--- | :---: | :---: | :---: |
| Baseline | 84.2 | 142 ms | 512 MB |
| Önerilen Model | **93.6** | **38 ms** | **240 MB** |

## Tartışma ve Sonuç

Bulguların pratik çıkarımlarını, kısıtları ve gelecek çalışmaları özetleyin.

## Kaynakça

[^1]: Yazar, A. (2026). İlgili Çalışma Başlığı. Dergi / Konferans Adı.
`,
  },
  {
    id: "architecture",
    label: "Teknik Mimari Analizi",
    description: "Problem tanımı, sistem tasarımı, benchmark ve trade-off analizi",
    content: `## Problem Tanımı

Üretim ortamında karşılaşılan ölçeklenebilirlik, tutarlılık veya gecikme problemini tanımlayın.

## Sistem Mimarisi

Bileşenler arası veri akışını, katman sınırlarını ve sorumluluk ayrımını açıklayın.

\`\`\`csharp
public sealed record ProcessCommand(Guid CorrelationId, string Payload);
\`\`\`

## Performans Kıyaslaması

| Senaryo | Throughput (req/s) | p99 Gecikme | Hata Oranı |
| :--- | :---: | :---: | :---: |
| Monolit Senkron | 420 | 310 ms | %0.8 |
| CQRS + Kuyruk | **2.850** | **44 ms** | **%0.02** |

## Trade-off ve Tasarım Kararları

- **Tutarlılık vs. Gecikme:** Nihai tutarlılık kabul edilerek yazma yolu sadeleştirildi.
- **Operasyonel Maliyet:** Ek worker ve gözlemlenebilirlik gereksinimleri değerlendirildi.

## Sonuç

Üretim ortamından elde edilen somut kazanımları özetleyin.
`,
  },
  {
    id: "research-note",
    label: "Araştırma Notu",
    description: "Kısa teknik bulgu, kod/denklem ve açık sorular",
    content: `## Temel Tez

Çalışmanın ana hipotezini ve tek cümlelik çıkarımını burada belirtin.

## Teknik Detay ve Örnek

Gözlemlenen davranışı doğrulayan minimal matematiksel ifade veya kod parçası:

$$
T(n) = O(n \\log n)
$$

## Açık Sorular

- Ölçek artışı altında bellek yerelliği nasıl davranıyor?
- Farklı veri dağılımlarında genelleme sınırı nedir?
`,
  },
];

export interface SeoGeoCheckItem {
  id: string;
  label: string;
  hint: string;
  passed: boolean;
  points: number;
}

export interface SeoGeoEvaluation {
  score: number;
  items: SeoGeoCheckItem[];
}

/** Counts prose and technical words while ignoring fenced code delimiters. */
export function countWords(markdown: string): number {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_`>\[\]()$-]/g, " ")
    .trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

/** Evaluates a 0-100 SEO & GEO readiness score from article metadata and body. */
export function evaluateSeoGeo(params: {
  title: string;
  abstract: string;
  headingsCount: number;
  tagsCount: number;
  wordCount: number;
  journal?: string;
  doi?: string;
}): SeoGeoEvaluation {
  const titleLen = params.title.trim().length;
  const abstractLen = params.abstract.trim().length;
  const hasVenueOrDoi = Boolean(params.journal?.trim() || params.doi?.trim());

  const items: SeoGeoCheckItem[] = [
    {
      id: "title",
      label: `Başlık (${titleLen} kr.)`,
      hint: "İdeal SEO aralığı: 10–70 karakter",
      passed: titleLen >= 10 && titleLen <= 120,
      points: 20,
    },
    {
      id: "abstract",
      label: `Özet / Abstract (${abstractLen}/320)`,
      hint: "AI özetleme ve meta için 80–320 karakter önerilir",
      passed: abstractLen >= 80 && abstractLen <= 320,
      points: 25,
    },
    {
      id: "headings",
      label: `Bölüm Başlıkları (##): ${params.headingsCount}`,
      hint: "En az 2 bölüm başlığı (H2/H3) yapılandırın",
      passed: params.headingsCount >= 2,
      points: 15,
    },
    {
      id: "tags",
      label: `Anahtar Kelimeler: ${params.tagsCount}`,
      hint: "En az 2 ilgili konu etiketi ekleyin",
      passed: params.tagsCount >= 2,
      points: 15,
    },
    {
      id: "depth",
      label: `İçerik Derinliği (${params.wordCount} kelime)`,
      hint: "Detaylı teknik/bilimsel analiz için ≥ 300 kelime",
      passed: params.wordCount >= 300,
      points: 15,
    },
    {
      id: "citation",
      label: "Yayın Yeri / DOI",
      hint: "Dergi/platform veya DOI akademi sinyali verir",
      passed: hasVenueOrDoi,
      points: 10,
    },
  ];

  const score = items.reduce(
    (sum, item) => (item.passed ? sum + item.points : sum),
    0
  );

  return { score, items };
}

export interface ImportedMarkdownResult {
  metadata: {
    title?: string;
    slug?: string;
    abstract?: string;
    tags?: string[];
    language?: ArticleLanguage;
    journal?: string;
    journalUrl?: string;
    doi?: string;
  };
  content: string;
}

function unquoteYaml(val: string): string {
  const trimmed = val.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"');
  }
  return trimmed;
}

/** Parses optional YAML frontmatter from an imported Markdown file. */
export function parseMarkdownImport(rawText: string): ImportedMarkdownResult {
  const normalized = rawText.replace(/\r\n/g, "\n");
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(normalized);
  if (!match) {
    return { metadata: {}, content: normalized.trim() };
  }

  const yamlBlock = match[1];
  const body = match[2].trim();
  const metadata: ImportedMarkdownResult["metadata"] = {};

  for (const line of yamlBlock.split("\n")) {
    const kv = /^([a-zA-Z0-9_]+)\s*:\s*(.*)$/.exec(line.trim());
    if (!kv) continue;
    const key = kv[1];
    const rawVal = kv[2].trim();
    if (!rawVal) continue;

    switch (key) {
      case "title":
        metadata.title = unquoteYaml(rawVal);
        break;
      case "slug":
        metadata.slug = unquoteYaml(rawVal);
        break;
      case "abstract":
      case "description":
        metadata.abstract = unquoteYaml(rawVal);
        break;
      case "language":
      case "lang": {
        const lang = unquoteYaml(rawVal).toLowerCase();
        if (lang === "tr" || lang === "en") {
          metadata.language = lang;
        }
        break;
      }
      case "journal":
        metadata.journal = unquoteYaml(rawVal);
        break;
      case "journalUrl":
        metadata.journalUrl = unquoteYaml(rawVal);
        break;
      case "doi":
        metadata.doi = unquoteYaml(rawVal);
        break;
      case "tags": {
        const stripped =
          rawVal.startsWith("[") && rawVal.endsWith("]")
            ? rawVal.slice(1, -1)
            : rawVal;
        metadata.tags = stripped
          .split(",")
          .map((t) => unquoteYaml(t))
          .filter(Boolean)
          .slice(0, 15);
        break;
      }
    }
  }

  return { metadata, content: body };
}

function quoteYaml(val: string): string {
  const clean = val.replace(/\r?\n/g, " ").trim();
  return `"${clean.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

/** Serializes an article and its frontmatter into a portable Markdown string. */
export function exportArticleMarkdown(data: {
  title: string;
  slug: string;
  abstract: string;
  language: ArticleLanguage;
  tags: string[];
  journal?: string;
  journalUrl?: string;
  doi?: string;
  content: string;
}): string {
  const frontmatter: string[] = [
    "---",
    `title: ${quoteYaml(data.title)}`,
    `slug: ${quoteYaml(data.slug)}`,
    `language: ${data.language}`,
    `abstract: ${quoteYaml(data.abstract)}`,
    `tags: [${data.tags.map(quoteYaml).join(", ")}]`,
  ];

  if (data.journal?.trim()) {
    frontmatter.push(`journal: ${quoteYaml(data.journal)}`);
  }
  if (data.journalUrl?.trim()) {
    frontmatter.push(`journalUrl: ${quoteYaml(data.journalUrl)}`);
  }
  if (data.doi?.trim()) {
    frontmatter.push(`doi: ${quoteYaml(data.doi)}`);
  }

  frontmatter.push("---", "");
  return `${frontmatter.join("\n")}${data.content.trim()}\n`;
}
