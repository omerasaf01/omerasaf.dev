import { sanitizeExternalUrl } from "@/lib/security";

export interface GithubRepo {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  pushedAt: string;
  isFeatured: boolean;
}

interface RawGithubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

const FEATURED_REPOS = new Set([
  "open-email-client",
  "velox-framework",
  "ada",
  "next-elysia-template",
  "logify",
  "closr",
  "vscode-sln-explorer",
  "scholar-circle",
  "text-summarizer-api",
  "spacy-cv-extractor",
  "minecraft-launcher",
  "mlner",
]);

const FALLBACK_REPOS: GithubRepo[] = [
  {
    id: 1001,
    name: "open-email-client",
    fullName: "omerasaf01/open-email-client",
    description:
      "Open Source and Containerized Email Client Project. Next.js & TailwindCss Based Modern UI and Fast & Clean .NET API",
    htmlUrl: "https://github.com/omerasaf01/open-email-client",
    homepage: null,
    language: "TypeScript",
    stars: 1,
    forks: 0,
    topics: ["email", "email-client", "dotnet", "nextjs"],
    pushedAt: "2026-04-06T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1002,
    name: "velox-framework",
    fullName: "omerasaf01/velox-framework",
    description: null,
    htmlUrl: "https://github.com/omerasaf01/velox-framework",
    homepage: null,
    language: "Rust",
    stars: 2,
    forks: 0,
    topics: [],
    pushedAt: "2026-03-19T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1003,
    name: "ada",
    fullName: "omerasaf01/ada",
    description: "Ada is a dynamic island designed for android",
    htmlUrl: "https://github.com/omerasaf01/ada",
    homepage: null,
    language: "Kotlin",
    stars: 1,
    forks: 0,
    topics: [],
    pushedAt: "2026-10-27T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1004,
    name: "logify",
    fullName: "omerasaf01/logify",
    description: null,
    htmlUrl: "https://github.com/omerasaf01/logify",
    homepage: null,
    language: "TypeScript",
    stars: 1,
    forks: 0,
    topics: [],
    pushedAt: "2026-10-23T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1005,
    name: "closr",
    fullName: "omerasaf01/closr",
    description: null,
    htmlUrl: "https://github.com/omerasaf01/closr",
    homepage: null,
    language: "Python",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-11-24T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1006,
    name: "vscode-sln-explorer",
    fullName: "omerasaf01/vscode-sln-explorer",
    description: null,
    htmlUrl: "https://github.com/omerasaf01/vscode-sln-explorer",
    homepage: null,
    language: "TypeScript",
    stars: 1,
    forks: 0,
    topics: [],
    pushedAt: "2026-09-02T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1007,
    name: "next-elysia-template",
    fullName: "omerasaf01/next-elysia-template",
    description: "Next.js + Elysia.js + Bun Template Together",
    htmlUrl: "https://github.com/omerasaf01/next-elysia-template",
    homepage: null,
    language: "TypeScript",
    stars: 3,
    forks: 0,
    topics: [],
    pushedAt: "2024-09-03T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1008,
    name: "scholar-circle",
    fullName: "omerasaf01/scholar-circle",
    description: null,
    htmlUrl: "https://github.com/omerasaf01/scholar-circle",
    homepage: "https://scholarcircle.org",
    language: "TypeScript",
    stars: 1,
    forks: 0,
    topics: ["community", "sat", "school", "student", "study"],
    pushedAt: "2025-01-19T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1009,
    name: "text-summarizer-api",
    fullName: "omerasaf01/text-summarizer-api",
    description: "Text Summarization API with Spacy and FastAPI",
    htmlUrl: "https://github.com/omerasaf01/text-summarizer-api",
    homepage: null,
    language: "Python",
    stars: 1,
    forks: 0,
    topics: [],
    pushedAt: "2025-07-09T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1010,
    name: "spacy-cv-extractor",
    fullName: "omerasaf01/spacy-cv-extractor",
    description: "A CV Information Extractor with Spacy",
    htmlUrl: "https://github.com/omerasaf01/spacy-cv-extractor",
    homepage: null,
    language: "TypeScript",
    stars: 1,
    forks: 0,
    topics: [],
    pushedAt: "2025-07-01T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1011,
    name: "Minecraft-Launcher",
    fullName: "omerasaf01/Minecraft-Launcher",
    description: "My C# Minecraft Launcher",
    htmlUrl: "https://github.com/omerasaf01/Minecraft-Launcher",
    homepage: null,
    language: "C#",
    stars: 3,
    forks: 0,
    topics: [],
    pushedAt: "2022-09-16T00:00:00Z",
    isFeatured: true,
  },
  {
    id: 1012,
    name: "MLNER",
    fullName: "omerasaf01/MLNER",
    description: "Multi Language Named Entity Recognition Project",
    htmlUrl: "https://github.com/omerasaf01/MLNER",
    homepage: null,
    language: "Python",
    stars: 1,
    forks: 0,
    topics: [],
    pushedAt: "2025-06-04T00:00:00Z",
    isFeatured: true,
  },
];

function normalizeRepo(raw: RawGithubRepo): GithubRepo {
  const cleanHomepage = sanitizeExternalUrl(raw.homepage);
  const safeHtmlUrl =
    sanitizeExternalUrl(raw.html_url) ?? "https://github.com/omerasaf01";

  return {
    id: raw.id,
    name: raw.name,
    fullName: raw.full_name,
    description: raw.description,
    htmlUrl: safeHtmlUrl,
    homepage: cleanHomepage,
    language: raw.language,
    stars: raw.stargazers_count,
    forks: raw.forks_count,
    topics: Array.isArray(raw.topics) ? raw.topics : [],
    pushedAt: raw.pushed_at,
    isFeatured: FEATURED_REPOS.has(raw.name.toLowerCase()),
  };
}

export async function getGithubRepos(): Promise<GithubRepo[]> {
  try {
    const response = await fetch(
      "https://api.github.com/users/omerasaf01/repos?sort=pushed&per_page=100",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "omerasaf-portfolio",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!response.ok) {
      return FALLBACK_REPOS;
    }

    const rawRepos = (await response.json()) as RawGithubRepo[];
    if (!Array.isArray(rawRepos) || rawRepos.length === 0) {
      return FALLBACK_REPOS;
    }

    const filtered = rawRepos
      .filter(
        (repo) =>
          !repo.fork &&
          !repo.archived &&
          repo.name.toLowerCase() !== "omerasaf01"
      )
      .map(normalizeRepo)
      .sort((a, b) => {
        if (a.isFeatured !== b.isFeatured) {
          return a.isFeatured ? -1 : 1;
        }
        if (a.stars !== b.stars) {
          return b.stars - a.stars;
        }
        return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
      });

    return filtered.length > 0 ? filtered : FALLBACK_REPOS;
  } catch {
    return FALLBACK_REPOS;
  }
}
