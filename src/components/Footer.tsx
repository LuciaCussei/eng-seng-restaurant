import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext";
import { openCookiePreferences } from "../utils/cookieConsent";
import { StaggerItem } from "./Motion";
import { OpeningHours } from "./OpeningHours";

interface FooterProps {
  onUnconfiguredAction: (title: string, message: string) => void;
  showSubNav?: boolean;
}

export function Footer({ onUnconfiguredAction, showSubNav = false }: FooterProps) {
  const { t } = useI18n();
  return (
    <footer className="relative z-10">
      <OpeningHours onUnconfiguredAction={onUnconfiguredAction} showCookieLink={!showSubNav} />
      {showSubNav && (
        <div className="karam-liquid-glass border-x-0 border-b-0 px-4 py-4 text-center text-[13px] font-medium text-[#f3dc93] sm:text-sm">
          <StaggerItem delayMs={50}>
            <div className="karam-typo-rise mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <Link to="/" className="transition hover:text-[#fbf0c4] hover:underline">
                {t.nav.home}
              </Link>
              <Link to="/menu" className="transition hover:text-[#fbf0c4] hover:underline">
                {t.nav.menu}
              </Link>
              <Link to="/about" className="transition hover:text-[#fbf0c4] hover:underline">
                {t.nav.about}
              </Link>
              <Link to="/location" className="transition hover:text-[#fbf0c4] hover:underline">
                {t.nav.location}
              </Link>
              <Link to="/booking" className="transition hover:text-[#fbf0c4] hover:underline">
                {t.nav.booking}
              </Link>
            </div>
            <p className="karam-typo-fade mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[#e0bf6c]">
              <span>
                {t.meta.brandName} · {t.meta.mallLabel}
              </span>
              <span aria-hidden="true" className="opacity-60">
                ·
              </span>
              <button
                type="button"
                onClick={openCookiePreferences}
                className="underline decoration-[#e0bf6c]/55 underline-offset-2 transition hover:text-[#fbf0c4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
              >
                {t.cookies.preferences}
              </button>
            </p>
          </StaggerItem>
        </div>
      )}
    </footer>
  );
}
