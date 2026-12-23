"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Eye,
  FilePlus2,
  Files,
  LogOut,
  MailCheck,
  Maximize2,
  Minimize2,
  RotateCcw,
  Save,
  Search,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";
import {
  calculateReadingTime,
  deleteAdminArticle,
  extractHeadings,
  fetchAdminArticles,
  saveAdminArticle,
  slugify,
} from "@/lib/articles";
import {
  ARTICLE_TEMPLATES,
  countWords,
  evaluateSeoGeo,
  exportArticleMarkdown,
  parseMarkdownImport,
} from "@/lib/articleEditor";
import { sanitizeExternalUrl } from "@/lib/security";
import type { Article, ArticleLanguage, ArticleStatus } from "@/types/article";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { Navbar } from "@/components/Navbar";

type AccessState = "checking" | "authorized" | "unverified" | "denied" | "error";

interface EditorSnapshot {
  title: string;
  slug: string;
  abstract: string;
  content: string;
  language: ArticleLanguage;
  tags: string[];
  journal: string;
  journalUrl: string;
  doi: string;
}

interface LocalDraftPayload extends EditorSnapshot {
  savedAt: string;
}

const DEFAULT_CONTENT = ARTICLE_TEMPLATES[0].content;
const DRAFT_KEY_PREFIX = "omerasaf_article_draft_v1:";
const MAX_IMPORT_BYTES = 250 * 1024;

function createEmptySnapshot(): EditorSnapshot {
  return {
    title: "",
    slug: "",
    abstract: "",
    content: DEFAULT_CONTENT,
    language: "tr",
    tags: [],
    journal: "",
    journalUrl: "",
    doi: "",
  };
}

function draftStorageKey(articleId: string | null): string {
  return `${DRAFT_KEY_PREFIX}${articleId ?? "new"}`;
}

