import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDocs,
  orderBy,
  query,
  Timestamp,
  setDoc,
} from "firebase/firestore";
import type { User } from "firebase/auth";
import { getFirebaseDb, getFirebaseProjectId } from "@/lib/firebase";
import { isValidArticleSlug, sanitizeExternalUrl } from "@/lib/security";
import type {
  Article,
  ArticleDraftInput,
  ArticleLanguage,
  ArticleStatus,
} from "@/types/article";

export function slugify(input: string): string {
  const trMap: Record<string, string> = {
    ç: "c",
    ğ: "g",
    ı: "i",
    İ: "i",
    ö: "o",
    ş: "s",
    ü: "u",
    Ç: "c",
    Ğ: "g",
    Ö: "o",
    Ş: "s",
    Ü: "u",
  };

  return input
    .split("")
    .map((ch) => trMap[ch] ?? ch)
    .join("")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 140)
    .replace(/-+$/, "");
}

export function calculateReadingTime(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_`>\[\]()$-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.min(300, Math.max(1, Math.ceil(words / 200)));
}

export interface ArticleHeading {
  level: 2 | 3;
  text: string;
  id: string;
}

export function extractHeadings(markdown: string): ArticleHeading[] {
  const lines = markdown.split("\n");
  const headings: ArticleHeading[] = [];
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (match) {
      const level = match[1].length as 2 | 3;
      const text = match[2].replace(/[*_`]/g, "").trim();
      const id = slugify(text);
      if (text && id) {
        headings.push({ level, text, id });
      }
    }
  }
  return headings;
}

// === Server-side Firestore REST API readers (no Admin SDK needed) ===

interface FirestoreRestValue {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  timestampValue?: string;
  nullValue?: null;
  arrayValue?: {
    values?: FirestoreRestValue[];
  };
}

interface FirestoreRestDoc {
  name: string;
  fields?: Record<string, FirestoreRestValue>;
}

function parseRestDoc(docItem: FirestoreRestDoc): Article | null {
  const f = docItem.fields;
  if (!f) return null;

  const id = docItem.name.split("/").pop() ?? "";
  const slug = f.slug?.stringValue ?? id;
  const title = f.title?.stringValue ?? "";
  if (!title) return null;

  const tags =
    f.tags?.arrayValue?.values
      ?.map((v) => v.stringValue ?? "")
      .filter(Boolean) ?? [];

  const readingTimeRaw =
    Number(f.readingTimeMinutes?.integerValue ?? f.readingTimeMinutes?.doubleValue ?? 1);

  return {
    id,
    slug,
    title,
    abstract: f.abstract?.stringValue ?? "",
    content: f.content?.stringValue ?? "",
    language: (f.language?.stringValue as ArticleLanguage) ?? "tr",
    tags,
    journal: f.journal?.stringValue || undefined,
    journalUrl: f.journalUrl?.stringValue || undefined,
    doi: f.doi?.stringValue || undefined,
    status: (f.status?.stringValue as ArticleStatus) ?? "draft",
    readingTimeMinutes: Number.isFinite(readingTimeRaw) ? Math.max(1, readingTimeRaw) : 1,
    publishedAt: f.publishedAt?.timestampValue ?? null,
    updatedAt: f.updatedAt?.timestampValue ?? new Date().toISOString(),
    createdAt: f.createdAt?.timestampValue ?? new Date().toISOString(),
    authorUid: f.authorUid?.stringValue ?? "",
    authorName: f.authorName?.stringValue ?? "Ömer Asaf Karasu",
  };
}

export async function getPublishedArticles(
  limitCount?: number
): Promise<Article[]> {
  const projectId = getFirebaseProjectId();
  if (!projectId || !/^[a-z0-9-]+$/i.test(projectId)) return [];

  try {
    const endpoint = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery`;
    const body = {
      structuredQuery: {
        from: [{ collectionId: "articles" }],
        where: {
          fieldFilter: {
            field: { fieldPath: "status" },
            op: "EQUAL",
            value: { stringValue: "published" },
          },
        },
        orderBy: [
          {
            field: { fieldPath: "publishedAt" },
            direction: "DESCENDING",
          },
        ],
        ...(limitCount ? { limit: limitCount } : {}),
      },
    };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4500),
    });

    if (!res.ok) return [];

    const rows = (await res.json()) as { document?: FirestoreRestDoc }[];
    if (!Array.isArray(rows)) return [];

    return rows
      .map((row) => (row.document ? parseRestDoc(row.document) : null))
      .filter((item): item is Article => item !== null);
  } catch {
    return [];
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!isValidArticleSlug(slug)) return null;
  const projectId = getFirebaseProjectId();
  if (!projectId || !/^[a-z0-9-]+$/i.test(projectId)) return null;

  try {
    const endpoint = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery`;
    const body = {
      structuredQuery: {
        from: [{ collectionId: "articles" }],
        where: {
          compositeFilter: {
            op: "AND",
            filters: [
              {
                fieldFilter: {
                  field: { fieldPath: "slug" },
                  op: "EQUAL",
                  value: { stringValue: slug },
                },
              },
              {
                fieldFilter: {
                  field: { fieldPath: "status" },
                  op: "EQUAL",
                  value: { stringValue: "published" },
                },
              },
            ],
          },
        },
        limit: 1,
      },
    };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4500),
    });

    if (!res.ok) return null;

    const rows = (await res.json()) as { document?: FirestoreRestDoc }[];
    const firstDoc = rows?.[0]?.document;
    return firstDoc ? parseRestDoc(firstDoc) : null;
  } catch {
    return null;
  }
}

