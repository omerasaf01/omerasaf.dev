export type ArticleLanguage = "tr" | "en";
export type ArticleStatus = "draft" | "published";

export interface Article {
  id: string;
  slug: string;
  title: string;
  abstract: string;
  content: string;
  language: ArticleLanguage;
  tags: string[];
  journal?: string;
  journalUrl?: string;
  doi?: string;
  status: ArticleStatus;
  readingTimeMinutes: number;
  publishedAt: string | null;
  updatedAt: string;
  createdAt: string;
  authorUid: string;
  authorName: string;
}

export interface ArticleDraftInput {
  id?: string;
  slug: string;
  title: string;
  abstract: string;
  content: string;
  language: ArticleLanguage;
  tags: string[];
  journal?: string;
  journalUrl?: string;
  doi?: string;
  status: ArticleStatus;
}
