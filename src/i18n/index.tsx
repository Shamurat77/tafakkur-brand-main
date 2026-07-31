import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { uz, type Dict } from "./uz";
import { ru } from "./ru";

export type Lang = "uz" | "ru";

export const LANGS: Lang[] = ["uz", "ru"];

const DICTS: Record<Lang, Dict> = { uz, ru };

const STORAGE_KEY = "tafakkur-lang";
const DEFAULT_LANG: Lang = "uz";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLang(value: unknown): value is Lang {
  return value === "uz" || value === "ru";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Server va birinchi klient renderi bir xil bo'lishi uchun har doim "uz" dan
  // boshlanadi — saqlangan til effektda o'qiladi (hydration mismatch bo'lmaydi).
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    let next: Lang | null = null;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLang(saved)) next = saved;
    } catch {
      /* localStorage o'chirilgan bo'lishi mumkin */
    }
    if (!next && typeof navigator !== "undefined") {
      const browser = navigator.language?.toLowerCase() ?? "";
      if (browser.startsWith("ru")) next = "ru";
    }
    if (next && next !== DEFAULT_LANG) setLangState(next);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = DICTS[lang].htmlLang;
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: DICTS[lang] }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

const FALLBACK: LanguageContextValue = {
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: DICTS[DEFAULT_LANG],
};

export function useLanguage(): LanguageContextValue {
  // Provider bo'lmagan holatda ham (masalan xatolik chegarasi ichida)
  // sahifa ishlashda davom etadi — o'zbekcha matnlarga qaytadi.
  return useContext(LanguageContext) ?? FALLBACK;
}

/** Faqat matnlar kerak bo'lganda qisqa yo'l: const t = useT(); */
export function useT(): Dict {
  return useLanguage().t;
}

/**
 * Yillarni tilga mos ko'rinishda chiqaradi.
 * uz: "18 yil" | ru: "18 лет", "24 года", "31 год"
 */
export function formatYears(years: number, lang: Lang): string {
  if (lang === "uz") return `${years} yil`;

  const mod10 = years % 10;
  const mod100 = years % 100;
  if (mod10 === 1 && mod100 !== 11) return `${years} год`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${years} года`;
  return `${years} лет`;
}

function setMetaContent(selector: string, content: string) {
  const el = document.head.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute("content", content);
}

/**
 * Sahifa <title> va description'ini tanlangan tilga moslaydi.
 * SSR paytida route head() dagi o'zbekcha matn ishlatiladi (asosiy SEO tili),
 * klientda esa til almashtirilganda yangilanadi.
 */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
  }, [title, description]);
}
