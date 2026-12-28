import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useI18n } from "../i18n/I18nContext";
import { preloadImage } from "../utils/imagePreloader";
import { SafeImage } from "./SafeImage";

export interface LightboxItem {
  id: string;
  image: string;
  alt: string;
  caption?: string;
  price?: string;
  roundCorners?: boolean;
  imgClassName?: string;
}

interface DishLightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function DishLightbox({ items, activeIndex, onClose, onChangeIndex }: DishLightboxProps) {
  const { t } = useI18n();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight" && activeIndex !== null) {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft" && activeIndex !== null) {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const prevIdx = (activeIndex - 1 + items.length) % items.length;
    const nextIdx = (activeIndex + 1) % items.length;
    if (items.length > 1) {
      [prevIdx, nextIdx].forEach((idx) => {
        preloadImage(items[idx].image, true);
      });
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null || typeof document === "undefined") return null;

  const current = items[activeIndex];
  const handlePrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const handleNext = () => onChangeIndex((activeIndex + 1) % items.length);

  return createPortal(
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center overscroll-contain touch-none bg-[#001a13]/92 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.lightbox.viewerAria}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t.lightbox.closeAria}
        className="karam-social-btn absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full"
      >
        <X className="h-6 w-6 text-[#1a1204]" strokeWidth={2.6} />
      </button>

      <div
        className="relative flex w-full max-w-lg flex-col items-center md:max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="karam-lightbox-enter relative w-full overflow-hidden rounded-2xl border-2 border-[#e7c673] bg-[#002b20] shadow-2xl">
          <SafeImage
            key={current.image}
            src={current.image}
            fallbackSrc={current.image}
            alt={current.alt}
            decoding="async"
            className={`block max-h-[76dvh] w-full bg-[#001f17] object-contain ${
              current.roundCorners ? "rounded-[9%]" : ""
            } ${current.imgClassName ?? ""}`}
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.lightbox.prevAria}
                className="karam-social-btn absolute top-1/2 left-2.5 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full"
              >
                <ChevronLeft className="h-6 w-6 text-[#1a1204]" strokeWidth={2.6} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.lightbox.nextAria}
                className="karam-social-btn absolute top-1/2 right-2.5 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full"
              >
                <ChevronRight className="h-6 w-6 text-[#1a1204]" strokeWidth={2.6} />
              </button>
            </>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-base font-semibold text-[#f3dc93]">
          {current.caption && <span>{current.caption}</span>}
          {current.price && (
            <span dir="ltr" className="font-bold tabular-nums text-[#fbf0c4]">{current.price}</span>
          )}
          <span className="tabular-nums text-[#e0bf6c]">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
