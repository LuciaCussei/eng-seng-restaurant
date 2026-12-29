import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BrandEmblem } from "../components/BrandEmblem";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import {
  MaskedTextReveal,
  ParallaxFrame,
  StaggerItem,
  useRevealInView,
} from "../components/Motion";
import { SafeImage } from "../components/SafeImage";
import { RESTAURANT_CONFIG } from "../data/restaurant";
import { useI18n } from "../i18n/I18nContext";

interface AboutPageProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
  onUnconfiguredAction: (title: string, message: string) => void;
}

export function AboutPage({
  menuOpen,
  onOpenMenu,
  selectedLanguage,
  onSelectLanguage,
  onUnconfiguredAction,
}: AboutPageProps) {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { ref: photoRef, isVisible: photoVisible } = useRevealInView<HTMLDivElement>({
    immediate: false,
    threshold: 0.04,
    rootMargin: "0px 0px -30px 0px",
  });

  const { ref: interiorPhotoRef, isVisible: interiorPhotoVisible } = useRevealInView<HTMLDivElement>({
    immediate: false,
    threshold: 0.04,
    rootMargin: "0px 0px -30px 0px",
  });

  const { ref: cornerPhotoRef, isVisible: cornerPhotoVisible } = useRevealInView<HTMLDivElement>({
    immediate: true,
    threshold: 0.01,
  });

  const localizedAboutSections = [
    { id: "intro", heading: t.about.introHeading, content: t.about.introBody },
    { id: "view", heading: t.about.viewHeading, content: t.about.viewBody },
    { id: "hours", heading: t.about.hoursHeading, content: t.about.hoursBody },
  ];

  const handleBook = () => {
    navigate("/booking");
  };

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

        <main className="relative z-10 mx-auto max-w-4xl px-4 pt-2 pb-10 sm:px-6 sm:pt-4">
          <div className="flex flex-col items-center text-center">
            <BrandEmblem
              alt={t.about.emblemAlt}
              className="karam-hero-emblem-enter h-20 w-20 text-[80px] sm:h-24 sm:w-24 sm:text-[96px]"
            />
            <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
              <span className="karam-gold-line karam-hero-divider-left w-10 sm:w-20" aria-hidden="true" />
              <h1 className="font-display-serif flex flex-wrap justify-center gap-x-[0.26em] text-2xl font-bold tracking-wider sm:text-4xl">
                <MaskedTextReveal text={t.about.aboutLead} mode="words" immediate className="text-[#fcf0c6]" />
                <MaskedTextReveal
                  text={t.about.restaurantAccent}
                  mode="words"
                  immediate
                  delayMs={150}
                  className="text-[#e7c673]"
                />
              </h1>
              <span className="karam-gold-line-right karam-hero-divider-right w-10 sm:w-20" aria-hidden="true" />
            </div>
          </div>

          {/* Authentic Restaurant Exterior & Interior Showcase */}
          <div className="mt-6 space-y-4 sm:space-y-5">
            <div
              ref={cornerPhotoRef}
              className={`karam-fx karam-fx--tilt ${
                cornerPhotoVisible ? "karam-fx--visible" : ""
              } overflow-hidden rounded-2xl border-2 border-[#e7c673]/75 karam-adaptive-slot shadow-2xl`}
            >
              <ParallaxFrame strength={14}>
                <SafeImage
                  src="/assets/optimized/brand/about-exterior.webp"
                  avifSrcSet="/assets/optimized/brand/about-exterior-sm.avif 760w, /assets/optimized/brand/about-exterior.avif 1254w"
                  webpSrcSet="/assets/optimized/brand/about-exterior-sm.webp 760w, /assets/optimized/brand/about-exterior.webp 1254w"
                  sizes="(max-width: 767px) 95vw, 840px"
                  fallbackSrc="/assets/aistudio/file_00000000fc5c9246910f62258bed0ab8_2db807ef.png"
                  width={1254}
                  height={1254}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  alt={t.about.exteriorAlt}
                  className="karam-fx-img aspect-square w-full object-contain bg-[#001610]"
                />
              </ParallaxFrame>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              <div
                ref={photoRef}
                className={`karam-fx karam-fx--prism-left ${
                  photoVisible ? "karam-fx--visible" : ""
                } overflow-hidden rounded-2xl border-2 border-[#e7c673]/75 karam-adaptive-slot shadow-2xl`}
              >
                <ParallaxFrame strength={14}>
                  <SafeImage
                    src="/assets/optimized/brand/eng-seng-about-facade.webp"
                    avifSrcSet="/assets/optimized/brand/eng-seng-about-facade.avif 960w"
                    webpSrcSet="/assets/optimized/brand/eng-seng-about-facade.webp 960w"
                    sizes="(max-width: 639px) 95vw, 440px"
                    fallbackSrc="/assets/optimized/brand/eng-seng-about-facade.webp"
                    width={960}
                    height={556}
                    loading="eager"
                    decoding="async"
                    alt={`${RESTAURANT_CONFIG.name} front facade`}
                    className="karam-fx-img aspect-[17/10] w-full object-cover object-center"
                  />
                </ParallaxFrame>
              </div>

              <div
                ref={interiorPhotoRef}
                className={`karam-fx karam-fx--prism-right ${
                  interiorPhotoVisible ? "karam-fx--visible" : ""
                } overflow-hidden rounded-2xl border-2 border-[#e7c673]/75 karam-adaptive-slot shadow-2xl`}
              >
                <ParallaxFrame strength={14}>
                  <SafeImage
                    src="/assets/optimized/brand/eng-seng-about-interior.webp"
                    avifSrcSet="/assets/optimized/brand/eng-seng-about-interior.avif 960w"
                    webpSrcSet="/assets/optimized/brand/eng-seng-about-interior.webp 960w"
                    sizes="(max-width: 639px) 95vw, 440px"
                    fallbackSrc="/assets/optimized/brand/eng-seng-about-interior.webp"
                    width={960}
                    height={562}
                    loading="eager"
                    decoding="async"
                    alt={`${RESTAURANT_CONFIG.name} dining interior`}
                    className="karam-fx-img aspect-[17/10] w-full object-cover object-center"
                  />
                </ParallaxFrame>
              </div>
            </div>
          </div>

          {/* Structured Translated Sections */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-5">
            {localizedAboutSections.map((section, idx) => (
              <StaggerItem key={section.id} delayMs={idx * 110}>
                <section className="karam-liquid-glass rounded-[24px] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="karam-typo-rise font-display-serif text-xl font-bold text-[#fbf0c4] sm:text-2xl">
                      {section.heading}
                    </h2>
                  </div>
                  <p className="karam-typo-fade mt-2.5 text-[15px] leading-relaxed text-[#f3dc93] sm:text-[17px]">
                    {section.content}
                  </p>
                </section>
              </StaggerItem>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/menu")}
              className="karam-gold-btn inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-[14px] font-bold text-[#111111] sm:text-[15px]"
            >
              <span>{t.about.exploreMenu}</span>
              <ChevronRight className="h-4.5 w-4.5 stroke-[2.6] text-[#111111] rtl:rotate-180" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleBook}
              className="karam-nav-pill px-6 py-2.5 font-body-serif text-[14px] font-bold text-[#111111] sm:text-[15px]"
            >
              {t.about.bookViaWhatsApp}
            </button>
          </div>
        </main>
      </div>

      <Footer onUnconfiguredAction={onUnconfiguredAction} showSubNav />
    </div>
  );
}
