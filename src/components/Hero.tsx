import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { HERO_SLIDES } from "../context/BackgroundSyncContext";
import { RESTAURANT_CONFIG } from "../data/restaurant";
import { useI18n } from "../i18n/I18nContext";
import { loadMenuPage } from "../utils/routePrefetch";
import { BrandEmblem } from "./BrandEmblem";
import { Header } from "./Header";
import { MagneticButton } from "./Motion";

interface HeroProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
}

export function Hero({
  menuOpen,
  onOpenMenu,
  selectedLanguage,
  onSelectLanguage,
}: HeroProps) {
  const navigate = useNavigate();
  const { t } = useI18n();
  const exteriorSlide = HERO_SLIDES[0];

  return (
    <section
      aria-label={t.hero.heroAria}
      className="relative z-10 w-full overflow-x-clip bg-[#001610]"
    >
      {/* Grand full-bleed Hero container meeting the slideshow section at an exact 0px seam */}
      <div className="relative h-[100svh] min-h-[100svh] max-h-[1080px] w-full md:h-[100svh] md:min-h-[760px] md:max-h-[1160px]">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="karam-hero-media-settle relative h-full w-full bg-[#001610]"
            style={
              exteriorSlide.lqip
                ? {
                    backgroundImage: `url("${exteriorSlide.lqip}")`,
                    backgroundSize: "cover",
                    backgroundPosition: exteriorSlide.position,
                  }
                : undefined
            }
          >
            <picture className="block h-full w-full">
              {exteriorSlide.avifSrc && exteriorSlide.mobileAvifSrc && (
                <source
                  type="image/avif"
                  srcSet={`${exteriorSlide.mobileAvifSrc} 720w, ${exteriorSlide.avifSrc} 1024w`}
                  sizes="100vw"
                />
              )}
              {exteriorSlide.mobileSrc && (
                <source
                  type="image/webp"
                  srcSet={`${exteriorSlide.mobileSrc} 720w, ${exteriorSlide.src} 1024w`}
                  sizes="100vw"
                />
              )}
              <img
                src={exteriorSlide.src}
                alt={t.hero.exteriorAlt}
                width={1024}
                height={1536}
                fetchPriority="high"
                loading="eager"
                decoding="sync"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (exteriorSlide.fallbackSrc && img.dataset.fallbackApplied !== "1") {
                    img.dataset.fallbackApplied = "1";
                    img.src = exteriorSlide.fallbackSrc;
                  }
                }}
                style={{ objectPosition: exteriorSlide.position }}
                className="block h-full w-full object-cover"
              />
            </picture>
          </div>
        </div>

        {/* Floating dark translucent pill bar with gold crest, wordmark, language selector, and 3-bar menu button */}
        <Header
          menuOpen={menuOpen}
          onOpenMenu={onOpenMenu}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={onSelectLanguage}
          overlayOnHero
        />

        {/* Center Hero lockup */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-3 pt-28 text-center sm:pt-36 md:pt-44">
          <div className="pointer-events-auto relative flex w-full max-w-[760px] flex-col items-center px-2 py-3 sm:px-6">
            <h1
              aria-label={RESTAURANT_CONFIG.name}
              className="flex flex-col items-center select-none drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)]"
            >
              <span className="karam-hero-champagne-gold karam-hero-line-1 inline-block px-4 pt-1 pb-1 text-[clamp(3.2rem,13vw,6.4rem)] leading-[0.9] tracking-[0.02em] sm:px-6">
                Eng Seng
              </span>
              <span className="karam-hero-champagne-gold karam-hero-line-2 mt-0.5 inline-block px-4 pt-1 pb-1 text-[clamp(2.35rem,9.2vw,4.3rem)] leading-[0.95] tracking-[0.02em] sm:mt-1 sm:px-6">
                Restaurant
              </span>
              <span className="karam-hero-line-2 mt-1.5 inline-block text-[clamp(1.05rem,3.6vw,1.5rem)] font-semibold tracking-[0.28em] text-[#fbf0c4] [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                {RESTAURANT_CONFIG.chineseName}
              </span>
            </h1>

            {/* Horizontal champagne-gold lines framing the centered circular gold crest */}
            <div className="mt-3 flex w-[84%] max-w-[440px] items-center gap-3 sm:mt-4 sm:gap-4">
              <span
                aria-hidden="true"
                className="karam-hero-divider-left h-[2.5px] flex-1 rounded-full bg-gradient-to-r from-[#c99d4a]/45 via-[#e7c673] to-[#fbf0c4] shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
              />
              <BrandEmblem
                alt={t.about.emblemAlt}
                className="karam-hero-emblem-enter h-11 w-11 sm:h-14 sm:w-14"
              />
              <span
                aria-hidden="true"
                className="karam-hero-divider-right h-[2.5px] flex-1 rounded-full bg-gradient-to-l from-[#c99d4a]/45 via-[#e7c673] to-[#fbf0c4] shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
              />
            </div>

            {/* Shining luxury gold-bar CTA button */}
            <div className="karam-hero-cta-enter mt-4 sm:mt-5">
              <MagneticButton>
                <button
                  type="button"
                  onPointerEnter={() => void loadMenuPage()}
                  onTouchStart={() => void loadMenuPage()}
                  onFocus={() => void loadMenuPage()}
                  onClick={() => navigate("/menu")}
                  className="karam-gold-btn group inline-flex items-center justify-center gap-2 rounded-full px-8 py-2.5 text-[15px] font-bold tracking-[0.02em] text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-11 sm:py-3 sm:text-[18px]"
                >
                  <span>{t.hero.exploreMenu}</span>
                  <ArrowRight
                    className="h-4.5 w-4.5 stroke-[2.4] text-[#111111] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 sm:h-5 sm:w-5"
                    aria-hidden="true"
                  />
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
