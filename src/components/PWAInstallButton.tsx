import { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";
import { usePWAInstall } from "../hooks/usePWAInstall";
import { useI18n } from "../i18n/I18nContext";

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { t } = useI18n();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowIOSGuide(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [showIOSGuide]);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="karam-nav-pill karam-no-sheen inline-flex min-h-[42px] items-center justify-center gap-2 px-5 py-2 font-body-serif text-[14px] font-bold text-[#1a1204] active:scale-[0.97]"
      >
        <Download className="h-4 w-4 shrink-0 text-[#1a1204]" strokeWidth={2.4} aria-hidden="true" />
        <span>{t.pwa.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="karam-liquid-pill inline-flex min-h-[38px] items-center justify-center gap-2 rounded-full px-4 py-1.5 font-body-serif text-[13px] font-semibold text-[#fbf0c4]"
        >
          <Share className="h-3.5 w-3.5 shrink-0 text-[#e7c673]" strokeWidth={2.3} aria-hidden="true" />
          <span>{t.pwa.installOnIOS}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.pwa.iosTitle}
            className="fixed inset-0 z-[10001] flex items-center justify-center bg-[#00140f]/80 p-4 backdrop-blur-sm"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="karam-liquid-glass relative w-full max-w-sm rounded-[24px] p-6 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label={t.meta.close}
                onClick={() => setShowIOSGuide(false)}
                className="absolute top-3.5 end-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#e7c673]/50 text-[#fbf0c4] hover:bg-[#003b2c]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <h3 className="font-display-serif text-lg font-bold text-[#fbf0c4]">
                {t.pwa.iosTitle}
              </h3>
              <p className="font-body-serif mt-3 text-[14px] leading-relaxed text-[#f3dc93]">
                {t.pwa.iosStep1}
                <br />
                {t.pwa.iosStep2}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="karam-gold-btn karam-no-sheen mt-5 w-full rounded-full py-2.5 font-body-serif text-sm font-bold text-[#1a1204]"
              >
                {t.meta.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
