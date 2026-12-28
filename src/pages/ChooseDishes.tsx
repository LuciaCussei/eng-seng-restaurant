import { memo, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { ArrowLeft, Check, Search, UtensilsCrossed, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { MaskedTextReveal, useRevealInView } from "../components/Motion";
import { SafeImage } from "../components/SafeImage";
import { useBooking } from "../context/BookingContext";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuDishItem } from "../data/dishes";
import { useI18n } from "../i18n/I18nContext";
import { getCategoryLabel, getLocalizedDish } from "../i18n/menuArabic";
import { getMenuImageSources } from "../utils/imagePaths";
import { preloadResponsiveImage } from "../utils/imagePreloader";
import { getMenuPhotoClarityClass } from "../utils/menuPhotoClarity";

interface ChooseDishesPageProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
}

const INITIAL_SECTION_COUNT = 4;
const SECTION_BATCH_SIZE = 4;

const CHOOSE_FX = [
  "karam-fx--aperture",
  "karam-fx--prism-left",
  "karam-fx--glide-right",
  "karam-fx--horizon",
  "karam-fx--flip-left",
  "karam-fx--tilt",
  "karam-fx--prism-right",
  "karam-fx--curtain",
  "karam-fx--iris",
  "karam-fx--orbit",
  "karam-fx--flip-right",
  "karam-fx--slice",
] as const;

interface SelectableDishCardProps {
  dish: MenuDishItem;
  selected: boolean;
  fxIndex: number;
  onToggleDish: (dishId: string) => void;
}

