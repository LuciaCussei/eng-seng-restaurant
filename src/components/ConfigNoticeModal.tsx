import { useEffect } from "react";
import { X, Settings } from "lucide-react";
import { useI18n } from "../i18n/I18nContext";

interface ConfigNoticeModalProps {
  title: string;
  message: string;
  onClose: () => void;
}

export function ConfigNoticeModal({ title, message, onClose }: ConfigNoticeModalProps) {
  const { t } = useI18n();
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 px-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="config-notice-title"
      onClick={onClose}
    >
      <div
        className="karam-lightbox-enter karam-liquid-glass w-full max-w-md rounded-2xl p-6 text-[#f3dc93]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Settings className="h-5 w-5 text-[#e7c673]" aria-hidden="true" />
            <h3 id="config-notice-title" className="font-display-serif text-xl font-bold text-[#fbf0c4]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.meta.close}
            className="karam-social-btn flex h-8 w-8 items-center justify-center rounded-full"
          >
            <X className="h-4 w-4 text-[#111111]" strokeWidth={2.6} />
          </button>
        </div>
        <p className="text-[15px] leading-relaxed text-[#f3dc93]">{message}</p>
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="karam-gold-btn rounded-full px-6 py-2.5 text-[15px] font-bold text-[#111111]"
          >
            {t.meta.close}
          </button>
        </div>
      </div>
    </div>
  );
}
