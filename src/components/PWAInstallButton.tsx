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
        className="font-ui inline-flex items-center justify-center gap-1.5 text-[13px] font-medium text-white/90 underline decoration-white/50 underline-offset-4 transition hover:text-white hover:decoration-white active:scale-[0.98]"
      >
        <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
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
          className="font-ui inline-flex items-center justify-center gap-1.5 text-[13px] font-medium text-white/90 underline decoration-white/50 underline-offset-4 transition hover:text-white hover:decoration-white"
        >
          <Share className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{t.pwa.installOnIOS}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.pwa.iosTitle}
            className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/70 p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="relative w-full max-w-sm rounded-[24px] bg-white p-6 text-center text-[#111111] shadow-[0_12px_36px_rgba(0,0,0,0.3)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label={t.meta.close}
                onClick={() => setShowIOSGuide(false)}
                className="absolute top-3.5 end-3.5 flex h-8 w-8 items-center justify-center rounded-full text-[#525252] transition hover:bg-[#f4f4f5] hover:text-[#111111]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <h3 className="font-ui text-lg font-semibold text-[#111111]">
                {t.pwa.iosTitle}
              </h3>
              <p className="font-ui mt-3 text-[14px] leading-relaxed text-[#525252]">
                {t.pwa.iosStep1}
                <br />
                {t.pwa.iosStep2}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="font-ui mt-5 w-full rounded-full bg-[#111111] py-2.5 text-sm font-semibold text-white transition hover:bg-[#262626]"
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
