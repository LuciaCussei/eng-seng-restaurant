export type LanguageCode = "en" | "zh" | "ms" | "ta";

export interface LanguageDefinition {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  shortCode: string;
  flag: string;
  dir: "ltr" | "rtl";
  isTranslated: boolean;
}

/**
 * All 4 official languages of Singapore (shared by header selector and mobile fullscreen menu):
 * 1. English (default)
 * 2. 中文 (Chinese Simplified)
 * 3. Bahasa Melayu (Malay)
 * 4. தமிழ் (Tamil)
 */
export const SUPPORTED_LANGUAGES: LanguageDefinition[] = [
  {
    code: "en",
    label: "English",
    nativeLabel: "English",
    shortCode: "EN",
    flag: "🇸🇬",
    dir: "ltr",
    isTranslated: true,
  },
  {
    code: "zh",
    label: "Chinese",
    nativeLabel: "中文",
    shortCode: "中文",
    flag: "🇸🇬",
    dir: "ltr",
    isTranslated: true,
  },
  {
    code: "ms",
    label: "Bahasa Melayu",
    nativeLabel: "Melayu",
    shortCode: "MS",
    flag: "🇸🇬",
    dir: "ltr",
    isTranslated: true,
  },
  {
    code: "ta",
    label: "Tamil",
    nativeLabel: "தமிழ்",
    shortCode: "TA",
    flag: "🇸🇬",
    dir: "ltr",
    isTranslated: true,
  },
];

export const LANGUAGE_MAP = new Map<string, LanguageDefinition>(
  SUPPORTED_LANGUAGES.map((lang) => [lang.code, lang])
);

export function normalizeLanguageCode(code: string | null | undefined): LanguageCode {
  if (code === "zh" || code === "zh-SG" || code === "zh-CN") return "zh";
  if (code === "ms" || code === "ms-SG" || code === "ms-MY") return "ms";
  if (code === "ta" || code === "ta-SG" || code === "ta-IN") return "ta";
  return "en";
}

export function getLanguageDef(code: string): LanguageDefinition {
  return LANGUAGE_MAP.get(normalizeLanguageCode(code)) ?? SUPPORTED_LANGUAGES[0];
}