const SelectableDishCard = memo(function SelectableDishCard({
  dish,
  selected,
  fxIndex,
  onToggleDish,
}: SelectableDishCardProps) {
  const { code } = useI18n();
  const localized = getLocalizedDish(dish, code);
  const hasPhoto = Boolean(dish.image) && !dish.isPhotoPending;
  const imgSources = getMenuImageSources(
    dish.image,
    "(max-width: 639px) 44vw, (max-width: 767px) 30vw, 240px",
  );
  const { ref, isVisible } = useRevealInView<HTMLButtonElement>({
    immediate: fxIndex < 6,
    threshold: 0.01,
    rootMargin: "0px 0px 420px 0px",
  });
  const fxClass = CHOOSE_FX[fxIndex % CHOOSE_FX.length];

  // Lookahead preloader so upcoming dish thumbnails decode before entering view
  useEffect(() => {
    if (!hasPhoto || fxIndex < 4) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          void preloadResponsiveImage({
            webpMobile: imgSources.webpMobile,
            webpDesktop: imgSources.src,
          });
        }
      },
      { rootMargin: "0px 0px 2200px 0px", threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasPhoto, fxIndex, imgSources.webpMobile, imgSources.src, ref]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onToggleDish(dish.id)}
      aria-pressed={selected}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[22px] text-start transition-[transform,border-color,background-color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbf0c4] active:scale-[0.97] ${
        fxIndex < 4 ? "karam-card-visible " : "karam-menu-card "
      }${
        fxIndex >= 4 && isVisible ? "karam-card-visible " : ""
      }${
        selected
          ? "karam-card-glass karam-liquid-glass--selected"
          : "karam-card-glass"
      }`}
    >
      {/* Selection checkmark indicator */}
      <span
        aria-hidden="true"
        className={`absolute top-2.5 end-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-md transition-colors duration-150 ${
          selected
            ? "border-[#fff6d3] bg-gradient-to-br from-[#fff5cf] via-[#e7c673] to-[#b98628] text-[#1a1204]"
            : "border-[#fbf0c4]/85 bg-[#001a13]/75 text-transparent group-hover:border-[#fbf0c4]"
        }`}
      >
        <Check className="h-4 w-4 stroke-[3]" />
      </span>

      {/* Dish photo or clean emblem fallback */}
      <div className="p-2 pb-0">
        {hasPhoto ? (
          <div
            className={`karam-fx ${fxClass} ${
              isVisible ? "karam-fx--visible" : ""
            } relative aspect-square w-full overflow-hidden rounded-[14px] karam-adaptive-slot`}
          >
            <SafeImage
              src={imgSources.src ?? dish.image}
              webpSrcSet={imgSources.webpSrcSet}
              sizes={imgSources.sizes}
              fallbackSrc={dish.image}
              width={480}
              height={480}
              alt={localized.name}
              loading={fxIndex < 10 ? "eager" : "lazy"}
              fetchPriority={fxIndex < 2 ? "high" : "auto"}
              decoding="async"
              className={`karam-fx-img ${getMenuPhotoClarityClass(dish.id)} block h-full w-full object-cover object-center`}
            />
          </div>
        ) : (
          <div className="flex aspect-square w-full items-center justify-center rounded-[14px] border border-[#e7c673]/25 bg-[#001a13]/85 text-[#e7c673]/75">
            <UtensilsCrossed className="h-9 w-9" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Dish name & price */}
      <div className="flex flex-1 flex-col justify-between px-3 pt-2.5 pb-3.5">
        <h3 className="karam-typo-rise font-display-serif line-clamp-2 text-[15px] leading-snug font-bold text-[#fbf0c4] sm:text-[16px]">
          {localized.name}
        </h3>
        <p dir="ltr" className="karam-typo-fade mt-1.5 text-[14px] font-bold text-[#e7c673] tabular-nums sm:text-[15px]">
          {dish.price}
        </p>
      </div>
    </button>
  );
});

export function ChooseDishesPage({
  menuOpen,
  onOpenMenu,
  selectedLanguage,
  onSelectLanguage,
}: ChooseDishesPageProps) {
  const navigate = useNavigate();
  const { code, t } = useI18n();
  const { selectedDishIds, toggleDish, clearDishes } = useBooking();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<string>("all");
  const [, startTransition] = useTransition();
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_SECTION_COUNT);
  const [query, setQuery] = useState("");
  const sentinelRef = useRef<HTMLDivElement>(null);

  const selectedSet = useMemo(() => new Set(selectedDishIds), [selectedDishIds]);

  const normalizedQuery = query.trim().toLowerCase();

  const allSections = useMemo(() => {
    const categories = MENU_CATEGORIES.filter((c) => c.id !== "all");
    const targetCategories =
      selectedCategory === "all"
        ? categories
        : categories.filter((c) => c.id === selectedCategory);

    return targetCategories
      .map((category) => ({
        category,
        items: MENU_ITEMS.filter((item) => {
          if (item.categoryId !== category.id) return false;
          if (!normalizedQuery) return true;
          const zh = getLocalizedDish(item, "zh");
          const ms = getLocalizedDish(item, "ms");
          const ta = getLocalizedDish(item, "ta");
          return (
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            zh.name.toLowerCase().includes(normalizedQuery) ||
            zh.description.toLowerCase().includes(normalizedQuery) ||
            ms.name.toLowerCase().includes(normalizedQuery) ||
            ms.description.toLowerCase().includes(normalizedQuery) ||
            ta.name.toLowerCase().includes(normalizedQuery) ||
            ta.description.toLowerCase().includes(normalizedQuery)
          );
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, normalizedQuery]);

  const isProgressive = selectedCategory === "all" && !normalizedQuery;
  const visibleSections = useMemo(
    () => (isProgressive ? allSections.slice(0, visibleCount) : allSections),
    [allSections, isProgressive, visibleCount],
  );
  const hasMoreSections = isProgressive && visibleCount < allSections.length;

  useEffect(() => {
    if (!hasMoreSections) return;
    const node = sentinelRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisibleCount(allSections.length);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleCount((prev) =>
            Math.min(prev + SECTION_BATCH_SIZE, allSections.length),
          );
        }
      },
      { rootMargin: "0px 0px 1400px 0px", threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMoreSections, allSections.length, visibleCount]);

  // Warm the first 6 visible dish thumbnails immediately on mount or filter change
  useEffect(() => {
    const firstWithPhotos = allSections
      .flatMap((s) => s.items)
      .filter((i) => i.image && !i.isPhotoPending)
      .slice(0, 6);
    for (let idx = 0; idx < firstWithPhotos.length; idx++) {
      const target = getMenuImageSources(firstWithPhotos[idx].image);
      void preloadResponsiveImage({
        webpMobile: target.webpMobile,
        webpDesktop: target.src,
        high: idx < 2,
      });
    }
  }, [allSections]);

  const totalCount = selectedDishIds.length;

  return (
    <div className="karam-page-bg relative flex min-h-[100dvh] flex-col">
      <div className="relative z-30">
        <Header
          menuOpen={menuOpen}
          onOpenMenu={onOpenMenu}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={onSelectLanguage}
          showHomeLink
        />
      </div>

      <main className="relative z-20 mx-auto w-full max-w-[1060px] flex-1 px-3.5 pt-1 pb-32 sm:px-6 sm:pt-2 sm:pb-36">
        {/* Back button */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate("/booking")}
            className="karam-liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-[#fbf0c4]"
          >
            <ArrowLeft className="h-4 w-4 text-[#e7c673] rtl:rotate-180" aria-hidden="true" />
            <span>{t.chooseDishes.backToBooking}</span>
          </button>

          {totalCount > 0 && (
            <button
              type="button"
              onClick={clearDishes}
              className="text-sm font-semibold text-[#f3dc93] underline decoration-[#e7c673]/60 underline-offset-4 hover:text-[#fbf0c4]"
            >
              {t.chooseDishes.clear} ({totalCount})
            </button>
          )}
        </div>

        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <h1
            className="flex flex-wrap justify-center gap-x-[0.22em] text-[42px] leading-none font-bold italic drop-shadow-[0_3px_10px_rgba(0,0,0,0.6)] sm:text-[54px]"
            style={{ fontFamily: '"Lobster Two", Georgia, serif' }}
          >
            <MaskedTextReveal text={t.chooseDishes.chooseWord} mode="block" immediate className="text-[#fcf0c6]" />
            <MaskedTextReveal
              text={t.chooseDishes.dishesWord}
              mode="block"
              immediate
              delayMs={120}
              className="text-[#e7c673]"
            />
          </h1>
          <p className="font-body-serif mt-2 max-w-md text-[15px] leading-snug text-[#f3dc93] sm:text-[17px]">
            <MaskedTextReveal
              text={t.chooseDishes.subtitle}
              mode="block"
              immediate
              delayMs={180}
            />
          </p>
        </div>

        {/* Search input */}
        <div className="mx-auto mt-5 max-w-md">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 start-4 h-4.5 w-4.5 -translate-y-1/2 text-[#e7c673]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.chooseDishes.searchPlaceholder}
              aria-label={t.chooseDishes.searchPlaceholder}
              className="karam-liquid-input w-full rounded-full py-3 pe-10 ps-11 text-[15px] text-[#fcf0c6] placeholder-[#f3dc93]/65 backdrop-blur-md focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={t.chooseDishes.clearSearchAria}
                className="absolute top-1/2 end-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#e7c673] hover:text-[#fbf0c4]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label={t.chooseDishes.categoriesAria}
          className="mt-4 flex items-center gap-2 overflow-x-auto pb-1.5 sm:mx-auto sm:flex-wrap sm:justify-center sm:gap-2.5 sm:overflow-visible"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = activeTab === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(category.id);
                  startTransition(() => {
                    setSelectedCategory(category.id);
                    if (category.id === "all") {
                      setVisibleCount(INITIAL_SECTION_COUNT);
                    }
                  });
                }}
                className={`flex h-9 shrink-0 items-center justify-center rounded-full px-3.5 text-[12.5px] whitespace-nowrap transition-transform duration-100 active:scale-95 sm:h-9.5 sm:px-4 sm:text-[13.5px] ${
                  active
                    ? "karam-gold-btn karam-no-sheen font-bold text-[#1a1204]"
                    : "karam-liquid-pill font-semibold text-[#fbf0c4]"
                }`}
              >
                {getCategoryLabel(category.id, code)}
              </button>
            );
          })}
        </div>

        {/* Selectable Dish Grid */}
        {visibleSections.length === 0 ? (
          <div className="karam-liquid-glass mx-auto mt-10 max-w-md rounded-[24px] p-6 text-center sm:p-8">
            {MENU_ITEMS.length === 0 ? (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#e7c673]/55 bg-[#001a13]/70 text-[#e7c673]">
                  <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display-serif mt-3.5 text-lg font-bold text-[#fbf0c4] sm:text-xl">
                  {t.chooseDishes.emptyTitle}
                </h2>
                <p className="font-body-serif mt-2 text-sm leading-relaxed text-[#f3dc93] sm:text-[15px]">
                  {t.chooseDishes.emptyBody}
                </p>
              </>
            ) : (
              <>
                <p className="font-body-serif text-base text-[#f3dc93]">
                  {t.chooseDishes.noMatches} &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveTab("all");
                    setSelectedCategory("all");
                  }}
                  className="karam-gold-btn mt-4 rounded-full px-5 py-2.5 text-sm font-bold text-[#1a1204]"
                >
                  {t.chooseDishes.showAll}
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-8">
            {visibleSections.map(({ category, items }, sectionIdx) => (
              <section key={category.id} aria-labelledby={`pick-section-${category.id}`}>
                <div className="mb-3.5 flex items-center justify-center gap-3 sm:mb-5 sm:gap-4">
                  <span className="karam-gold-line max-w-[80px] flex-1 sm:max-w-[140px]" aria-hidden="true" />
                  <h2
                    id={`pick-section-${category.id}`}
                    className="text-center text-[22px] font-bold tracking-wide text-[#fbf0c4] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:text-[26px]"
                  >
                    <MaskedTextReveal text={getCategoryLabel(category.id, code)} mode="block" />
                  </h2>
                  <span className="karam-gold-line-right max-w-[80px] flex-1 sm:max-w-[140px]" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 md:grid-cols-4">
                  {items.map((dish, dishIdx) => (
                    <SelectableDishCard
                      key={dish.id}
                      dish={dish}
                      selected={selectedSet.has(dish.id)}
                      fxIndex={sectionIdx * 5 + dishIdx}
                      onToggleDish={toggleDish}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {hasMoreSections && (
          <div ref={sentinelRef} aria-hidden="true" className="h-10 w-full" />
        )}
      </main>

      {/* Fixed Bottom Action Bar */}
      <div className="karam-liquid-glass fixed inset-x-0 bottom-0 z-40 rounded-none border-x-0 border-b-0 px-4 py-3">
        <div className="mx-auto flex max-w-[1060px] items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-display-serif truncate text-base font-bold text-[#fbf0c4] sm:text-lg">
              {totalCount === 0
                ? t.chooseDishes.tapToSelect
                : totalCount === 1
                  ? t.chooseDishes.oneSelected
                  : `${totalCount} ${t.chooseDishes.manySelected}`}
            </p>
            {totalCount > 0 && (
              <p className="truncate text-xs text-[#f3dc93] sm:text-sm">
                {t.chooseDishes.addedAuto}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate("/booking")}
            className="karam-gold-btn inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-bold text-[#1a1204] sm:px-7"
          >
            <Check className="h-4.5 w-4.5 stroke-[2.6] text-[#1a1204]" aria-hidden="true" />
            <span>{totalCount > 0 ? `${t.chooseDishes.done} (${totalCount})` : t.chooseDishes.done}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
