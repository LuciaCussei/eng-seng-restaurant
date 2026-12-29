import { useState } from "react";
import {
  Accessibility,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BrandEmblem } from "../components/BrandEmblem";
import { Footer } from "../components/Footer";
import { GoldenGoogleMap, type LivePlaceInfo } from "../components/GoldenGoogleMap";
import { Header } from "../components/Header";
import { MaskedTextReveal, StaggerItem } from "../components/Motion";
import { RESTAURANT_CONFIG, buildWhatsAppUrl } from "../data/restaurant";
import { useI18n } from "../i18n/I18nContext";

interface LocationPageProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
  onUnconfiguredAction: (title: string, message: string) => void;
}

export function LocationPage({
  menuOpen,
  onOpenMenu,
  selectedLanguage,
  onSelectLanguage,
  onUnconfiguredAction,
}: LocationPageProps) {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { location } = RESTAURANT_CONFIG;
  const [livePlace, setLivePlace] = useState<LivePlaceInfo | null>(null);

  const effectiveAddress = livePlace?.formattedAddress || t.location.addressLine;
  const effectiveDirectionsUrl = livePlace?.googleMapsURI || location.directionsUrl;
  const effectiveRating = livePlace?.rating ? livePlace.rating.toFixed(1) : location.rating;
  const directWhatsAppUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappPhone,
    t.booking.defaultReservationMsg
  );

  const telHref = `tel:${location.contactPhone.replace(/[^\d+]/g, "")}`;

  return (
    <div className="karam-page-bg flex flex-col justify-between">
      <div>
        <Header
          menuOpen={menuOpen}
          onOpenMenu={onOpenMenu}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={onSelectLanguage}
          showHomeLink
        />

        <main className="relative z-10 mx-auto max-w-5xl px-4 pt-2 pb-10 sm:px-6 sm:pt-4">
          {/* Emblem + Gold Diamond Heading */}
          <div className="flex flex-col items-center text-center">
            <BrandEmblem
              alt={t.about.emblemAlt}
              className="karam-hero-emblem-enter h-20 w-20 text-[80px] sm:h-24 sm:w-24 sm:text-[96px]"
            />
            <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
              <span className="karam-gold-line karam-hero-divider-left w-12 sm:w-24" aria-hidden="true" />
              <h1 className="font-display-serif karam-gold-text text-3xl font-bold tracking-wider sm:text-5xl">
                <MaskedTextReveal text={t.location.title} mode="words" immediate />
              </h1>
              <span className="karam-gold-line-right karam-hero-divider-right w-12 sm:w-24" aria-hidden="true" />
            </div>
            <p className="font-body-serif mt-2 max-w-xl text-base text-[#f3dc93] sm:text-lg">
              <MaskedTextReveal
                text={`${t.location.floorLabel} · ${t.location.highlight}`}
                mode="block"
                immediate
                delayMs={180}
              />
            </p>
          </div>

          {/* Quick Key Highlights Strip */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5">
            <StaggerItem delayMs={0} immediate>
              <div className="karam-liquid-glass flex h-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
                <Star className="h-5 w-5 shrink-0 fill-[#e7c673] text-[#e7c673]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="karam-typo-fade text-xs text-[#e0bf6c]">{t.location.rating}</p>
                  <p className="karam-typo-rise text-base font-bold text-[#fbf0c4] tabular-nums">
                    {effectiveRating} ★{" "}
                    {location.reviewCount && (
                      <span className="text-xs font-medium text-[#e0bf6c]">
                        ({location.reviewCount})
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem delayMs={70} immediate>
              <div className="karam-liquid-glass flex h-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
                <Sparkles className="h-5 w-5 shrink-0 text-[#e7c673]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="karam-typo-fade text-xs text-[#e0bf6c]">{t.location.cuisine}</p>
                  <p className="karam-typo-rise truncate text-base font-bold text-[#fbf0c4]">{t.location.seafood}</p>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem delayMs={140} immediate>
              <div className="karam-liquid-glass flex h-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
                <Clock className="h-5 w-5 shrink-0 text-[#e7c673]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="karam-typo-fade text-xs text-[#e0bf6c]">{t.location.dailyHours}</p>
                  <p className="karam-typo-rise truncate text-base font-bold text-[#fbf0c4] tabular-nums">
                    {location.openingTime}
                  </p>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem delayMs={210} immediate>
              <div className="karam-liquid-glass flex h-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
                <Accessibility className="h-5 w-5 shrink-0 text-[#e7c673]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="karam-typo-fade text-xs text-[#e0bf6c]">{t.location.avgSpend}</p>
                  <p className="karam-typo-rise truncate text-base font-bold text-[#fbf0c4]">{t.location.priceRange}</p>
                </div>
              </div>
            </StaggerItem>
          </div>

          {/* Main Grid: Details Card + Luxury Golden Google Map */}
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
            {/* Address & Contact Card */}
            <StaggerItem delayMs={60} className="md:col-span-5">
            <section className="karam-liquid-glass flex h-full flex-col justify-between rounded-[26px] p-5 sm:p-6">
              <div>
                <h2 className="font-display-serif text-2xl font-bold text-[#fbf0c4]">
                  <MaskedTextReveal text={t.location.venueName} mode="words" />
                </h2>
                <p className="karam-typo-fade mt-1 text-sm font-medium text-[#e0bf6c]">
                  {t.location.cuisineLabel} · {t.location.accessibility}
                </p>

                <div className="karam-typo-rise mt-5 space-y-4 text-[15px] text-[#f3dc93]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#e7c673]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#fcf0c6]">{t.location.address}</p>
                      <p className="mt-0.5 leading-relaxed text-[#f3dc93]">{effectiveAddress}</p>
                      <p className="mt-1 text-sm font-semibold text-[#e7c673]">
                        {t.location.floorLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#e7c673]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#fcf0c6]">{t.location.openingHours}</p>
                      <p className="mt-0.5 text-[#f3dc93]">
                        <span className="font-bold text-[#fbf0c4]">{t.hero.openLabel}</span>{" "}
                        · <span dir="ltr" className="tabular-nums">{location.openingTime}</span>
                      </p>
                      <p className="mt-0.5 text-sm text-[#e0bf6c]">{t.location.dailyHoursLabel}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#e7c673]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#fcf0c6]">{t.location.telephone}</p>
                      <a
                        href={telHref}
                        dir="ltr"
                        className="mt-0.5 inline-block font-semibold text-[#fbf0c4] tabular-nums hover:underline"
                      >
                        {location.contactPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#e7c673]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-[#fcf0c6]">{t.location.whatsapp}</p>
                      {directWhatsAppUrl ? (
                        <a
                          href={directWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-block font-semibold text-[#fbf0c4] tabular-nums hover:underline"
                        >
                          <span dir="ltr">{location.contactPhone}</span> · {t.location.chatDirectly}
                        </a>
                      ) : (
                        <span dir="ltr" className="mt-0.5 inline-block font-semibold text-[#fbf0c4] tabular-nums">
                          {location.contactPhone}
                        </span>
                      )}
                    </div>
                  </div>

                  {location.contactEmail && (
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#e7c673]" aria-hidden="true" />
                      <div>
                        <p className="font-bold text-[#fcf0c6]">{t.location.email}</p>
                        <a
                          href={`mailto:${location.contactEmail}`}
                          className="mt-0.5 inline-block break-all text-[#f3dc93] hover:text-[#fbf0c4] hover:underline"
                        >
                          {location.contactEmail}
                        </a>
                      </div>
                    </div>
                  )}

                  {RESTAURANT_CONFIG.socialLinks.facebook && (
                    <div className="flex items-start gap-3">
                      <svg
                        viewBox="0 0 24 24"
                        className="mt-0.5 h-5 w-5 shrink-0 fill-[#e7c673]"
                        aria-hidden="true"
                      >
                        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
                      </svg>
                      <div>
                        <p className="font-bold text-[#fcf0c6]">{t.location.facebook}</p>
                        <a
                          href={RESTAURANT_CONFIG.socialLinks.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1 font-semibold text-[#fbf0c4] hover:underline"
                        >
                          <span>{RESTAURANT_CONFIG.name}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}

                  {RESTAURANT_CONFIG.socialLinks.instagram && (
                    <div className="flex items-start gap-3">
                      <svg
                        viewBox="0 0 24 24"
                        className="mt-0.5 h-5 w-5 shrink-0 fill-none stroke-[#e7c673]"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="0.8" fill="#e7c673" stroke="none" />
                      </svg>
                      <div>
                        <p className="font-bold text-[#fcf0c6]">{t.location.instagram}</p>
                        <a
                          href={RESTAURANT_CONFIG.socialLinks.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1 font-semibold text-[#fbf0c4] hover:underline"
                        >
                          <span dir="ltr">{RESTAURANT_CONFIG.socialLinks.instagramHandle}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={effectiveDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="karam-gold-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-bold text-[#111111]"
                >
                  <Navigation className="h-4 w-4 text-[#111111]" aria-hidden="true" />
                  <span>{t.location.getDirections}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#111111]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => navigate("/booking")}
                  className="karam-nav-pill inline-flex w-full items-center justify-center gap-2 px-5 py-2.5 font-body-serif text-[14px] font-bold text-[#111111]"
                >
                  <MessageCircle className="h-4 w-4 text-[#111111]" aria-hidden="true" />
                  <span>{t.location.bookOrderWhatsApp}</span>
                </button>
              </div>
            </section>
            </StaggerItem>

            {/* Luxury Golden Interactive Google Map */}
            <StaggerItem delayMs={140} className="md:col-span-7">
            <section className="karam-liquid-glass flex h-full flex-col overflow-hidden rounded-[26px]">
              <div className="flex items-center justify-between border-b border-[#fff8e4]/20 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e7c673]" aria-hidden="true" />
                  <span className="karam-typo-rise font-display-serif text-sm font-bold tracking-[0.08em] text-[#fbf0c4] sm:text-base">
                    {t.location.interactiveMapLabel}
                  </span>
                </div>
                <a
                  href={effectiveDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="karam-typo-fade inline-flex items-center gap-1 text-xs font-semibold text-[#f3dc93] hover:text-[#fbf0c4]"
                >
                  <span>{t.location.fullMap}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="flex-1">
                <GoldenGoogleMap
                  venueName={t.location.venueName}
                  floorLabel={t.location.floorLabel}
                  fallbackCenter={location.coordinates}
                  fallbackDirectionsUrl={location.directionsUrl}
                  onPlaceResolved={setLivePlace}
                />
              </div>
            </section>
            </StaggerItem>
          </div>

          {/* Getting Here / Directions Guide */}
          <StaggerItem delayMs={80}>
            <section className="karam-liquid-glass mt-5 rounded-[26px] p-5 sm:p-6">
              <h2 className="font-display-serif text-xl font-bold text-[#fbf0c4] sm:text-2xl">
                <MaskedTextReveal text={t.location.howToGetThere} mode="words" />
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 text-[15px] text-[#f3dc93] sm:grid-cols-3">
                <div className="karam-liquid-glass-inner rounded-2xl p-4">
                  <p className="karam-typo-rise font-display-serif text-sm font-bold tracking-wider text-[#fbf0c4]">
                    {t.location.step1Title}
                  </p>
                  <p className="karam-typo-fade mt-1.5 text-sm leading-relaxed text-[#f3dc93]">
                    {t.location.step1Body}
                  </p>
                </div>
                <div className="karam-liquid-glass-inner rounded-2xl p-4">
                  <p className="karam-typo-rise font-display-serif text-sm font-bold tracking-wider text-[#fbf0c4]">
                    {t.location.step2Title}
                  </p>
                  <p className="karam-typo-fade mt-1.5 text-sm leading-relaxed text-[#f3dc93]">
                    {t.location.step2Body}
                  </p>
                </div>
                <div className="karam-liquid-glass-inner rounded-2xl p-4">
                  <p className="karam-typo-rise font-display-serif text-sm font-bold tracking-wider text-[#fbf0c4]">
                    {t.location.step3Title}
                  </p>
                  <p className="karam-typo-fade mt-1.5 text-sm leading-relaxed text-[#f3dc93]">
                    {t.location.step3Body}
                  </p>
                </div>
              </div>
            </section>
          </StaggerItem>
        </main>
      </div>

      <Footer onUnconfiguredAction={onUnconfiguredAction} showSubNav />
    </div>
  );
}