function readLocalDraft(articleId: string | null): LocalDraftPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(draftStorageKey(articleId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LocalDraftPayload>;
    if (typeof parsed.content !== "string" || typeof parsed.title !== "string") {
      return null;
    }
    return {
      title: parsed.title ?? "",
      slug: parsed.slug ?? "",
      abstract: parsed.abstract ?? "",
      content: parsed.content ?? DEFAULT_CONTENT,
      language: parsed.language === "en" ? "en" : "tr",
      tags: Array.isArray(parsed.tags) ? parsed.tags.map(String).slice(0, 15) : [],
      journal: parsed.journal ?? "",
      journalUrl: parsed.journalUrl ?? "",
      doi: parsed.doi ?? "",
      savedAt: parsed.savedAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function removeLocalDraft(articleId: string | null): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(draftStorageKey(articleId));
  } catch {
    // Ignore storage errors
  }
}

function snapshotsEqual(a: EditorSnapshot, b: EditorSnapshot): boolean {
  return (
    a.title === b.title &&
    a.slug === b.slug &&
    a.abstract === b.abstract &&
    a.content === b.content &&
    a.language === b.language &&
    a.journal === b.journal &&
    a.journalUrl === b.journalUrl &&
    a.doi === b.doi &&
    a.tags.length === b.tags.length &&
    a.tags.every((t, i) => t === b.tags[i])
  );
}

function formatAuthError(err: unknown): string {
  const code =
    typeof err === "object" && err !== null && "code" in err
      ? String((err as { code?: unknown }).code ?? "")
      : "";

  if (code === "auth/too-many-requests") {
    return "Çok fazla başarısız deneme yapıldı. Lütfen daha sonra tekrar deneyin.";
  }
  if (
    code === "auth/popup-closed-by-user" ||
    code === "auth/cancelled-popup-request"
  ) {
    return "Giriş penceresi kapatıldı.";
  }
  if (code === "auth/network-request-failed") {
    return "Ağ hatası oluştu. İnternet bağlantınızı kontrol edin.";
  }
  return "Giriş bilgileri doğrulanamadı.";
}

export function AdminDashboardClient() {
  const configured = isFirebaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!configured);
  const [accessState, setAccessState] = useState<AccessState>("checking");

  // Auth form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [verificationBusy, setVerificationBusy] = useState(false);
  const [verificationMsg, setVerificationMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Articles library state
  const [articles, setArticles] = useState<Article[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [librarySearch, setLibrarySearch] = useState("");
  const [libraryStatusFilter, setLibraryStatusFilter] = useState<
    "all" | ArticleStatus
  >("all");
  const [mobileLibraryOpen, setMobileLibraryOpen] = useState(false);

  // Editor metadata & body state
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [abstract, setAbstract] = useState("");
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [language, setLanguage] = useState<ArticleLanguage>("tr");
  const [tags, setTags] = useState<string[]>([]);
  const [tagDraft, setTagDraft] = useState("");
  const [journal, setJournal] = useState("");
  const [journalUrl, setJournalUrl] = useState("");
  const [doi, setDoi] = useState("");
  const [status, setStatus] = useState<ArticleStatus>("draft");
  const [baselineSnapshot, setBaselineSnapshot] = useState<EditorSnapshot>(
    createEmptySnapshot
  );

  // Studio UI state
  const [viewMode, setViewMode] = useState<"split" | "edit" | "preview">("split");
  const [focusMode, setFocusMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [recoverableDraft, setRecoverableDraft] =
    useState<LocalDraftPayload | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const currentSnapshot = useMemo<EditorSnapshot>(
    () => ({
      title,
      slug,
      abstract,
      content,
      language,
      tags,
      journal,
      journalUrl,
      doi,
    }),
    [title, slug, abstract, content, language, tags, journal, journalUrl, doi]
  );

  const isDirty = useMemo(
    () => !snapshotsEqual(currentSnapshot, baselineSnapshot),
    [currentSnapshot, baselineSnapshot]
  );

  const applySnapshot = useCallback(
    (snap: EditorSnapshot, nextBaseline?: EditorSnapshot) => {
      setTitle(snap.title);
      setSlug(snap.slug);
      setAbstract(snap.abstract);
      setContent(snap.content);
      setLanguage(snap.language);
      setTags(snap.tags);
      setTagDraft("");
      setJournal(snap.journal);
      setJournalUrl(snap.journalUrl);
      setDoi(snap.doi);
      if (nextBaseline) {
        setBaselineSnapshot(nextBaseline);
      }
    },
    []
  );

  const verifyAndLoadArticles = useCallback(async (checkDraftForNew = false) => {
    setLoadingList(true);
    try {
      const list = await fetchAdminArticles();
      setArticles(list);
      setAccessState("authorized");
      if (checkDraftForNew) {
        setRecoverableDraft(readLocalDraft(null));
      }
    } catch (err) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: unknown }).code ?? "")
          : "";
      if (code === "permission-denied") {
        setArticles([]);
        setAccessState("denied");
      } else {
        setAccessState("error");
        setFeedback({
          type: "err",
          text: err instanceof Error ? err.message : "Makaleler yüklenemedi.",
        });
      }
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;

    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        setArticles([]);
        setAccessState("checking");
        return;
      }
      if (!nextUser.emailVerified) {
        setArticles([]);
        setVerificationMsg(null);
        setAccessState("unverified");
        return;
      }
      setAccessState("checking");
      void verifyAndLoadArticles(true);
    });
    return () => unsub();
  }, [verifyAndLoadArticles]);

  // Debounced localStorage draft autosave when dirty
  useEffect(() => {
    if (accessState !== "authorized" || !isDirty) return;
    const timer = window.setTimeout(() => {
      try {
        const payload: LocalDraftPayload = {
          ...currentSnapshot,
          savedAt: new Date().toISOString(),
        };
        window.localStorage.setItem(
          draftStorageKey(selectedId),
          JSON.stringify(payload)
        );
      } catch {
        // Ignore quota errors
      }
    }, 800);
    return () => window.clearTimeout(timer);
  }, [accessState, isDirty, currentSnapshot, selectedId]);

  // Warn before closing tab with unsaved changes
  useEffect(() => {
    if (!isDirty || accessState !== "authorized") return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty, accessState]);

  // Escape exits focus mode
  useEffect(() => {
    if (!focusMode) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFocusMode(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [focusMode]);

  const selectedArticle = useMemo(
    () => articles.find((a) => a.id === selectedId) ?? null,
    [articles, selectedId]
  );

  const confirmDiscardIfDirty = (): boolean => {
    if (!isDirty) return true;
    return window.confirm(
      "Kaydedilmemiş değişiklikleriniz var. Devam etmek istiyor musunuz?"
    );
  };

  const resetToNew = (skipConfirm = false) => {
    if (!skipConfirm && !confirmDiscardIfDirty()) return;
    const empty = createEmptySnapshot();
    setSelectedId(null);
    setSlugTouched(false);
    setStatus("draft");
    setFeedback(null);
    applySnapshot(empty, empty);
    setRecoverableDraft(readLocalDraft(null));
    setMobileLibraryOpen(false);
  };

  const selectArticleForEdit = (art: Article) => {
    if (art.id === selectedId) {
      setMobileLibraryOpen(false);
      return;
    }
    if (!confirmDiscardIfDirty()) return;
    const snap: EditorSnapshot = {
      title: art.title,
      slug: art.slug,
      abstract: art.abstract,
      content: art.content,
      language: art.language,
      tags: [...art.tags],
      journal: art.journal ?? "",
      journalUrl: art.journalUrl ?? "",
      doi: art.doi ?? "",
    };
    setSelectedId(art.id);
    setSlugTouched(true);
    setStatus(art.status);
    setFeedback(null);
    applySnapshot(snap, snap);
    setRecoverableDraft(readLocalDraft(art.id));
    setMobileLibraryOpen(false);
  };

  const handleDuplicateSelected = () => {
    if (!selectedArticle || !confirmDiscardIfDirty()) return;
    const copySlug = slugify(`${selectedArticle.slug}-kopya`);
    const snap: EditorSnapshot = {
      title: `${selectedArticle.title} (Kopya)`.slice(0, 200),
      slug: copySlug,
      abstract: selectedArticle.abstract,
      content: selectedArticle.content,
      language: selectedArticle.language,
      tags: [...selectedArticle.tags],
      journal: selectedArticle.journal ?? "",
      journalUrl: selectedArticle.journalUrl ?? "",
      doi: "",
    };
    const empty = createEmptySnapshot();
    setSelectedId(null);
    setSlugTouched(true);
    setStatus("draft");
    applySnapshot(snap, empty);
    setRecoverableDraft(null);
    setFeedback({
      type: "ok",
      text: "Makale yeni taslak olarak kopyalandı.",
    });
  };

  const handleRestoreDraft = () => {
    if (!recoverableDraft) return;
    applySnapshot(recoverableDraft);
    setSlugTouched(Boolean(recoverableDraft.slug));
    setRecoverableDraft(null);
    setFeedback({
      type: "ok",
      text: "Yerel taslak geri yüklendi.",
    });
  };

  const handleDismissDraft = () => {
    removeLocalDraft(selectedId);
    setRecoverableDraft(null);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const addTagsFromInput = (raw: string) => {
    const incoming = raw
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length >= 1 && t.length <= 100);
    if (incoming.length === 0) return;

    setTags((prev) => {
      const next = [...prev];
      for (const item of incoming) {
        if (!next.includes(item) && next.length < 15) {
          next.push(item);
        }
      }
      return next;
    });
    setTagDraft("");
  };

  const handleTagKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTagsFromInput(tagDraft);
    } else if (e.key === "Backspace" && !tagDraft && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const insertMarkdown = useCallback(
    (before: string, after = "", placeholder = "") => {
      const el = textareaRef.current;
      if (!el) return;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const selected = content.slice(start, end) || placeholder;
      const nextText =
        content.slice(0, start) + before + selected + after + content.slice(end);
      setContent(nextText);
      window.requestAnimationFrame(() => {
        el.focus();
        const cursor = start + before.length + selected.length + after.length;
        el.setSelectionRange(cursor, cursor);
      });
    },
    [content]
  );

  const handleTextareaKeyDown = (
    e: ReactKeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === "Tab") {
      e.preventDefault();
      insertMarkdown("  ", "", "");
      return;
    }
    if (!(e.metaKey || e.ctrlKey)) return;
    const key = e.key.toLowerCase();
    if (key === "b") {
      e.preventDefault();
      insertMarkdown("**", "**", "kalın");
    } else if (key === "i") {
      e.preventDefault();
      insertMarkdown("*", "*", "italik");
    } else if (key === "k") {
      e.preventDefault();
      insertMarkdown("[", "](https://)", "Bağlantı");
    }
  };

  const handleTemplateSelect = (templateId: string) => {
    const tpl = ARTICLE_TEMPLATES.find((t) => t.id === templateId);
    if (!tpl) return;
    const isDefaultOrEmpty =
      content.trim().length === 0 ||
      ARTICLE_TEMPLATES.some((t) => t.content.trim() === content.trim());
    if (
      !isDefaultOrEmpty &&
      !window.confirm(
        `"${tpl.label}" şablonu mevcut editör içeriğinin yerini alacak. Onaylıyor musunuz?`
      )
    ) {
      return;
    }
    setContent(tpl.content);
    setFeedback({
      type: "ok",
      text: `"${tpl.label}" şablonu uygulandı.`,
    });
  };

  const handleImportMarkdownFile = async (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (file.size > MAX_IMPORT_BYTES) {
      setFeedback({
        type: "err",
        text: "İçe aktarılan Markdown dosyası en fazla 250 KB olabilir.",
      });
      return;
    }

    try {
      const text = await file.text();
      const parsed = parseMarkdownImport(text);
      const fileStem = file.name.replace(/\.(md|markdown|txt)$/i, "");
      const nextTitle = parsed.metadata.title ?? title;
      const nextSlug =
        parsed.metadata.slug ?? (slug || slugify(nextTitle || fileStem));

      if (parsed.metadata.title) setTitle(parsed.metadata.title);
      if (nextSlug) {
        setSlug(slugify(nextSlug));
        setSlugTouched(true);
      }
      if (parsed.metadata.abstract) setAbstract(parsed.metadata.abstract);
      if (parsed.metadata.language) setLanguage(parsed.metadata.language);
      if (parsed.metadata.tags && parsed.metadata.tags.length > 0) {
        setTags(parsed.metadata.tags);
      }
      if (parsed.metadata.journal) setJournal(parsed.metadata.journal);
      if (parsed.metadata.journalUrl) setJournalUrl(parsed.metadata.journalUrl);
      if (parsed.metadata.doi) setDoi(parsed.metadata.doi);
      if (parsed.content) setContent(parsed.content);

      setFeedback({
        type: "ok",
        text: `"${file.name}" içe aktarıldı.`,
      });
    } catch {
      setFeedback({
        type: "err",
        text: "Dosya okunamadı.",
      });
    }
  };

  const handleExportMarkdown = () => {
    const finalSlug = slugify(slug || title) || "makale";
    const md = exportArticleMarkdown({
      title: title.trim() || "Başlıksız Makale",
      slug: finalSlug,
      abstract: abstract.trim(),
      language,
      tags,
      journal,
      journalUrl,
      doi,
      content,
    });

    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${finalSlug}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyArticleUrl = async () => {
    if (!selectedArticle) return;
    try {
      await navigator.clipboard.writeText(
        `https://omerasaf.dev/articles/${selectedArticle.slug}`
      );
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleEmailSignIn = async (e: FormEvent) => {
    e.preventDefault();
    const auth = getFirebaseAuth();
    if (!auth) return;
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setAuthError(formatAuthError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      setAuthError(formatAuthError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    if (!confirmDiscardIfDirty()) return;
    const auth = getFirebaseAuth();
    if (!auth) return;
    await signOut(auth);
    setArticles([]);
    setVerificationMsg(null);
    setAccessState("checking");
    resetToNew(true);
  };

  const handleSendVerification = async () => {
    if (!user) return;
    setVerificationBusy(true);
    setVerificationMsg(null);
    try {
      await sendEmailVerification(user);
      setVerificationMsg({
        type: "ok",
        text: "Doğrulama bağlantısı hesabınızın e-posta adresine gönderildi. Gelen kutunuzu (ve spam klasörünü) kontrol edip bağlantıya tıkladıktan sonra 'Doğruladım, Tekrar Kontrol Et' butonuna basın.",
      });
    } catch (err) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: unknown }).code ?? "")
          : "";
      setVerificationMsg({
        type: "err",
        text:
          code === "auth/too-many-requests"
            ? "Çok fazla doğrulama e-postası istendi. Lütfen biraz bekleyip tekrar deneyin."
            : "Doğrulama e-postası gönderilemedi. Lütfen daha sonra tekrar deneyin.",
      });
    } finally {
      setVerificationBusy(false);
    }
  };

  const handleRefreshVerification = async () => {
    if (!user) return;
    setVerificationBusy(true);
    setVerificationMsg(null);
    try {
      await user.reload();
      await user.getIdToken(true);
      const refreshed = getFirebaseAuth()?.currentUser ?? user;
      if (refreshed.emailVerified) {
        setUser(refreshed);
        setVerificationMsg(null);
        setAccessState("checking");
        await verifyAndLoadArticles(true);
      } else {
        setVerificationMsg({
          type: "err",
          text: "E-posta henüz doğrulanmamış görünüyor. Bağlantıya tıkladıktan birkaç saniye sonra tekrar deneyin.",
        });
      }
    } catch {
      setVerificationMsg({
        type: "err",
        text: "Oturum yenilenemedi. Çıkış yapıp tekrar giriş yapmayı deneyin.",
      });
    } finally {
      setVerificationBusy(false);
    }
  };

  const handleSave = useCallback(
    async (targetStatus: ArticleStatus) => {
      if (!user || accessState !== "authorized" || saving) return;

      const mergedTags = [...tags];
      if (tagDraft.trim()) {
        for (const t of tagDraft.split(",")) {
          const clean = t.trim();
          if (
            clean.length >= 1 &&
            clean.length <= 100 &&
            !mergedTags.includes(clean) &&
            mergedTags.length < 15
          ) {
            mergedTags.push(clean);
          }
        }
        setTags(mergedTags);
        setTagDraft("");
      }

      const trimmedTitle = title.trim();
      const trimmedAbstract = abstract.trim();

      if (trimmedTitle.length < 3 || trimmedTitle.length > 200) {
        setFeedback({
          type: "err",
          text: "Başlık 3 ile 200 karakter arasında olmalıdır.",
        });
        return;
      }
      if (trimmedAbstract.length < 10 || trimmedAbstract.length > 600) {
        setFeedback({
          type: "err",
          text: "SEO/GEO özeti (abstract) 10 ile 600 karakter arasında olmalıdır.",
        });
        return;
      }
      if (content.length < 1 || content.length > 200000) {
        setFeedback({
          type: "err",
          text: "Makale içeriği 1 ile 200.000 karakter arasında olmalıdır.",
        });
        return;
      }

      const trimmedJournalUrl = journalUrl.trim();
      if (trimmedJournalUrl) {
        const safeUrl = sanitizeExternalUrl(trimmedJournalUrl);
        if (!safeUrl || safeUrl.length > 300) {
          setFeedback({
            type: "err",
            text: "Dergi/platform linki geçerli bir http:// veya https:// URL olmalıdır (maks. 300 karakter).",
          });
          return;
        }
      }

      setSaving(true);
      setFeedback(null);
      try {
        const prevKeyId = selectedId;
        const cleanSlug = slugify(slug || trimmedTitle);
        const savedId = await saveAdminArticle(
          {
            slug: cleanSlug,
            title: trimmedTitle,
            abstract: trimmedAbstract,
            content,
            language,
            tags: mergedTags,
            journal: journal || undefined,
            journalUrl: journalUrl || undefined,
            doi: doi || undefined,
            status: targetStatus,
          },
          user,
          selectedArticle
        );

        const nextSnapshot: EditorSnapshot = {
          title: trimmedTitle,
          slug: cleanSlug,
          abstract: trimmedAbstract,
          content,
          language,
          tags: mergedTags,
          journal: journal.trim(),
          journalUrl: trimmedJournalUrl,
          doi: doi.trim(),
        };

        removeLocalDraft(prevKeyId);
        removeLocalDraft(savedId);
        setRecoverableDraft(null);
        setTitle(trimmedTitle);
        setSlug(cleanSlug);
        setAbstract(trimmedAbstract);
        setJournal(nextSnapshot.journal);
        setJournalUrl(nextSnapshot.journalUrl);
        setDoi(nextSnapshot.doi);
        setStatus(targetStatus);
        setSelectedId(savedId);
        setSlugTouched(true);
        setBaselineSnapshot(nextSnapshot);
        await verifyAndLoadArticles(false);
        setFeedback({
          type: "ok",
          text:
            targetStatus === "published"
              ? "Makale yayınlandı."
              : "Taslak kaydedildi.",
        });
      } catch (err) {
        setFeedback({
          type: "err",
          text: err instanceof Error ? err.message : "Kayıt sırasında hata oluştu.",
        });
      } finally {
        setSaving(false);
      }
    },
    [
      user,
      accessState,
      saving,
      tags,
      tagDraft,
      title,
      abstract,
      content,
      journalUrl,
      slug,
      language,
      journal,
      doi,
      selectedId,
      selectedArticle,
      verifyAndLoadArticles,
    ]
  );

  // Ctrl/Cmd + S saves current status without leaving the editor
  useEffect(() => {
    if (accessState !== "authorized") return;
    const handleSaveKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        void handleSave(status);
      }
    };
    window.addEventListener("keydown", handleSaveKey);
    return () => window.removeEventListener("keydown", handleSaveKey);
  }, [accessState, handleSave, status]);

  const handleDelete = async () => {
    if (!selectedArticle || accessState !== "authorized") return;
    if (
      !window.confirm(
        `"${selectedArticle.title}" makalesini kalıcı olarak silmek istiyor musunuz?`
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      const deletedId = selectedArticle.id;
      await deleteAdminArticle(deletedId);
      removeLocalDraft(deletedId);
      await verifyAndLoadArticles(false);
      resetToNew(true);
      setFeedback({ type: "ok", text: "Makale silindi." });
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Silme işlemi başarısız.",
      });
    } finally {
      setSaving(false);
    }
  };

  const libraryStats = useMemo(() => {
    let published = 0;
    let draft = 0;
    for (const art of articles) {
      if (art.status === "published") published += 1;
      else draft += 1;
    }
    return { total: articles.length, published, draft };
  }, [articles]);

  const filteredLibrary = useMemo(() => {
    const q = librarySearch.trim().toLocaleLowerCase("tr-TR");
    return articles.filter((art) => {
      if (libraryStatusFilter !== "all" && art.status !== libraryStatusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        art.title.toLocaleLowerCase("tr-TR").includes(q) ||
        art.slug.toLocaleLowerCase("tr-TR").includes(q) ||
        (art.journal ?? "").toLocaleLowerCase("tr-TR").includes(q) ||
        art.tags.some((t) => t.toLocaleLowerCase("tr-TR").includes(q))
      );
    });
  }, [articles, librarySearch, libraryStatusFilter]);

  const headingsCount = useMemo(
    () => extractHeadings(content).length,
    [content]
  );

  const wordCount = useMemo(() => countWords(content), [content]);

  const readingMinutes = useMemo(
    () => calculateReadingTime(content),
    [content]
  );

  const seoEvaluation = useMemo(
    () =>
      evaluateSeoGeo({
        title,
        abstract,
        headingsCount,
        tagsCount: tags.length,
        wordCount,
        journal,
        doi,
      }),
    [title, abstract, headingsCount, tags.length, wordCount, journal, doi]
  );

  const previewSlug = slug || slugify(title) || "makale-slug";

  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      {!focusMode && <Navbar />}

      <main id="main-content" className="flex-1 px-4 py-6 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-7xl">
          {!configured ? (
            <div className="mx-auto max-w-md rounded-xl border border-white/[0.1] bg-[#111114] p-6 sm:p-8">
              <h1 className="text-xl font-semibold text-[#f4f4f5]">
                Servis Yapılandırılmamış
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                İçerik yönetim servisi şu anda yapılandırılmamış.
              </p>
            </div>
          ) : !authReady ? (
            <div className="py-20 text-center font-mono text-xs text-[#a1a1aa]">
              Oturum kontrol ediliyor...
            </div>
          ) : !user ? (
            <div className="mx-auto max-w-md rounded-xl border border-white/[0.1] bg-[#111114] p-6 sm:p-8">
              <h1 className="text-2xl font-semibold text-[#f4f4f5]">
                Yazar Girişi
              </h1>
              <p className="mt-2 text-sm text-[#a1a1aa]">
                Makale oluşturmak ve yayınlamak için hesabınızla giriş yapın.
              </p>

              <form onSubmit={handleEmailSignIn} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block font-mono text-xs text-[#a1a1aa]"
                  >
                    E-posta
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="eposta@ornek.com"
                    className="mt-1.5 w-full rounded-md border border-white/[0.1] bg-[#08080a] px-3 py-2 text-sm text-[#f4f4f5] focus:border-white/[0.3] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="admin-password"
                    className="block font-mono text-xs text-[#a1a1aa]"
                  >
                    Şifre
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-white/[0.1] bg-[#08080a] px-3 py-2 text-sm text-[#f4f4f5] focus:border-white/[0.3] focus:outline-none"
                  />
                </div>

                {authError && (
                  <p className="text-xs text-red-400">{authError}</p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full rounded-md bg-[#f4f4f5] py-2.5 text-sm font-medium text-[#08080a] transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {authBusy ? "Giriş yapılıyor..." : "E-posta ile Giriş"}
                </button>
              </form>

              <div className="my-5 flex items-center gap-3 text-xs text-[#71717a]">
                <div className="h-px flex-1 bg-white/[0.08]" />
                <span>veya</span>
                <div className="h-px flex-1 bg-white/[0.08]" />
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={authBusy}
                className="w-full rounded-md border border-white/[0.14] py-2.5 text-sm font-medium text-[#f4f4f5] transition-colors hover:bg-white/[0.05] disabled:opacity-50"
              >
                Google ile Giriş Yap
              </button>
            </div>
          ) : accessState === "checking" ? (
            <div className="py-20 text-center font-mono text-xs text-[#a1a1aa]">
              Yetki doğrulanıyor...
            </div>
          ) : accessState === "unverified" ? (
            <div className="mx-auto max-w-md rounded-xl border border-amber-400/30 bg-[#111114] p-6 text-center sm:p-8">
              <MailCheck
                className="mx-auto h-8 w-8 text-amber-300"
                aria-hidden="true"
              />
              <h1 className="mt-4 text-xl font-semibold text-[#f4f4f5]">
                E-posta Doğrulaması Gerekli
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Firebase Console üzerinden E-posta/Şifre ile oluşturulan
                hesaplar varsayılan olarak doğrulanmamış durumdadır. Güvenlik
                kuralları gereği devam etmek için e-posta adresinizi doğrulamanız
                gerekir.
              </p>

              {verificationMsg && (
                <div
                  role="status"
                  className={`mt-4 rounded-lg border px-3.5 py-2.5 text-left text-xs ${
                    verificationMsg.type === "ok"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                      : "border-red-500/30 bg-red-500/10 text-red-200"
                  }`}
                >
                  {verificationMsg.text}
                </div>
              )}

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleSendVerification()}
                  disabled={verificationBusy}
                  className="w-full rounded-md bg-[#f4f4f5] py-2.5 text-xs font-semibold text-[#08080a] transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {verificationBusy
                    ? "İşleniyor..."
                    : "Doğrulama E-postası Gönder"}
                </button>
                <button
                  type="button"
                  onClick={() => void handleRefreshVerification()}
                  disabled={verificationBusy}
                  className="w-full rounded-md border border-white/[0.14] py-2 text-xs font-medium text-[#f4f4f5] hover:bg-white/[0.06] disabled:opacity-50"
                >
                  Doğruladım, Tekrar Kontrol Et
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full rounded-md border border-white/[0.08] py-2 text-xs text-[#a1a1aa] hover:text-[#f4f4f5]"
                >
                  Çıkış Yap
                </button>
              </div>
            </div>
          ) : accessState === "denied" ? (
            <div className="mx-auto max-w-md rounded-xl border border-red-500/30 bg-[#111114] p-6 text-center sm:p-8">
              <ShieldAlert
                className="mx-auto h-8 w-8 text-red-400"
                aria-hidden="true"
              />
              <h1 className="mt-4 text-xl font-semibold text-[#f4f4f5]">
                Yetkisiz Hesap
              </h1>
              <p className="mt-2 text-sm text-[#a1a1aa]">
                Bu panele erişim yetkiniz bulunmuyor.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-6 rounded-md border border-white/[0.14] px-4 py-2 text-xs font-medium text-[#f4f4f5] hover:bg-white/[0.06]"
              >
                Çıkış Yap
              </button>
            </div>
          ) : accessState === "error" ? (
            <div className="mx-auto max-w-md rounded-xl border border-white/[0.12] bg-[#111114] p-6 text-center sm:p-8">
              <ShieldAlert
                className="mx-auto h-8 w-8 text-[#a1a1aa]"
                aria-hidden="true"
              />
              <h1 className="mt-4 text-xl font-semibold text-[#f4f4f5]">
                Bağlantı Hatası
              </h1>
              <p className="mt-2 text-sm text-[#a1a1aa]">
                Oturum yetkisi doğrulanamadı. Lütfen tekrar deneyin.
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => void verifyAndLoadArticles(true)}
                  className="rounded-md bg-[#f4f4f5] px-4 py-2 text-xs font-medium text-[#08080a] hover:opacity-90"
                >
                  Tekrar Dene
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="rounded-md border border-white/[0.14] px-4 py-2 text-xs font-medium text-[#f4f4f5] hover:bg-white/[0.06]"
                >
                  Çıkış Yap
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Top Studio Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="text-xl font-semibold tracking-tight text-[#f4f4f5] sm:text-2xl">
                      Makale Stüdyosu
                    </h1>
                    {isDirty && (
                      <span className="rounded border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                        Kaydedilmedi
                      </span>
                    )}
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#a1a1aa]">
                    <span>{libraryStats.total} toplam</span>
                    <span>·</span>
                    <span className="text-emerald-300">
                      {libraryStats.published} yayında
                    </span>
                    <span>·</span>
                    <span>{libraryStats.draft} taslak</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => resetToNew(false)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.14] px-3 py-1.5 text-xs font-medium text-[#f4f4f5] hover:bg-white/[0.05]"
                  >
                    <FilePlus2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Yeni</span>
                  </button>

                  {selectedArticle && (
                    <button
                      type="button"
                      onClick={handleDuplicateSelected}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.14] px-3 py-1.5 text-xs text-[#d4d4d8] hover:bg-white/[0.05] hover:text-[#f4f4f5]"
                    >
                      <Files className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Çoğalt</span>
                    </button>
                  )}

                  <input
                    ref={importInputRef}
                    type="file"
                    accept=".md,.markdown,text/markdown,text/plain"
                    onChange={handleImportMarkdownFile}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.14] px-3 py-1.5 text-xs text-[#d4d4d8] hover:bg-white/[0.05] hover:text-[#f4f4f5]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>.md İçe Aktar</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleExportMarkdown}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.14] px-3 py-1.5 text-xs text-[#d4d4d8] hover:bg-white/[0.05] hover:text-[#f4f4f5]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>.md İndir</span>
                  </button>

                  {selectedArticle?.status === "published" && (
                    <>
                      <button
                        type="button"
                        onClick={handleCopyArticleUrl}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.14] px-3 py-1.5 text-xs text-[#d4d4d8] hover:bg-white/[0.05] hover:text-[#f4f4f5]"
                      >
                        {copiedUrl ? (
                          <Check
                            className="h-3.5 w-3.5 text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{copiedUrl ? "Kopyalandı" : "Linki Kopyala"}</span>
                      </button>

                      <Link
                        href={`/articles/${selectedArticle.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 rounded-md border border-white/[0.14] px-3 py-1.5 text-xs text-[#d4d4d8] hover:text-[#f4f4f5]"
                      >
                        <span>Yayını Gör</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setFocusMode((prev) => !prev)}
                    aria-pressed={focusMode}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors ${
                      focusMode
                        ? "border-white/[0.3] bg-white/[0.1] text-[#f4f4f5]"
                        : "border-white/[0.14] text-[#d4d4d8] hover:text-[#f4f4f5]"
                    }`}
                  >
                    {focusMode ? (
                      <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{focusMode ? "Odak Modu: Açık" : "Odak Modu"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] px-3 py-1.5 text-xs text-[#a1a1aa] hover:text-[#f4f4f5]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Çıkış</span>
                  </button>
                </div>
              </div>

              {/* Feedback & Recoverable Draft Banners */}
              {feedback && (
                <div
                  role="status"
                  className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-xs ${
                    feedback.type === "ok"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                      : "border-red-500/30 bg-red-500/10 text-red-200"
                  }`}
                >
                  <span>{feedback.text}</span>
                  <button
                    type="button"
                    onClick={() => setFeedback(null)}
                    aria-label="Bildirimi kapat"
                    className="shrink-0 opacity-70 hover:opacity-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {recoverableDraft && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-400/25 bg-amber-400/10 px-4 py-2.5 text-xs text-amber-100">
                  <span>
                    Bu makale için tarayıcıda kaydedilmemiş bir yerel taslak
                    bulundu.
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleRestoreDraft}
                      className="inline-flex items-center gap-1 rounded border border-amber-300/40 bg-amber-300/15 px-2.5 py-1 font-medium hover:bg-amber-300/25"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Geri Yükle</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDismissDraft}
                      className="rounded border border-white/[0.12] px-2.5 py-1 text-[#d4d4d8] hover:text-white"
                    >
                      Sil
                    </button>
                  </div>
                </div>
              )}

              {/* Mobile Library Toggle (< lg) */}
              {!focusMode && (
                <div className="lg:hidden">
                  <button
                    type="button"
                    onClick={() => setMobileLibraryOpen((prev) => !prev)}
                    aria-expanded={mobileLibraryOpen}
                    className="flex w-full items-center justify-between rounded-xl border border-white/[0.1] bg-[#111114]/80 px-4 py-3 text-left text-xs font-medium text-[#f4f4f5]"
                  >
                    <span>
                      Kayıtlı Makaleler ve SEO Puanı ({articles.length}) ·{" "}
                      <span className="font-mono text-[#a1a1aa]">
                        %{seoEvaluation.score} SEO
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#a1a1aa] transition-transform ${
                        mobileLibraryOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )}

              <div className="grid gap-6 lg:grid-cols-12">
                {/* Left Sidebar: Library + SEO/GEO Coach */}
                {!focusMode && (
                  <aside
                    className={`${
                      mobileLibraryOpen ? "block" : "hidden"
                    } min-w-0 space-y-4 lg:col-span-3 lg:block`}
                  >
                    <div className="rounded-xl border border-white/[0.08] bg-[#111114]/75 p-4">
                      <div className="font-mono text-[11px] tracking-[0.12em] text-[#a1a1aa] uppercase">
                        Kayıtlı Makaleler ({filteredLibrary.length})
                      </div>

                      <div className="relative mt-3">
                        <Search
                          className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#71717a]"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={librarySearch}
                          onChange={(e) => setLibrarySearch(e.target.value)}
                          placeholder="Başlık, slug, etiket..."
                          aria-label="Kayıtlı makalelerde ara"
                          className="w-full rounded-md border border-white/[0.1] bg-[#08080a] py-1.5 pr-2.5 pl-8 text-xs text-[#f4f4f5] placeholder:text-[#71717a] focus:border-white/[0.28] focus:outline-none"
                        />
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[11px]">
                        {(
                          [
                            { id: "all", label: "Tümü" },
                            { id: "published", label: "Yayında" },
                            { id: "draft", label: "Taslak" },
                          ] as const
                        ).map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setLibraryStatusFilter(tab.id)}
                            className={`rounded px-2 py-1 transition-colors ${
                              libraryStatusFilter === tab.id
                                ? "bg-[#f4f4f5] font-medium text-[#08080a]"
                                : "border border-white/[0.08] text-[#a1a1aa] hover:text-[#f4f4f5]"
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      {loadingList ? (
                        <p className="mt-4 font-mono text-xs text-[#71717a]">
                          Yükleniyor...
                        </p>
                      ) : filteredLibrary.length === 0 ? (
                        <p className="mt-4 text-xs text-[#71717a]">
                          {articles.length === 0
                            ? "Henüz kayıtlı makale yok."
                            : "Eşleşen makale bulunamadı."}
                        </p>
                      ) : (
                        <div className="mt-3 max-h-[340px] space-y-2 overflow-y-auto pr-0.5">
                          {filteredLibrary.map((art) => {
                            const active = art.id === selectedId;
                            return (
                              <button
                                key={art.id}
                                type="button"
                                onClick={() => selectArticleForEdit(art)}
                                className={`w-full rounded-lg border p-3 text-left transition-colors ${
                                  active
                                    ? "border-white/[0.28] bg-white/[0.06]"
                                    : "border-white/[0.06] bg-[#08080a]/60 hover:border-white/[0.16]"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                                      art.status === "published"
                                        ? "bg-emerald-500/15 text-emerald-300"
                                        : "bg-white/[0.08] text-[#a1a1aa]"
                                    }`}
                                  >
                                    {art.status === "published"
                                      ? "Yayında"
                                      : "Taslak"}
                                  </span>
                                  <span className="font-mono text-[10px] text-[#71717a]">
                                    {art.language.toUpperCase()} ·{" "}
                                    {art.readingTimeMinutes} dk
                                  </span>
                                </div>
                                <div className="mt-1.5 line-clamp-2 break-words text-xs font-medium text-[#f4f4f5]">
                                  {art.title}
                                </div>
                                {art.journal && (
                                  <div className="mt-1 truncate font-mono text-[10px] text-[#a1a1aa]">
                                    {art.journal}
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Live SEO & GEO Score */}
                    <div className="rounded-xl border border-white/[0.08] bg-[#111114]/75 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-mono text-[11px] tracking-[0.12em] text-[#a1a1aa] uppercase">
                          SEO & GEO Skoru
                        </div>
                        <span
                          className={`font-mono text-xs font-semibold ${
                            seoEvaluation.score >= 80
                              ? "text-emerald-400"
                              : seoEvaluation.score >= 50
                                ? "text-amber-300"
                                : "text-[#a1a1aa]"
                          }`}
                        >
                          {seoEvaluation.score}/100
                        </span>
                      </div>

                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                        <div
                          className={`h-full transition-all duration-300 ${
                            seoEvaluation.score >= 80
                              ? "bg-emerald-400"
                              : seoEvaluation.score >= 50
                                ? "bg-amber-300"
                                : "bg-white/40"
                          }`}
                          style={{ width: `${seoEvaluation.score}%` }}
                        />
                      </div>

                      <ul className="mt-3 space-y-2 text-xs text-[#a1a1aa]">
                        {seoEvaluation.items.map((item) => (
                          <li
                            key={item.id}
                            title={item.hint}
                            className="flex items-start gap-2"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                item.passed
                                  ? "text-emerald-400"
                                  : "text-[#52525b]"
                              }`}
                            />
                            <div className="min-w-0">
                              <div className="text-[#d4d4d8]">{item.label}</div>
                              {!item.passed && (
                                <div className="text-[11px] text-[#71717a]">
                                  {item.hint}
                                </div>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Google SERP & GEO Citation Preview */}
                    <div className="rounded-xl border border-white/[0.08] bg-[#111114]/75 p-4">
                      <div className="font-mono text-[11px] tracking-[0.12em] text-[#a1a1aa] uppercase">
                        Arama / GEO Önizleme
                      </div>
                      <div className="mt-3 space-y-1 rounded-lg border border-white/[0.06] bg-[#08080a] p-3">
                        <div className="truncate font-mono text-[10px] text-[#71717a]">
                          omerasaf.dev/articles/{previewSlug}
                        </div>
                        <div className="line-clamp-2 break-words text-xs font-medium text-[#f4f4f5]">
                          {title.trim() || "Makale Başlığı"}
                        </div>
                        <p className="line-clamp-3 break-words text-[11px] leading-relaxed text-[#a1a1aa]">
                          {abstract.trim() ||
                            "Makalenin özeti burada görünecektir."}
                        </p>
                      </div>
                    </div>
                  </aside>
                )}

                {/* Right: Metadata + Markdown Studio */}
                <div
                  className={`min-w-0 space-y-4 ${
                    focusMode ? "lg:col-span-12" : "lg:col-span-9"
                  }`}
                >
                  {/* Metadata Grid (hidden in Focus Mode) */}
                  {!focusMode && (
                    <div className="rounded-xl border border-white/[0.08] bg-[#111114]/75 p-4 sm:p-5">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <div className="flex items-center justify-between gap-2">
                            <label
                              htmlFor="art-title"
                              className="font-mono text-[11px] text-[#a1a1aa]"
                            >
                              Makale Başlığı *
                            </label>
                            <span
                              className={`font-mono text-[10px] ${
                                title.trim().length > 200
                                  ? "text-red-400"
                                  : "text-[#71717a]"
                              }`}
                            >
                              {title.trim().length}/200
                            </span>
                          </div>
                          <input
                            id="art-title"
                            type="text"
                            maxLength={200}
                            value={title}
                            onChange={(e) => handleTitleChange(e.target.value)}
                            placeholder="Örn: Dağıtık Sistemlerde CQRS ve Tutarlılık Analizi"
                            className="mt-1.5 w-full rounded-md border border-white/[0.1] bg-[#08080a] px-3 py-2 text-sm text-[#f4f4f5] focus:border-white/[0.3] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="art-slug"
                            className="block font-mono text-[11px] text-[#a1a1aa]"
                          >
                            URL Slug (/articles/...)
                          </label>
                          <input
                            id="art-slug"
                            type="text"
                            maxLength={140}
                            value={slug}
                            onChange={(e) => {
                              setSlugTouched(true);
                              setSlug(slugify(e.target.value));
                            }}
                            placeholder="dagitik-sistemlerde-cqrs"
                            className="mt-1.5 w-full rounded-md border border-white/[0.1] bg-[#08080a] px-3 py-2 font-mono text-xs text-[#f4f4f5] focus:border-white/[0.3] focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="art-lang"
                              className="block font-mono text-[11px] text-[#a1a1aa]"
                            >
                              Dil
                            </label>
                            <select
                              id="art-lang"
                              value={language}
                              onChange={(e) =>
                                setLanguage(e.target.value as ArticleLanguage)
                              }
                              className="mt-1.5 w-full rounded-md border border-white/[0.1] bg-[#08080a] px-3 py-2 text-xs text-[#f4f4f5] focus:border-white/[0.3] focus:outline-none"
                            >
                              <option value="tr">Türkçe</option>
                              <option value="en">English</option>
                            </select>
                          </div>
                          <div>
                            <label
                              htmlFor="art-status"
                              className="block font-mono text-[11px] text-[#a1a1aa]"
                            >
                              Durum
                            </label>
                            <select
                              id="art-status"
                              value={status}
                              onChange={(e) =>
                                setStatus(e.target.value as ArticleStatus)
                              }
                              className="mt-1.5 w-full rounded-md border border-white/[0.1] bg-[#08080a] px-3 py-2 text-xs text-[#f4f4f5] focus:border-white/[0.3] focus:outline-none"
                            >
                              <option value="draft">Taslak</option>
                              <option value="published">Yayında</option>
                            </select>
                          </div>
                        </div>

                        <div className="sm:col-span-2">
                          <div className="flex items-center justify-between gap-2">
                            <label
                              htmlFor="art-abstract"
                              className="font-mono text-[11px] text-[#a1a1aa]"
                            >
                              Özet / Abstract * (SEO Meta & GEO AI Özet)
                            </label>
                            <span
                              className={`font-mono text-[10px] ${
                                abstract.trim().length > 600
                                  ? "text-red-400"
                                  : "text-[#71717a]"
                              }`}
                            >
                              {abstract.trim().length}/600
                            </span>
                          </div>
                          <textarea
                            id="art-abstract"
                            rows={2}
                            maxLength={600}
                            value={abstract}
                            onChange={(e) => setAbstract(e.target.value)}
                            placeholder="Makalenin temel tezini, yöntemini ve bulgusunu 1-2 cümlede özetleyin..."
                            className="mt-1.5 w-full resize-none rounded-md border border-white/[0.1] bg-[#08080a] px-3 py-2 text-sm text-[#f4f4f5] focus:border-white/[0.3] focus:outline-none"
                          />
                        </div>

                        {/* Interactive Tag Chips */}
                        <div className="sm:col-span-2">
                          <div className="flex items-center justify-between gap-2">
                            <label
                              htmlFor="art-tags"
                              className="font-mono text-[11px] text-[#a1a1aa]"
                            >
                              Etiketler (Enter veya virgül ile ekleyin)
                            </label>
                            <span className="font-mono text-[10px] text-[#71717a]">
                              {tags.length}/15
                            </span>
                          </div>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#08080a] px-2.5 py-2 focus-within:border-white/[0.3]">
                            {tags.map((t) => (
                              <span
                                key={t}
                                className="inline-flex items-center gap-1 rounded border border-white/[0.12] bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-[#f4f4f5]"
                              >
                                <span>{t}</span>
                                <button
                                  type="button"
                                  onClick={() => removeTag(t)}
                                  aria-label={`${t} etiketini kaldır`}
                                  className="text-[#a1a1aa] hover:text-white"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </span>
                            ))}
                            <input
                              id="art-tags"
                              type="text"
                              value={tagDraft}
                              disabled={tags.length >= 15}
                              onChange={(e) => setTagDraft(e.target.value)}
                              onKeyDown={handleTagKeyDown}
                              onBlur={() => {
                                if (tagDraft.trim()) {
                                  addTagsFromInput(tagDraft);
                                }
                              }}
                              placeholder={
                                tags.length >= 15
                                  ? "Maksimum 15 etiket"
                                  : "AI, Distributed Systems, .NET"
                              }
                              className="min-w-[160px] flex-1 bg-transparent text-xs text-[#f4f4f5] placeholder:text-[#71717a] focus:outline-none disabled:opacity-50"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="art-journal"
                            className="block font-mono text-[11px] text-[#a1a1aa]"
                          >
                            Yayınlandığı Dergi / Platform (Opsiyonel)
                          </label>
                          <input
                            id="art-journal"
                            type="text"
                            maxLength={300}
                            value={journal}
                            onChange={(e) => setJournal(e.target.value)}
                            placeholder="Örn: arXiv, IEEE, DergiPark, Medium"
                            className="mt-1.5 w-full rounded-md border border-white/[0.1] bg-[#08080a] px-3 py-2 text-xs text-[#f4f4f5] focus:border-white/[0.3] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="art-journal-url"
                            className="block font-mono text-[11px] text-[#a1a1aa]"
                          >
                            Dergi / Platform Linki (Opsiyonel)
                          </label>
                          <input
                            id="art-journal-url"
                            type="url"
                            maxLength={300}
                            value={journalUrl}
                            onChange={(e) => setJournalUrl(e.target.value)}
                            placeholder="https://..."
                            className="mt-1.5 w-full rounded-md border border-white/[0.1] bg-[#08080a] px-3 py-2 font-mono text-xs text-[#f4f4f5] focus:border-white/[0.3] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-2 lg:col-span-1">
                          <label
                            htmlFor="art-doi"
                            className="block font-mono text-[11px] text-[#a1a1aa]"
                          >
                            DOI (Opsiyonel)
                          </label>
                          <input
                            id="art-doi"
                            type="text"
                            maxLength={300}
                            value={doi}
                            onChange={(e) => setDoi(e.target.value)}
                            placeholder="10.xxxx/xxxxx"
                            className="mt-1.5 w-full rounded-md border border-white/[0.1] bg-[#08080a] px-3 py-2 font-mono text-xs text-[#f4f4f5] focus:border-white/[0.3] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Markdown Toolbar & View Switcher */}
                  <div className="rounded-xl border border-white/[0.08] bg-[#111114]/75">
                    <div className="flex flex-col gap-2.5 border-b border-white/[0.08] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
                      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 font-mono text-xs sm:flex-wrap sm:pb-0">
                        <button
                          type="button"
                          onClick={() => insertMarkdown("## ", "", "Başlık")}
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          H2
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            insertMarkdown("### ", "", "Alt Başlık")
                          }
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          H3
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdown("**", "**", "kalın")}
                          title="Ctrl/Cmd + B"
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          Bold
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdown("*", "*", "italik")}
                          title="Ctrl/Cmd + I"
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          Italic
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdown("`", "`", "kod")}
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          Code
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            insertMarkdown("```ts\n", "\n```", "// code")
                          }
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          Block
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdown("$", "$", "E = mc^2")}
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          $Math$
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            insertMarkdown("$$\n", "\n$$", "\\sum_{i=1}^n x_i")
                          }
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          $$Block$$
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            insertMarkdown(
                              "\n| Sütun 1 | Sütun 2 |\n| :--- | :--- |\n| Değer 1 | Değer 2 |\n"
                            )
                          }
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          Table
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdown("> ", "", "Alıntı")}
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          Quote
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdown("- ", "", "Madde")}
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          List
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            insertMarkdown("[", "](https://)", "Bağlantı")
                          }
                          title="Ctrl/Cmd + K"
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          Link
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            insertMarkdown(
                              "![",
                              "](https://)",
                              "Görsel açıklaması"
                            )
                          }
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          Image
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            insertMarkdown("[^1]\n\n[^1]: ", "", "Kaynak detayı")
                          }
                          className="shrink-0 rounded border border-white/[0.08] px-2 py-1 text-[#d4d4d8] hover:bg-white/[0.06]"
                        >
                          Footnote
                        </button>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
                        <select
                          aria-label="Şablon uygula"
                          defaultValue=""
                          onChange={(e) => {
                            if (e.target.value) {
                              handleTemplateSelect(e.target.value);
                              e.target.value = "";
                            }
                          }}
                          className="rounded-md border border-white/[0.1] bg-[#08080a] px-2 py-1 font-mono text-[11px] text-[#d4d4d8] focus:border-white/[0.3] focus:outline-none"
                        >
                          <option value="">Şablon Seç...</option>
                          {ARTICLE_TEMPLATES.map((tpl) => (
                            <option key={tpl.id} value={tpl.id}>
                              {tpl.label}
                            </option>
                          ))}
                        </select>

                        <div className="inline-flex rounded-md border border-white/[0.1] p-0.5 font-mono text-[11px]">
                          {(["edit", "split", "preview"] as const).map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setViewMode(m)}
                              className={`rounded px-2.5 py-1 capitalize ${
                                m === "split" ? "hidden lg:inline-block" : ""
                              } ${
                                viewMode === m
                                  ? "bg-[#f4f4f5] font-medium text-[#08080a]"
                                  : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Split Editor / Preview Panes */}
                    <div
                      className={`grid ${
                        viewMode === "split"
                          ? "grid-cols-1 lg:grid-cols-2"
                          : "grid-cols-1"
                      }`}
                    >
                      {viewMode !== "preview" && (
                        <textarea
                          ref={textareaRef}
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          onKeyDown={handleTextareaKeyDown}
                          rows={focusMode ? 28 : 22}
                          aria-label="Markdown içeriği"
                          className={`min-w-0 w-full resize-y bg-[#08080a]/70 p-4 font-mono text-xs leading-relaxed text-[#f4f4f5] focus:outline-none ${
                            viewMode === "split"
                              ? "border-b border-white/[0.08] lg:border-r lg:border-b-0"
                              : ""
                          }`}
                        />
                      )}

                      {viewMode !== "edit" && (
                        <div
                          className={`min-w-0 overflow-y-auto p-4 sm:p-5 ${
                            focusMode ? "max-h-[700px]" : "max-h-[540px]"
                          }`}
                        >
                          <div className="mb-3 flex items-center gap-1.5 font-mono text-[10px] text-[#71717a] uppercase">
                            <Eye className="h-3 w-3" aria-hidden="true" />
                            <span>Canlı Önizleme</span>
                          </div>
                          <MarkdownRenderer content={content} />
                        </div>
                      )}
                    </div>

                    {/* Editor Status Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] px-4 py-2 font-mono text-[11px] text-[#71717a]">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span>{wordCount} kelime</span>
                        <span>·</span>
                        <span>~{readingMinutes} dk okuma</span>
                        <span>·</span>
                        <span
                          className={
                            content.length > 200000 ? "text-red-400" : ""
                          }
                        >
                          {content.length.toLocaleString("tr-TR")}/200.000 kr.
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="hidden sm:inline">
                          Ctrl/Cmd + S ile kaydet
                        </span>
                        <span
                          className={
                            isDirty ? "text-amber-300" : "text-emerald-400"
                          }
                        >
                          {isDirty ? "Taslak senkron bekliyor" : "Güncel"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <div>
                      {selectedArticle && (
                        <button
                          type="button"
                          onClick={handleDelete}
                          disabled={saving}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-red-500/30 px-3.5 py-2 text-xs font-medium text-red-300 hover:bg-red-500/10 disabled:opacity-50 sm:w-auto"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Sil</span>
                        </button>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2.5 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => handleSave("draft")}
                        disabled={saving}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-white/[0.16] px-4 py-2 text-xs font-medium text-[#f4f4f5] hover:bg-white/[0.05] disabled:opacity-50 sm:flex-none"
                      >
                        <Save className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Taslak Olarak Kaydet</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSave("published")}
                        disabled={saving}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#f4f4f5] px-5 py-2 text-xs font-semibold text-[#08080a] transition-opacity hover:opacity-90 disabled:opacity-50 sm:flex-none"
                      >
                        <span>{saving ? "Kaydediliyor..." : "Yayınla"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
