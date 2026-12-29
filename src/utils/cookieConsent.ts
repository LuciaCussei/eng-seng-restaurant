export type CookieConsentDecision = "accepted" | "rejected";

export interface CookieConsentState {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  decision: CookieConsentDecision;
  updatedAt: string;
  version: number;
}

const CONSENT_VERSION = 3;
const STORAGE_KEY = "eng_seng_cookie_consent_v3";
const COOKIE_NAME = "eng_seng_cookie_consent_v3";
const OPEN_PREFERENCES_EVENT = "eng-seng-open-cookie-preferences";

function isValidConsent(value: unknown): value is CookieConsentState {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    candidate.necessary === true &&
    candidate.version === CONSENT_VERSION &&
    typeof candidate.analytics === "boolean" &&
    typeof candidate.marketing === "boolean" &&
    (candidate.decision === "accepted" || candidate.decision === "rejected") &&
    typeof candidate.updatedAt === "string"
  );
}

function readConsentCookie(): CookieConsentState | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${COOKIE_NAME}=`));
  if (!match) return null;
  const value = match.slice(COOKIE_NAME.length + 1);
  if (value === "accepted" || value === "rejected") {
    const allow = value === "accepted";
    return {
      necessary: true,
      analytics: allow,
      marketing: allow,
      decision: value,
      updatedAt: "",
      version: CONSENT_VERSION,
    };
  }
  return null;
}

export function getCookieConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isValidConsent(parsed)) return parsed;
    }
  } catch {
    // Fallback to cookie below
  }
  return readConsentCookie();
}

export function setCookieConsent(decision: CookieConsentDecision): CookieConsentState {
  const allowNonEssential = decision === "accepted";
  const nextState: CookieConsentState = {
    necessary: true,
    analytics: allowNonEssential,
    marketing: allowNonEssential,
    decision,
    updatedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore storage quota errors
    }
    if (typeof document !== "undefined") {
      const maxAge = 60 * 60 * 24 * 365;
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${COOKIE_NAME}=${decision}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
    }
  }
  return nextState;
}

export function openCookiePreferences(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_PREFERENCES_EVENT));
}

export function onOpenCookiePreferences(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => listener();
  window.addEventListener(OPEN_PREFERENCES_EVENT, handler);
  return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, handler);
}