// === Client-side Admin CRUD ===

function toIso(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === "string") return val;
  return new Date().toISOString();
}

export async function fetchAdminArticles(): Promise<Article[]> {
  const db = getFirebaseDb();
  if (!db) return [];

  const q = query(collection(db, "articles"), orderBy("updatedAt", "desc"));
  const snap = await getDocs(q);

  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      slug: String(data.slug ?? d.id),
      title: String(data.title ?? ""),
      abstract: String(data.abstract ?? ""),
      content: String(data.content ?? ""),
      language: (data.language as ArticleLanguage) ?? "tr",
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      journal: typeof data.journal === "string" && data.journal ? data.journal : undefined,
      journalUrl:
        typeof data.journalUrl === "string" && data.journalUrl
          ? data.journalUrl
          : undefined,
      doi: typeof data.doi === "string" && data.doi ? data.doi : undefined,
      status: (data.status as ArticleStatus) ?? "draft",
      readingTimeMinutes: Number(data.readingTimeMinutes ?? 1),
      publishedAt: data.publishedAt ? toIso(data.publishedAt) : null,
      updatedAt: toIso(data.updatedAt),
      createdAt: toIso(data.createdAt),
      authorUid: String(data.authorUid ?? ""),
      authorName: String(data.authorName ?? "Ömer Asaf Karasu"),
    };
  });
}

export async function saveAdminArticle(
  input: ArticleDraftInput,
  user: User,
  existingArticle?: Article | null
): Promise<string> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase is not configured.");

  const cleanSlug = slugify(input.slug || input.title);
  if (!isValidArticleSlug(cleanSlug)) {
    throw new Error(
      "Geçersiz URL slug formatı (en az 3, en fazla 140 karakter; küçük harf, rakam ve tire)."
    );
  }

  const trimmedTitle = input.title.trim();
  if (trimmedTitle.length < 3 || trimmedTitle.length > 200) {
    throw new Error("Başlık 3 ile 200 karakter arasında olmalıdır.");
  }

  const trimmedAbstract = input.abstract.trim();
  if (trimmedAbstract.length < 10 || trimmedAbstract.length > 600) {
    throw new Error("Özet (abstract) 10 ile 600 karakter arasında olmalıdır.");
  }

  if (input.content.length < 1 || input.content.length > 200000) {
    throw new Error("Makale içeriği 1 ile 200.000 karakter arasında olmalıdır.");
  }

  const cleanTags = input.tags
    .map((t) => t.trim())
    .filter((t) => t.length >= 1 && t.length <= 100)
    .slice(0, 15);

  const trimmedJournal = input.journal?.trim() ?? "";
  if (trimmedJournal.length > 300) {
    throw new Error("Dergi/platform adı en fazla 300 karakter olabilir.");
  }

  const trimmedDoi = input.doi?.trim() ?? "";
  if (trimmedDoi.length > 300) {
    throw new Error("DOI alanı en fazla 300 karakter olabilir.");
  }

  const rawJournalUrl = input.journalUrl?.trim() ?? "";
  let cleanJournalUrl = "";
  if (rawJournalUrl) {
    const safeUrl = sanitizeExternalUrl(rawJournalUrl);
    if (!safeUrl || safeUrl.length > 300) {
      throw new Error(
        "Dergi/platform linki geçerli bir http:// veya https:// URL olmalıdır."
      );
    }
    cleanJournalUrl = safeUrl;
  }

  const docId = existingArticle?.id ?? cleanSlug;
  const docRef = doc(db, "articles", docId);
  const now = Timestamp.now();

  const publishedTimestamp =
    input.status === "published"
      ? existingArticle?.publishedAt
        ? Timestamp.fromDate(new Date(existingArticle.publishedAt))
        : now
      : null;

  const createdTimestamp = existingArticle?.createdAt
    ? Timestamp.fromDate(new Date(existingArticle.createdAt))
    : now;

  const payload: Record<string, unknown> = {
    slug: cleanSlug,
    title: trimmedTitle,
    abstract: trimmedAbstract,
    content: input.content,
    language: input.language,
    tags: cleanTags,
    status: input.status,
    readingTimeMinutes: calculateReadingTime(input.content),
    authorUid: existingArticle?.authorUid || user.uid,
    authorName: (existingArticle?.authorName || user.displayName || "Ömer Asaf Karasu").slice(0, 120),
    createdAt: createdTimestamp,
    updatedAt: now,
    publishedAt: publishedTimestamp,
  };

  if (trimmedJournal) {
    payload.journal = trimmedJournal;
  } else if (existingArticle) {
    payload.journal = deleteField();
  }

  if (cleanJournalUrl) {
    payload.journalUrl = cleanJournalUrl;
  } else if (existingArticle) {
    payload.journalUrl = deleteField();
  }

  if (trimmedDoi) {
    payload.doi = trimmedDoi;
  } else if (existingArticle) {
    payload.doi = deleteField();
  }

  await setDoc(docRef, payload, { merge: true });
  return docId;
}

export async function deleteAdminArticle(id: string): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase is not configured.");
  await deleteDoc(doc(db, "articles", id));
}
