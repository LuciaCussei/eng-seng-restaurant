import { Clock } from "lucide-react";
import { RESTAURANT_CONFIG } from "../data/restaurant";
import { useI18n } from "../i18n/I18nContext";
import { openCookiePreferences } from "../utils/cookieConsent";
import { StaggerItem } from "./Motion";
import { SocialLinks } from "./SocialLinks";

interface OpeningHoursProps {
  onUnconfiguredAction: (title: string, message: string) => void;
  showCookieLink?: boolean;
}

export function OpeningHours({ onUnconfiguredAction, showCookieLink = false }: OpeningHoursProps) {
  const { t } = useI18n();
  return (
    <section
      aria-label={t.hero.openingHoursAria}
      className="relative z-10 mt-2 w-full overflow-hidden pt-4 pb-8 sm:mt-4 sm:pt-8 sm:pb-12"
    >
      {/* Rounded Emerald & Gold Bar */}
      <StaggerItem className="relative z-10 mx-auto max-w-xl px-3.5 sm:px-6">
        <div className="karam-hours-bar flex flex-wrap items-center justify-between gap-2.5 rounded-full px-4 py-2 sm:flex-nowrap sm:gap-3 sm:px-6 sm:py-2.5">
          {/* Left: Golden Clock + Hours */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <Clock
              className="h-5 w-5 shrink-0 text-[#f3dc93] sm:h-6 sm:w-6"
              strokeWidth={2.3}
              aria-hidden="true"
            />
            <div className="karam-typo-rise flex min-w-0 items-baseline gap-1.5 text-[14px] leading-none font-bold whitespace-nowrap sm:text-[18px]">
              <span className="text-[#fcf0c6]">{t.hero.openLabel}</span>
              <span dir="ltr" className="truncate text-[#e7c673] tabular-nums">{RESTAURANT_CONFIG.openingTime}</span>
            </div>
          </div>

          {/* Vertical golden separator */}
          <span
            aria-hidden="true"
            className="hidden h-7 w-[2px] shrink-0 rounded-full bg-[#e7c673]/85 sm:block sm:h-9"
          />

          {/* Right: Golden circular WhatsApp, Facebook & Instagram buttons */}
          <SocialLinks size="sm" onUnconfiguredAction={onUnconfiguredAction} />
        </div>
        {showCookieLink && (
          <div className="mt-3 text-center">
            <button
              type="button"
              onClick={openCookiePreferences}
              className="font-ui text-[11.5px] font-medium text-[#f3dc93]/85 underline decoration-[#e7c673]/55 underline-offset-2 transition hover:text-[#fbf0c4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
            >
              {t.cookies.preferences}
            </button>
          </div>
        )}
      </StaggerItem>
    </section>
  );
}
