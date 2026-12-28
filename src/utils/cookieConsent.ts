export type CookieConsentDecision = "accepted" | "rejected" | "custom";
export type CookieCategory = "necessary" | "analytics" | "marketing";

export interface CookieConsentState {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  decision: CookieConsentDecision;
  updatedAt: string;
  version: number;
}

const CONSENT_VERSION = 2;
const STORAGE_KEY = "eng_seng_cookie_consent_v1";
const COOKIE_NAME = "eng_seng_cookie_consent";
const CONSENT_EVENT = "eng-seng-cookie-consent-change";
const OPEN_PREFERENCES_EVENT = "eng-seng-open-cookie-preferences";

declare global {
  interface Window {
    __ENG_SENG_COOKIE_CONSENT__?: CookieConsentState;
  }
}

function isValidDecision(value: unknown): value is CookieConsentDecision {
  return value === "accepted" || value === "rejected" || value === "custom";
}

function isValidConsent(value: unknown): value is CookieConsentState {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    candidate.necessary === true &&
    typeof candidate.analytics === "boolean" &&
    typeof candidate.marketing === "boolean" &&
    isValidDecision(candidate.decision) &&
    typeof candidate.updatedAt === "string"
  );
}

function normalizeConsent(raw: Record<string, unknown>): CookieConsentState | null {
  if (!isValidConsent(raw)) return null;
  const analytics = raw.analytics;
  const marketing = raw.marketing;
  let decision: CookieConsentDecision = raw.decision;
  if (decision === "accepted" && (!analytics || !marketing)) {
    decision = analytics || marketing ? "custom" : "rejected";
  } else if (decision === "rejected" && (analytics || marketing)) {
    decision = analytics && marketing ? "accepted" : "custom";
  }
  return {
    necessary: true,
    analytics,
    marketing,
    decision,
    updatedAt: raw.updatedAt,
    version: typeof raw.version === "number" ? raw.version : 1,
  };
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
  if (value.startsWith("custom:")) {
    const parts = value.split(":");
    if (parts.length === 3 && (parts[1] === "0" || parts[1] === "1") && (parts[2] === "0" || parts[2] === "1")) {
      const analytics = parts[1] === "1";
      const marketing = parts[2] === "1";
      return {
        necessary: true,
        analytics,
        marketing,
        decision: analytics && marketing ? "accepted" : !analytics && !marketing ? "rejected" : "custom",
        updatedAt: "",
        version: CONSENT_VERSION,
      };
    }
  }
  return null;
}

function writeConsentCookie(state: CookieConsentState): void {
  if (typeof document === "undefined") return;
  const maxAge = 60 * 60 * 24 * 365; // 1 year
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:" ? "; Secure" : "";
  const encoded =
    state.decision === "custom"
      ? `custom:${state.analytics ? "1" : "0"}:${state.marketing ? "1" : "0"}`
      : state.decision;
  document.cookie = `${COOKIE_NAME}=${encoded}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}

function persistConsent(nextState: CookieConsentState): CookieConsentState {
  if (typeof window !== "undefined") {
    window.__ENG_SENG_COOKIE_CONSENT__ = nextState;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore privacy-mode or storage quota errors
    }
    writeConsentCookie(nextState);
    window.dispatchEvent(new CustomEvent<CookieConsentState>(CONSENT_EVENT, { detail: nextState }));
  }
  return nextState;
}

export function getCookieConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const normalized = normalizeConsent(parsed as Record<string, unknown>);
        if (normalized) {
          window.__ENG_SENG_COOKIE_CONSENT__ = normalized;
          return normalized;
        }
      }
    }
  } catch {
    // Fallback to strictly-necessary consent cookie below
  }
  const cookieState = readConsentCookie();
  if (cookieState) {
    window.__ENG_SENG_COOKIE_CONSENT__ = cookieState;
  }
  return cookieState;
}

export function setCookieConsent(
  decision: Exclude<CookieConsentDecision, "custom">,
): CookieConsentState {
  const allowNonEssential = decision === "accepted";
  return persistConsent({
    necessary: true,
    analytics: allowNonEssential,
    marketing: allowNonEssential,
    decision,
    updatedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  });
}

export function setCustomCookieConsent(preferences: {
  analytics: boolean;
  marketing: boolean;
}): CookieConsentState {
  const analytics = Boolean(preferences.analytics);
  const marketing = Boolean(preferences.marketing);
  const decision: CookieConsentDecision =
    analytics && marketing ? "accepted" : !analytics && !marketing ? "rejected" : "custom";
  return persistConsent({
    necessary: true,
    analytics,
    marketing,
    decision,
    updatedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  });
}

export function hasConsentFor(category: CookieCategory): boolean {
  if (category === "necessary") return true;
  const state = getCookieConsent();
  if (!state) return false;
  return Boolean(state[category]);
}

export function hasNonEssentialConsent(): boolean {
  const state = getCookieConsent();
  return Boolean(state && (state.analytics || state.marketing));
}

export function onCookieConsentChange(
  listener: (state: CookieConsentState) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = (event: Event) => {
    const custom = event as CustomEvent<CookieConsentState>;
    if (custom.detail && isValidConsent(custom.detail)) {
      listener(custom.detail);
    }
  };
  window.addEventListener(CONSENT_EVENT, handler);
  return () => window.removeEventListener(CONSENT_EVENT, handler);
}

/**
 * Re-opens the cookie consent modal from footer or settings links anywhere in the app.
 */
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

/**
 * Ensures any optional script, tracker, or cookie is only activated
 * after the visitor explicitly consents to the matching category.
 */
export function runWithCookieConsent(
  callback: () => void,
  category: Exclude<CookieCategory, "necessary"> | "any" = "any",
): () => void {
  const isAllowed = (state: CookieConsentState | null): boolean => {
    if (!state) return false;
    if (category === "any") return state.analytics || state.marketing;
    return Boolean(state[category]);
  };

  if (isAllowed(getCookieConsent())) {
    callback();
    return () => {};
  }
  let executed = false;
  return onCookieConsentChange((state) => {
    if (!executed && isAllowed(state)) {
      executed = true;
      callback();
    }
  });
}
