import { Home } from "lucide-react";
import { Link } from "react-router-dom";
import { RESTAURANT_CONFIG } from "../data/restaurant";
import { useI18n } from "../i18n/I18nContext";
import { prefetchAllRoutes } from "../utils/routePrefetch";
import { BrandEmblem } from "./BrandEmblem";
import { LanguageSelector } from "./LanguageSelector";

interface HeaderProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage?: string;
  onSelectLanguage?: (code: string) => void;
  showHomeLink?: boolean;
  overlayOnHero?: boolean;
}

export function Header({
  menuOpen,
  onOpenMenu,
  onSelectLanguage,
  showHomeLink = false,
  overlayOnHero = false,
}: HeaderProps) {
  const { t } = useI18n();

  if (overlayOnHero) {
    return (
      <header className="karam-hero-header-enter pointer-events-none absolute top-3 right-2.5 left-2.5 z-30 sm:top-4 sm:right-5 sm:left-5 md:top-5 md:right-8 md:left-8">
        <div className="pointer-events-auto mx-auto flex h-[50px] w-full max-w-5xl items-center justify-between gap-2 rounded-full border border-[#f5d76e]/30 bg-[linear-gradient(145deg,rgba(var(--karam-glass-r),var(--karam-glass-g),var(--karam-glass-b),0.26)_0%,rgba(22,18,8,0.58)_100%)] px-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.38)] backdrop-blur-[16px] sm:h-[58px] sm:gap-3 sm:px-4 sm:backdrop-blur-[20px] md:h-[66px] md:px-6">
          {/* Left: Round golden emblem + gold Eng Seng Restaurant wordmark */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <BrandEmblem
              alt={t.about.emblemAlt}
              className="h-8 w-8 sm:h-10 sm:w-10 md:h-11 md:w-11"
            />
            <span className="karam-hero-champagne-gold truncate px-1.5 py-0.5 text-[19px] leading-[1.15] tracking-[0.02em] sm:px-2 sm:text-[25px] md:text-[29px]">
              {RESTAURANT_CONFIG.name}
            </span>
          </div>

          {/* Right: Compact golden language selector + 3-bar hamburger */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <LanguageSelector compact onSelectLanguage={onSelectLanguage} />

            <button
              type="button"
              aria-label={t.nav.openMenuAria}
              aria-expanded={menuOpen}
              onClick={onOpenMenu}
              onPointerEnter={prefetchAllRoutes}
              onFocus={prefetchAllRoutes}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-100 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#f5c928] sm:h-11 sm:w-11"
            >
              <svg
                viewBox="0 0 36 26"
                className="h-[20px] w-[27px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] sm:h-[25px] sm:w-[32px]"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroGoldMenuBars" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#fbf0c4" />
                    <stop offset="50%" stopColor="#e7c673" />
                    <stop offset="100%" stopColor="#c99d4a" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="32" height="3.2" rx="1.2" fill="url(#heroGoldMenuBars)" />
                <rect x="2" y="11.4" width="32" height="3.2" rx="1.2" fill="url(#heroGoldMenuBars)" />
                <rect x="2" y="20.8" width="32" height="3.2" rx="1.2" fill="url(#heroGoldMenuBars)" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
      <div className="pointer-events-auto flex items-center gap-3">
        <button
          type="button"
          aria-label={t.nav.openMenuAria}
          aria-expanded={menuOpen}
          onClick={onOpenMenu}
          onPointerEnter={prefetchAllRoutes}
          onFocus={prefetchAllRoutes}
          className="karam-social-btn flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#fbf0c4]"
        >
          <svg
            viewBox="0 0 28 22"
            className="h-4.5 w-5"
            fill="none"
            aria-hidden="true"
          >
            <rect x="1" y="1" width="26" height="3.4" rx="1.7" fill="#1a1204" />
            <rect x="1" y="9.3" width="26" height="3.4" rx="1.7" fill="#1a1204" />
            <rect x="1" y="17.6" width="26" height="3.4" rx="1.7" fill="#1a1204" />
          </svg>
        </button>

        {showHomeLink && (
          <Link
            to="/"
            className="karam-gold-btn flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-bold text-[#1a1204]"
          >
            <Home className="h-3.5 w-3.5 text-[#1a1204]" strokeWidth={2.4} aria-hidden="true" />
            <span>{t.nav.home}</span>
          </Link>
        )}
      </div>

      {/* Golden Language Selector Pill */}
      <LanguageSelector onSelectLanguage={onSelectLanguage} />
    </header>
  );
}
