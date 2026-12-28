import { useEffect, useState } from "react";
import { Check, ChevronDown, Globe, Home, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BrandEmblem } from "./BrandEmblem";
import { NavigationButton } from "./NavigationButton";
import { PWAInstallButton } from "./PWAInstallButton";
import { SocialLinks } from "./SocialLinks";
import { useI18n } from "../i18n/I18nContext";
import { SUPPORTED_LANGUAGES } from "../i18n/languages";
import { prefetchAllRoutes } from "../utils/routePrefetch";

interface FullScreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onUnconfiguredAction: (title: string, message: string) => void;
}

export function FullScreenMenu({
  isOpen,
  onClose,
  onUnconfiguredAction,
}: FullScreenMenuProps) {
  const navigate = useNavigate();
  const { language, t, setLanguageCode } = useI18n();
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setLangOpen(false);
      return;
    }
    prefetchAllRoutes();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (langOpen) {
          setLangOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, langOpen, onClose]);

  if (!isOpen) return null;

  const navigateFromMenu = (path: string) => {
    setLangOpen(false);
    onClose();
    navigate(path);
  };

  const handleBookWhatsApp = () => {
    navigateFromMenu("/booking");
  };

  const handleSelectLanguage = (code: string) => {
    setLanguageCode(code);
    setLangOpen(false);
  };

  return (
    <div
      className="fullscreen-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.siteMenuAria}
    >
      {/* Subtle contrast veil over the live animated cinematic background */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[#001a13]/60 backdrop-blur-[5px]"
        aria-hidden="true"
      />

      {/* Close X button in upper-right corner */}
      <button
        type="button"
        aria-label={t.nav.closeMenuAria}
        onClick={onClose}
        className="karam-social-btn fixed top-4 end-4 z-50 flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#fbf0c4] sm:top-6 sm:end-6 sm:h-11 sm:w-11"
      >
        <X className="h-5 w-5 stroke-[2.8] text-[#1a1204]" aria-hidden="true" />
      </button>

      {/* Main Centered Overlay Stack */}
      <div className="relative z-20 mx-auto flex min-h-full w-full max-w-[400px] flex-col items-center justify-between px-5 pt-12 pb-6 sm:max-w-[420px] sm:px-6 sm:pt-10 sm:pb-8">
        {/* Top Emblem + Eng Seng Restaurant Logo + Diamond Divider */}
        <div className="flex w-full flex-col items-center">
          <button
            type="button"
            onClick={() => navigateFromMenu("/")}
            aria-label={t.meta.returnHomeAria}
            className="flex flex-col items-center focus-visible:outline-2 focus-visible:outline-[#f5c928]"
          >
            <BrandEmblem
              alt={t.about.emblemAlt}
              className="h-[74px] w-[74px] drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] sm:h-[92px] sm:w-[92px]"
            />
            <span className="font-display-serif karam-gold-text mt-2 text-[24px] leading-none font-bold tracking-[0.08em] sm:text-[30px]">
              ENG SENG
            </span>
            <span className="font-display-serif karam-gold-text mt-0.5 text-[12px] leading-none font-semibold tracking-[0.34em] sm:text-[14px]">
              RESTAURANT
            </span>
          </button>

          {/* Ornamental Gold Horizontal Line + Hollow Diamond */}
          <div className="mt-2 flex w-full max-w-[280px] items-center gap-3">
            <span className="karam-gold-line flex-1" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rotate-45 border-2 border-[#e7c673] bg-[#00281e]"
            />
            <span className="karam-gold-line-right flex-1" aria-hidden="true" />
          </div>
        </div>

        {/* Navigation Buttons including Language selector */}
        <nav
          aria-label={t.nav.primaryPagesAria}
          className="my-3 flex w-full flex-col gap-2 sm:my-4 sm:gap-2.5"
        >
          {/* Home */}
          <div className="karam-menu-item-enter" style={{ animationDelay: "15ms" }}>
            <NavigationButton
              label={t.nav.home}
              onClick={() => navigateFromMenu("/")}
              icon={<Home className="h-5 w-5" strokeWidth={2.2} />}
            />
          </div>

          {/* Menu — Serving Cloche */}
          <div className="karam-menu-item-enter" style={{ animationDelay: "40ms" }}>
            <NavigationButton
              label={t.nav.menu}
              onClick={() => navigateFromMenu("/menu")}
              icon={
                <svg viewBox="0 0 32 32" className="h-5 w-5 sm:h-[22px] sm:w-[22px]" fill="currentColor">
                  <path d="M16 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-1 5.1A10.5 10.5 0 0 0 5.5 22h21A10.5 10.5 0 0 0 17 12.1h-2ZM4 23.5a1.25 1.25 0 0 0 0 2.5h24a1.25 1.25 0 0 0 0-2.5H4Z" />
                </svg>
              }
            />
          </div>

          {/* About the Restaurant — Chef Hat */}
          <div className="karam-menu-item-enter" style={{ animationDelay: "65ms" }}>
            <NavigationButton
              label={t.nav.about}
              onClick={() => navigateFromMenu("/about")}
              icon={
                <svg
                  viewBox="0 0 32 32"
                  className="h-5 w-5 sm:h-[22px] sm:w-[22px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 19.5c-2.6-.7-4.5-3-4.5-5.8 0-3.2 2.6-5.7 5.8-5.7.6 0 1.2.1 1.7.3A5.8 5.8 0 0 1 16 6c1.7 0 3.2.7 4.2 1.9.5-.1 1-.2 1.5-.2 3.2 0 5.8 2.5 5.8 5.7 0 2.8-1.9 5.1-4.5 5.8V24a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 9 24v-4.5Z" />
                  <path d="M9.5 21.5h13" />
                  <path d="M13 13.5v4" />
                  <path d="M16 12.5v5" />
                  <path d="M19 13.5v4" />
                </svg>
              }
            />
          </div>

          {/* Location — Map Pin */}
          <div className="karam-menu-item-enter" style={{ animationDelay: "90ms" }}>
            <NavigationButton
              label={t.nav.location}
              onClick={() => navigateFromMenu("/location")}
              icon={
                <svg viewBox="0 0 32 32" className="h-5 w-5 sm:h-[22px] sm:w-[22px]" fill="currentColor">
                  <path d="M16 3.5A8.75 8.75 0 0 0 7.25 12.25c0 6.2 7.45 14.9 8.1 15.63a.87.87 0 0 0 1.3 0c.65-.73 8.1-9.43 8.1-15.63A8.75 8.75 0 0 0 16 3.5Zm0 12.2a3.45 3.45 0 1 1 0-6.9 3.45 3.45 0 0 1 0 6.9Z" />
                </svg>
              }
            />
          </div>

          {/* Book via WhatsApp — WhatsApp Icon */}
          <div className="karam-menu-item-enter" style={{ animationDelay: "115ms" }}>
            <NavigationButton
              label={t.nav.bookViaWhatsApp}
              onClick={handleBookWhatsApp}
              icon={
                <svg viewBox="0 0 32 32" className="h-5 w-5 sm:h-[22px] sm:w-[22px]" fill="currentColor">
                  <path d="M16 4C9.38 4 4 9.38 4 16c0 2.31.66 4.57 1.91 6.52L4.25 28l5.63-1.63A11.94 11.94 0 0 0 16 28c6.62 0 12-5.38 12-12S22.62 4 16 4Zm0 21.84a9.82 9.82 0 0 1-5.02-1.38l-.36-.21-3.34.97.96-3.26-.23-.38A9.82 9.82 0 1 1 16 25.84Zm5.4-7.36c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.76.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.91-2.18-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.46s1.06 2.85 1.21 3.05c.15.2 2.08 3.18 5.04 4.45.7.3 1.25.49 1.68.62.71.23 1.35.2 1.86.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
              }
            />
          </div>

          {/* Language Selector — Golden Pill + Expandable Multilingual Panel */}
          <div className="karam-menu-item-enter" style={{ animationDelay: "165ms" }}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-controls="mobile-menu-language-options"
              aria-label={t.langSelector.buttonAria}
              className="karam-nav-pill group flex min-h-[46px] w-full items-center gap-3 px-4 py-2 text-center active:scale-[0.97] sm:min-h-[50px] sm:gap-3.5 sm:px-5"
            >
              <span
                aria-hidden="true"
                className="flex h-5 w-5 shrink-0 items-center justify-center text-[#1a1204] transition-transform duration-100 group-hover:scale-105 sm:h-[22px] sm:w-[22px]"
              >
                <Globe className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="font-body-serif min-w-0 flex-1 text-center text-[15px] leading-tight font-bold tracking-[0.01em] text-[#1a1204] sm:text-[17px]">
                {t.langSelector.menuButtonLabel}
              </span>
              <span
                aria-hidden="true"
                className="flex h-5 w-5 shrink-0 items-center justify-center text-[#1a1204] sm:h-[22px] sm:w-[22px]"
              >
                <ChevronDown
                  className={`h-4.5 w-4.5 transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={2.6}
                />
              </span>
            </button>

            <div
              id="mobile-menu-language-options"
              aria-hidden={!langOpen}
              className={`karam-lang-accordion ${
                langOpen ? "karam-lang-accordion--open" : ""
              }`}
            >
              <div className="overflow-hidden">
                <div
                  role="listbox"
                  aria-label={t.langSelector.buttonAria}
                  className="karam-liquid-glass mt-2 space-y-1.5 rounded-[22px] p-2"
                >
                  {SUPPORTED_LANGUAGES.map((lang) => {
                    const isSelected = lang.code === language.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        role="option"
                        tabIndex={langOpen ? 0 : -1}
                        aria-selected={isSelected}
                        dir={lang.dir}
                        onClick={() => handleSelectLanguage(lang.code)}
                        className={`flex w-full items-center justify-between gap-2.5 rounded-full px-4 py-2.5 text-start text-[15px] transition-colors duration-150 active:scale-[0.98] ${
                          isSelected
                            ? "karam-gold-btn karam-no-sheen font-bold text-[#1a1204]"
                            : "font-semibold text-[#fbf0c4] hover:bg-[#004635]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span aria-hidden="true" className="text-lg leading-none">
                            {lang.flag}
                          </span>
                          <span className="font-body-serif truncate">
                            {lang.label}
                          </span>
                          {lang.nativeLabel !== lang.label && (
                            <span
                              className={`text-[13px] ${
                                isSelected ? "text-[#1a1204]/80" : "text-[#e7c673]"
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
                  })}
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Bottom Ornamental Gold Divider + Install App (when eligible) + Social Button */}
        <div className="flex w-full flex-col items-center gap-3">
          <PWAInstallButton />
          <div className="flex w-full max-w-[280px] items-center gap-3">
            <span className="karam-gold-line flex-1" aria-hidden="true" />
            <span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-[#e7c673]" />
            <span className="karam-gold-line-right flex-1" aria-hidden="true" />
          </div>

          <SocialLinks onUnconfiguredAction={onUnconfiguredAction} />
        </div>
      </div>
    </div>
  );
}
