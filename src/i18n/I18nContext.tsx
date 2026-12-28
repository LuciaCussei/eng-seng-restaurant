import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getLanguageDef,
  normalizeLanguageCode,
  type LanguageCode,
  type LanguageDefinition,
} from "./languages";
import { getTranslationsForCode, type UiTranslations } from "./translations";

interface I18nContextValue {
  language: LanguageDefinition;
  code: LanguageCode;
  isRtl: boolean;
  t: UiTranslations;
  setLanguageCode: (code: string) => void;
}

const STORAGE_KEY = "eng-seng-language";

function readInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return normalizeLanguageCode(saved);
  } catch {
    // Ignore privacy-mode storage errors
  }
  return "en";
}

const I18nContext = createContext<I18nContextValue | null>(null);

const SCRIPT_FONT_URLS: Partial<Record<LanguageCode, string>> = {
  zh: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600;700&display=swap",
  ta: "https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;600;700&display=swap",
};

function ensureScriptFont(code: LanguageCode) {
  if (typeof document === "undefined") return;
  const href = SCRIPT_FONT_URLS[code];
  if (!href) return;
  const id = `font-script-${code}`;
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState<LanguageCode>(() => readInitialLanguage());

  const language = useMemo(() => getLanguageDef(code), [code]);
  const t = useMemo(() => getTranslationsForCode(code), [code]);
  const isRtl = language.dir === "rtl";

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language.code);
    } catch {
      // Ignore storage quota errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = language.code;
      document.documentElement.dir = language.dir;
      document.title = t.meta.title;
      ensureScriptFont(language.code);
    }
  }, [language, t.meta.title]);

  const setLanguageCode = useCallback((nextCode: string) => {
    setCode(normalizeLanguageCode(nextCode));
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({ language, code: language.code, isRtl, t, setLanguageCode }),
    [language, isRtl, t, setLanguageCode]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return ctx;
}
