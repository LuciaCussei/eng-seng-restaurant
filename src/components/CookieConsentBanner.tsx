import { useCallback, useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";
import { useI18n } from "../i18n/I18nContext";
import {
  getCookieConsent,
  onOpenCookiePreferences,
  setCookieConsent,
} from "../utils/cookieConsent";

/**
 * Compact, non-blocking bottom cookie notice bar.
 * Never locks scroll, dims the screen, or obscures page content.
 */
export function CookieConsentBanner() {
  const { t } = useI18n();
  const [visible, setVisible] = useState<boolean>(() => getCookieConsent() === null);
  const [canDismiss, setCanDismiss] = useState<boolean>(false);

  const openFromFooter = useCallback(() => {
    setCanDismiss(getCookieConsent() !== null);
    setVisible(true);
  }, []);

  useEffect(() => onOpenCookiePreferences(openFromFooter), [openFromFooter]);

  useEffect(() => {
    if (!visible || !canDismiss) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [visible, canDismiss]);

  const handleAccept = () => {
    setCookieConsent("accepted");
    setVisible(false);
  };

  const handleDecline = () => {
    setCookieConsent("rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t.cookies.barAria}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[9500] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4"
    >
      <div className="karam-cookie-enter karam-liquid-glass pointer-events-auto mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-4 gap-y-2.5 rounded-2xl px-3.5 py-2.5 text-[#f4e4b5] shadow-[0_14px_40px_rgba(0,0,0,0.48)] sm:flex-nowrap sm:px-4 sm:py-3">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e7c673]/50 bg-[#e7c673]/14 text-[#e7c673]"
            aria-hidden="true"
          >
            <Cookie className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
          <p className="font-ui min-w-0 text-[12px] leading-snug text-[#f2e2b8]/92 sm:text-[12.5px]">
            {t.cookies.barText}
          </p>
        </div>

        <div className="flex w-full shrink-0 items-center justify-end gap-2 sm:w-auto">
          <button
            type="button"
            onClick={handleDecline}
            className="karam-nav-pill karam-no-sheen rounded-full px-3.5 py-1.5 font-ui text-[11.5px] font-semibold text-[#111111] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.cookies.decline}
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="karam-gold-btn rounded-full px-4 py-1.5 font-ui text-[11.5px] font-bold text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.cookies.accept}
          </button>
          {canDismiss && (
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label={t.cookies.closeAria}
              className="karam-social-btn karam-no-sheen flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#111111] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2.3} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
