import { useEffect, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BrandEmblem } from "./BrandEmblem";
import { NavigationButton } from "./NavigationButton";
import { PWAInstallButton } from "./PWAInstallButton";
import { SocialLinks } from "./SocialLinks";
import { HERO_SLIDES } from "../context/BackgroundSyncContext";
import { useI18n } from "../i18n/I18nContext";
import { SUPPORTED_LANGUAGES } from "../i18n/languages";
import { prefetchRouteByPath } from "../utils/routePrefetch";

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

  const bgSlide = HERO_SLIDES[0];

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
      {/* Original crisp Eng Seng Restaurant exterior photograph visible clearly around the frosted glass card */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <picture className="block h-full w-full">
          {bgSlide.avifSrc && bgSlide.mobileAvifSrc && (
            <source
              type="image/avif"
              srcSet={`${bgSlide.mobileAvifSrc} 720w, ${bgSlide.avifSrc} 1024w`}
              sizes="100vw"
            />
          )}
          {bgSlide.mobileSrc && (
            <source
              type="image/webp"
              srcSet={`${bgSlide.mobileSrc} 720w, ${bgSlide.src} 1024w`}
              sizes="100vw"
            />
          )}
          <img
            src={bgSlide.src}
            alt=""
            width={1024}
            height={1536}
            decoding="async"
            style={{ objectPosition: bgSlide.position }}
            className="block h-full w-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 bg-black/22" />
      </div>

      {/* Luxury circular white Close button in upper-right corner */}
      <button
        type="button"
        aria-label={t.nav.closeMenuAria}
        onClick={onClose}
        className="karam-social-btn karam-no-sheen fixed top-4 end-4 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:top-6 sm:end-6"
      >
        <X className="h-[18px] w-[18px] stroke-[2.2] text-[#111111]" aria-hidden="true" />
      </button>

      {/* Outer centering frame leaving generous margins so the crisp restaurant photo frames the glass card */}
      <div className="relative z-20 flex min-h-full w-full items-center justify-center px-5 pt-16 pb-10 sm:px-8 sm:py-12">
        {/* Centered Frosted Glass Card (matching the reference glass container proportions) */}
        <div className="karam-menu-glass-card flex w-full max-w-[356px] flex-col items-center gap-6 rounded-[30px] px-5 py-7 sm:max-w-[380px] sm:gap-7 sm:px-7 sm:py-8">
          {/* Top Emblem + Clean White Wordmark */}
          <button
            type="button"
            onClick={() => navigateFromMenu("/")}
            aria-label={t.meta.returnHomeAria}
            className="flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <BrandEmblem
              alt={t.about.emblemAlt}
              className="h-[58px] w-[58px] shadow-[0_6px_18px_rgba(0,0,0,0.38)] sm:h-[64px] sm:w-[64px]"
            />
            <span className="font-display-serif mt-2.5 text-[22px] leading-none font-bold tracking-[0.14em] text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.4)] sm:text-[25px]">
              ENG SENG
            </span>
            <span className="font-ui mt-1.5 text-[10px] leading-none font-medium tracking-[0.42em] text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.4)] sm:text-[10.5px]">
              RESTAURANT
            </span>
          </button>

          {/* Centered Vertical Column of Luxury White Pill Buttons */}
          <nav
            aria-label={t.nav.primaryPagesAria}
            className="flex w-full flex-col gap-2.5 sm:gap-3"
          >
            <div className="karam-menu-item-enter" style={{ animationDelay: "0ms" }}>
              <NavigationButton
                label={t.nav.home}
                onClick={() => navigateFromMenu("/")}
              />
            </div>

            <div className="karam-menu-item-enter" style={{ animationDelay: "18ms" }}>
              <NavigationButton
                label={t.nav.menu}
                onIntent={() => prefetchRouteByPath("/menu")}
                onClick={() => navigateFromMenu("/menu")}
              />
            </div>

            <div className="karam-menu-item-enter" style={{ animationDelay: "36ms" }}>
              <NavigationButton
                label={t.nav.about}
                onIntent={() => prefetchRouteByPath("/about")}
                onClick={() => navigateFromMenu("/about")}
              />
            </div>

            <div className="karam-menu-item-enter" style={{ animationDelay: "54ms" }}>
              <NavigationButton
                label={t.nav.location}
                onIntent={() => prefetchRouteByPath("/location")}
                onClick={() => navigateFromMenu("/location")}
              />
            </div>

            <div className="karam-menu-item-enter" style={{ animationDelay: "72ms" }}>
              <NavigationButton
                label={t.nav.bookViaWhatsApp}
                onIntent={() => prefetchRouteByPath("/booking")}
                onClick={handleBookWhatsApp}
              />
            </div>

            {/* Language Selector — Luxury White Pill + Clean Solid White Expandable List */}
            <div className="karam-menu-item-enter" style={{ animationDelay: "90ms" }}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-expanded={langOpen}
                aria-controls="mobile-menu-language-options"
                aria-label={t.langSelector.buttonAria}
                className="karam-nav-pill karam-no-sheen font-ui flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 px-6 text-center text-[14.5px] leading-tight font-semibold tracking-[0.01em] text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-[48px] sm:text-[15px]"
              >
                <span className="truncate">{t.langSelector.menuButtonLabel}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#404040] transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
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
                    className="mt-2 space-y-1 rounded-[22px] bg-white p-1.5 shadow-[0_10px_26px_rgba(0,0,0,0.24)]"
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
                          className={`font-ui flex w-full cursor-pointer items-center justify-between gap-2 rounded-full px-4 py-2 text-start text-[14px] transition-colors duration-150 active:scale-[0.985] ${
                            isSelected
                              ? "bg-[#111111] font-semibold text-white"
                              : "font-medium text-[#1f1f1f] hover:bg-[#f4f4f5]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span className="truncate">{lang.label}</span>
                            {lang.nativeLabel !== lang.label && (
                              <span
                                className={`text-[12.5px] ${
                                  isSelected ? "text-white/75" : "text-[#6b6b6b]"
                                }`}
                              >
                                {lang.nativeLabel}
                              </span>
                            )}
                          </span>
                          {isSelected && (
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-white"
                              strokeWidth={2.5}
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

          {/* Subtle Minimal Footer Controls inside Glass Card */}
          <div className="flex w-full flex-col items-center gap-3.5 pt-1">
            <PWAInstallButton />
            <SocialLinks size="sm" onUnconfiguredAction={onUnconfiguredAction} />
          </div>
        </div>
      </div>
    </div>
  );
}
