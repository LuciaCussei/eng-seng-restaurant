import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useI18n } from "../i18n/I18nContext";
import { SUPPORTED_LANGUAGES, type LanguageDefinition } from "../i18n/languages";

interface LanguageSelectorProps {
  compact?: boolean;
  onSelectLanguage?: (code: string) => void;
}

interface DropdownCoords {
  top: number;
  right?: number;
  left?: number;
}

export function LanguageSelector({
  compact = false,
  onSelectLanguage,
}: LanguageSelectorProps) {
  const { language, t, setLanguageCode } = useI18n();
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<DropdownCoords>({ top: 70, right: 12 });
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback(() => {
    const btn = buttonRef.current;
    if (!btn || typeof window === "undefined") return;
    const rect = btn.getBoundingClientRect();
    const top = Math.min(rect.bottom + 8, window.innerHeight - 210);
    const panelWidth = 232;

    if (language.dir === "rtl") {
      setCoords({
        top,
        left: Math.max(12, Math.min(rect.left, window.innerWidth - panelWidth - 12)),
      });
    } else {
      setCoords({
        top,
        right: Math.max(12, Math.min(window.innerWidth - rect.right, window.innerWidth - panelWidth - 12)),
      });
    }
  }, [language.dir]);

  useEffect(() => {
    if (!open) return;

    updatePosition();

    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        containerRef.current?.contains(target) ||
        dropdownRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    let rafId: number | null = null;
    const handleReposition = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updatePosition();
      });
    };

    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleReposition, { passive: true });
    window.addEventListener("scroll", handleReposition, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition);
    };
  }, [open, updatePosition]);

  const handleChoose = (code: string) => {
    setLanguageCode(code);
    onSelectLanguage?.(code);
    setOpen(false);
  };

  const renderRow = (lang: LanguageDefinition) => {
    const isSelected = lang.code === language.code;
    return (
      <button
        key={lang.code}
        type="button"
        role="option"
        aria-selected={isSelected}
        dir={lang.dir}
        onClick={() => handleChoose(lang.code)}
        className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-start text-[14px] transition-colors duration-150 ${
          isSelected
            ? "karam-gold-btn karam-no-sheen font-bold text-[#1a1204]"
            : "text-[#f3dc93] hover:bg-[#004635]"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2">
          <span aria-hidden="true" className="text-base leading-none">
            {lang.flag}
          </span>
          <span className="truncate font-semibold leading-tight">
            {lang.label}
          </span>
          {lang.nativeLabel !== lang.label && (
            <span
              className={`shrink-0 text-[12px] ${
                isSelected ? "text-[#1a1204]/80" : "text-[#e7c673]/85"
              }`}
            >
              {lang.nativeLabel}
            </span>
          )}
        </span>

        {isSelected && (
          <Check
            className="h-4 w-4 shrink-0 text-[#1a1204]"
            strokeWidth={3}
            aria-hidden="true"
          />
        )}
      </button>
    );
  };

  const dropdownPanel =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={dropdownRef}
            role="listbox"
            aria-label={t.langSelector.buttonAria}
            style={{
              top: coords.top,
              left: coords.left,
              right: coords.right,
              width: 232,
            }}
            className="karam-dropdown-enter karam-liquid-glass fixed z-[9990] overflow-hidden rounded-2xl p-1.5 text-[#f3dc93]"
          >
            <div className="space-y-1">{SUPPORTED_LANGUAGES.map(renderRow)}</div>
          </div>,
          document.body
        )
      : null;

  return (
    <div ref={containerRef} className="pointer-events-auto relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.langSelector.buttonAria}
        className={`karam-gold-btn flex shrink-0 items-center rounded-full font-bold whitespace-nowrap text-[#1a1204] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbf0c4] ${
          compact
            ? "gap-1 px-2.5 py-1 text-[11.5px] sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[12.5px]"
            : "gap-1.5 px-3 py-1.5 text-[13px] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[14px]"
        }`}
      >
        <Globe
          className={compact ? "h-3.5 w-3.5 text-[#1a1204]" : "h-3.5 w-3.5 text-[#1a1204] sm:h-4 sm:w-4"}
          strokeWidth={2.2}
          aria-hidden="true"
        />
        {compact ? (
          <>
            <span className="sm:hidden">{language.shortCode}</span>
            <span className="hidden max-w-[96px] truncate sm:inline">
              {language.nativeLabel}
            </span>
          </>
        ) : (
          <span className="max-w-[125px] truncate sm:max-w-[155px]">
            {language.nativeLabel}
          </span>
        )}
        <ChevronDown
          className={`h-3 w-3 text-[#1a1204] transition-transform duration-150 sm:h-3.5 sm:w-3.5 ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={2.5}
          aria-hidden="true"
        />
      </button>

      {dropdownPanel}
    </div>
  );
}
