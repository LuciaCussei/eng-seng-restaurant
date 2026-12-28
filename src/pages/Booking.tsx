import { useMemo, useRef, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Minus,
  Plus,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BrandEmblem } from "../components/BrandEmblem";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { MaskedTextReveal, StaggerItem } from "../components/Motion";
import { SafeImage } from "../components/SafeImage";
import { useBooking } from "../context/BookingContext";
import { MENU_ITEMS, type MenuDishItem } from "../data/dishes";
import {
  RESTAURANT_CONFIG,
  buildWhatsAppBookingMessage,
  buildWhatsAppUrl,
  openWhatsAppBooking,
} from "../data/restaurant";
import { useI18n } from "../i18n/I18nContext";
import { getLocalizedDish } from "../i18n/menuArabic";
import { getMenuImageSources } from "../utils/imagePaths";
import { getMenuPhotoClarityClass } from "../utils/menuPhotoClarity";

interface BookingPageProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
  onUnconfiguredAction: (title: string, message: string) => void;
}

export function BookingPage({
  menuOpen,
  onOpenMenu,
  selectedLanguage,
  onSelectLanguage,
  onUnconfiguredAction,
}: BookingPageProps) {
  const navigate = useNavigate();
  const { code, t } = useI18n();
  const {
    customerName,
    customerPhone,
    bookingDate,
    bookingTime,
    guestCount,
    selectedDishIds,
    message,
    setCustomerName,
    setCustomerPhone,
    setBookingDate,
    setBookingTime,
    setGuestCount,
    setMessage,
    removeDish,
    clearDishes,
  } = useBooking();

  const selectedDishes = useMemo(() => {
    if (selectedDishIds.length === 0) return [] as MenuDishItem[];
    const map = new Map<string, MenuDishItem>(
      MENU_ITEMS.map((item) => [item.id, item])
    );
    const list: MenuDishItem[] = [];
    for (const id of selectedDishIds) {
      const found = map.get(id);
      if (found) list.push(found);
    }
    return list;
  }, [selectedDishIds]);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const timeInputRef = useRef<HTMLInputElement>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sentNotice, setSentNotice] = useState(false);

  const todayIso = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }, []);

  const trimmedName = customerName.trim();
  const trimmedPhone = customerPhone.trim();
  const trimmedDate = bookingDate.trim();
  const trimmedTime = bookingTime.trim();
  const isPhoneValid = trimmedPhone.replace(/[^\d]/g, "").length >= 6;
  const isFormValid =
    trimmedName.length > 0 &&
    isPhoneValid &&
    trimmedDate.length > 0 &&
    trimmedTime.length > 0;

  const whatsappUrl = useMemo(() => {
    const text = buildWhatsAppBookingMessage({
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      bookingDate: trimmedDate,
      bookingTime: trimmedTime,
      guestCount,
      selectedDishes: selectedDishes.map((dish) => ({
        dishId: dish.id,
        dishName: getLocalizedDish(dish, code).name,
        price: dish.price,
      })),
      message,
      labels: {
        title: t.booking.whatsAppTitle,
        name: t.booking.whatsAppName,
        phone: t.booking.whatsAppPhone,
        date: t.booking.whatsAppDate,
        time: t.booking.whatsAppTime,
        guests: t.booking.whatsAppGuests,
        person: t.booking.person,
        people: t.booking.people,
        selectedDishes: t.booking.whatsAppDishes,
        message: t.booking.whatsAppMessage,
      },
    });
    return buildWhatsAppUrl(RESTAURANT_CONFIG.whatsappPhone, text);
  }, [
    trimmedName,
    trimmedPhone,
    trimmedDate,
    trimmedTime,
    guestCount,
    selectedDishes,
    message,
    code,
    t.booking,
  ]);

  const handleValidationCheck = (e?: React.MouseEvent | React.FormEvent) => {
    if (!trimmedName) {
      e?.preventDefault();
      setSentNotice(false);
      setErrorMessage(t.booking.errorName);
      nameInputRef.current?.focus();
      return false;
    }
    if (!isPhoneValid) {
      e?.preventDefault();
      setSentNotice(false);
      setErrorMessage(t.booking.errorPhone);
      phoneInputRef.current?.focus();
      return false;
    }
    if (!trimmedDate) {
      e?.preventDefault();
      setSentNotice(false);
      setErrorMessage(t.booking.errorDate);
      dateInputRef.current?.focus();
      return false;
    }
    if (!trimmedTime) {
      e?.preventDefault();
      setSentNotice(false);
      setErrorMessage(t.booking.errorTime);
      timeInputRef.current?.focus();
      return false;
    }
    if (!whatsappUrl) {
      e?.preventDefault();
      onUnconfiguredAction(
        "WhatsApp Not Configured",
        "Add your verified WhatsApp phone number to `whatsappPhone` in src/data/restaurant.ts."
      );
      return false;
    }
    setErrorMessage(null);
    setSentNotice(true);
    return true;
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

        <main className="relative z-10 mx-auto max-w-xl px-4 pt-2 pb-12 sm:px-6 sm:pt-4">
          {/* Emblem + Heading */}
          <div className="flex flex-col items-center text-center">
            <BrandEmblem
              alt={t.about.emblemAlt}
              className="karam-hero-emblem-enter h-20 w-20 text-[80px] sm:h-24 sm:w-24 sm:text-[96px]"
            />
            <div className="mt-2 flex w-full max-w-[230px] items-center gap-2.5 sm:max-w-[280px]">
              <span className="karam-gold-line karam-hero-divider-left flex-1" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rotate-45 border-[1.5px] border-[#f5c928] bg-[#002b20]"
              />
              <span className="karam-gold-line-right karam-hero-divider-right flex-1" aria-hidden="true" />
            </div>

            <h1
              className="mt-2 flex flex-wrap justify-center gap-x-[0.22em] text-[44px] leading-none font-bold italic drop-shadow-[0_3px_10px_rgba(0,0,0,0.6)] sm:text-[56px]"
              style={{ fontFamily: '"Lobster Two", Georgia, serif' }}
            >
              <MaskedTextReveal text={t.booking.bookWord} mode="block" immediate className="text-[#fcf0c6]" />
              <MaskedTextReveal
                text={t.booking.nowWord}
                mode="block"
                immediate
                delayMs={120}
                className="text-[#e7c673]"
              />
            </h1>

            <p className="font-body-serif mt-2 max-w-md text-[15px] leading-snug text-[#f3dc93] sm:text-[17px]">
              <MaskedTextReveal
                text={t.booking.subtitle}
                mode="block"
                immediate
                delayMs={180}
              />
            </p>
          </div>

          {/* Single Clean Luxury Booking Card */}
          <StaggerItem delayMs={160} immediate>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!handleValidationCheck(e)) return;
                openWhatsAppBooking(RESTAURANT_CONFIG.whatsappPhone, {
                  customerName: trimmedName,
                  customerPhone: trimmedPhone,
                  bookingDate: trimmedDate,
                  bookingTime: trimmedTime,
                  guestCount,
                  selectedDishes: selectedDishes.map((dish) => ({
                    dishId: dish.id,
                    dishName: getLocalizedDish(dish, code).name,
                    price: dish.price,
                  })),
                  message,
                  labels: {
                    title: t.booking.whatsAppTitle,
                    name: t.booking.whatsAppName,
                    phone: t.booking.whatsAppPhone,
                    date: t.booking.whatsAppDate,
                    time: t.booking.whatsAppTime,
                    guests: t.booking.whatsAppGuests,
                    person: t.booking.person,
                    people: t.booking.people,
                    selectedDishes: t.booking.whatsAppDishes,
                    message: t.booking.whatsAppMessage,
                  },
                });
              }}
              noValidate
              className="karam-liquid-glass mt-6 space-y-5 rounded-[28px] p-5 sm:p-7"
            >
            {/* Name */}
            <label className="block">
              <span className="karam-typo-rise font-body-serif inline-block text-[15px] font-semibold text-[#fbf0c4]">
                {t.booking.nameLabel}
              </span>
              <input
                ref={nameInputRef}
                type="text"
                required
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                  if (sentNotice) setSentNotice(false);
                }}
                placeholder={t.booking.namePlaceholder}
                className="karam-liquid-input mt-1.5 w-full rounded-xl px-4 py-3 text-[16px] text-[#fcf0c6] placeholder-[#f3dc93]/60 focus:outline-none"
              />
            </label>

            {/* Phone */}
            <label className="block">
              <span className="karam-typo-rise font-body-serif inline-block text-[15px] font-semibold text-[#fbf0c4]">
                {t.booking.phoneLabel}
              </span>
              <input
                ref={phoneInputRef}
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => {
                  setCustomerPhone(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                  if (sentNotice) setSentNotice(false);
                }}
                placeholder={t.booking.phonePlaceholder}
                className="karam-liquid-input mt-1.5 w-full rounded-xl px-4 py-3 text-[16px] text-[#fcf0c6] placeholder-[#f3dc93]/60 focus:outline-none"
              />
            </label>

            {/* Date & Time (Both Required) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="karam-typo-rise font-body-serif inline-flex items-center gap-2 text-[15px] font-semibold text-[#fbf0c4]">
                  <Calendar className="h-4 w-4 text-[#e7c673]" aria-hidden="true" />
                  {t.booking.dateLabel}
                </span>
                <input
                  ref={dateInputRef}
                  type="date"
                  required
                  min={todayIso}
                  value={bookingDate}
                  onChange={(e) => {
                    setBookingDate(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                    if (sentNotice) setSentNotice(false);
                  }}
                  className="karam-liquid-input mt-1.5 w-full rounded-xl px-4 py-3 text-[16px] text-[#fcf0c6] tabular-nums [color-scheme:dark] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="karam-typo-rise font-body-serif inline-flex items-center gap-2 text-[15px] font-semibold text-[#fbf0c4]">
                  <Clock className="h-4 w-4 text-[#e7c673]" aria-hidden="true" />
                  {t.booking.timeLabel}
                </span>
                <input
                  ref={timeInputRef}
                  type="time"
                  required
                  value={bookingTime}
                  onChange={(e) => {
                    setBookingTime(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                    if (sentNotice) setSentNotice(false);
                  }}
                  className="karam-liquid-input mt-1.5 w-full rounded-xl px-4 py-3 text-[16px] text-[#fcf0c6] tabular-nums [color-scheme:dark] focus:outline-none"
                />
              </label>
            </div>

            {/* Number of Guests */}
            <div>
              <span className="karam-typo-rise font-body-serif inline-flex items-center gap-2 text-[15px] font-semibold text-[#fbf0c4]">
                <Users className="h-4.5 w-4.5 text-[#e7c673]" aria-hidden="true" />
                {t.booking.guestsLabel}
              </span>
              <div className="karam-liquid-input mt-1.5 flex items-center justify-between rounded-xl px-3 py-2">
                <button
                  type="button"
                  onClick={() => setGuestCount(guestCount - 1)}
                  aria-label={t.booking.decreaseGuestsAria}
                  className="karam-liquid-pill flex h-10 w-10 touch-manipulation items-center justify-center rounded-full text-[#fbf0c4]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <div className="flex items-baseline gap-1.5">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={99}
                    value={guestCount}
                    onChange={(e) => {
                      const val = Number.parseInt(e.target.value, 10);
                      if (Number.isFinite(val)) setGuestCount(val);
                    }}
                    aria-label={t.booking.guestsLabel}
                    className="w-12 bg-transparent text-center text-xl font-bold text-[#fcf0c6] tabular-nums focus:outline-none"
                  />
                  <span className="text-sm font-medium text-[#f3dc93]">
                    {guestCount === 1 ? t.booking.person : t.booking.people}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setGuestCount(guestCount + 1)}
                  aria-label={t.booking.increaseGuestsAria}
                  className="karam-liquid-pill flex h-10 w-10 touch-manipulation items-center justify-center rounded-full text-[#fbf0c4]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Choose Dishes Button + Automatic Selected Dishes List */}
            <div className="karam-liquid-glass-inner space-y-3 rounded-2xl p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="karam-typo-rise font-body-serif inline-block text-[15px] font-semibold text-[#fbf0c4]">
                  {t.booking.selectedDishes}
                  {selectedDishes.length > 0 && (
                    <span className="ms-2 text-sm font-bold text-[#e7c673]">
                      ({selectedDishes.length})
                    </span>
                  )}
                </span>
                {selectedDishes.length > 1 && (
                  <button
                    type="button"
                    onClick={clearDishes}
                    className="text-xs font-semibold text-[#f3dc93] underline decoration-[#e7c673]/55 underline-offset-4 hover:text-[#fbf0c4]"
                  >
                    {t.booking.clearAll}
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => navigate("/choose-dishes")}
                className="karam-gold-btn inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[14.5px] font-bold text-[#1a1204]"
              >
                <UtensilsCrossed className="h-4.5 w-4.5 text-[#1a1204]" aria-hidden="true" />
                <span>
                  {selectedDishes.length > 0
                    ? t.booking.editDishes
                    : t.booking.chooseDishes}
                </span>
              </button>

              {selectedDishes.length === 0 ? (
                <p className="text-center text-sm text-[#f3dc93]/85">
                  {t.booking.chooseDishesHint}
                </p>
              ) : (
                <ul className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                  {selectedDishes.map((dish) => {
                    const localized = getLocalizedDish(dish, code);
                    const hasPhoto = Boolean(dish.image) && !dish.isPhotoPending;
                    const imgSources = getMenuImageSources(dish.image, "44px");
                    return (
                      <li
                        key={dish.id}
                        className="karam-liquid-glass-inner flex items-center gap-2.5 rounded-xl p-2"
                      >
                        {hasPhoto ? (
                          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg">
                            <SafeImage
                              src={imgSources.src ?? dish.image}
                              webpSrcSet={imgSources.webpSrcSet}
                              sizes={imgSources.sizes}
                              fallbackSrc={dish.image}
                              width={44}
                              height={44}
                              alt={localized.name}
                              className={`h-full w-full object-cover ${getMenuPhotoClarityClass(dish.id)}`}
                            />
                          </div>
                        ) : (
                          <div
                            aria-hidden="true"
                            className="karam-liquid-input flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#e7c673]/80"
                          >
                            <UtensilsCrossed className="h-4 w-4" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-[#fbf0c4]">
                            {localized.name}
                          </p>
                          <p dir="ltr" className="text-xs font-semibold text-[#e7c673] tabular-nums">
                            {dish.price}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeDish(dish.id)}
                          aria-label={t.booking.removeDishAria(localized.name)}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#e0bf6c] transition hover:bg-white/15 hover:text-[#fbf0c4]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Customer Message */}
            <label className="block">
              <span className="karam-typo-rise font-body-serif inline-block text-[15px] font-semibold text-[#fbf0c4]">
                {t.booking.messageLabel}
              </span>
              <span className="karam-typo-fade mt-0.5 block text-xs text-[#f3dc93]/85">
                {t.booking.messageHint}
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (sentNotice) setSentNotice(false);
                }}
                placeholder={t.booking.messagePlaceholder}
                className="karam-liquid-input mt-2 w-full rounded-xl px-4 py-3 text-[15px] leading-relaxed text-[#fcf0c6] placeholder-[#f3dc93]/60 focus:outline-none"
              />
            </label>

            {errorMessage && (
              <p
                role="alert"
                className="rounded-xl border border-amber-400/60 bg-amber-950/75 px-4 py-2.5 text-sm font-medium text-amber-200"
              >
                {errorMessage}
              </p>
            )}

            {sentNotice && whatsappUrl && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-400/50 bg-emerald-950/75 px-4 py-3 text-sm text-emerald-100"
              >
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#f5c928]" />
                <span>
                  {t.booking.openingNotice}{" "}
                  <strong>{RESTAURANT_CONFIG.location.contactPhone}</strong>.{" "}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#fbf0c4] underline underline-offset-2"
                  >
                    {t.booking.tapIfNeeded}
                  </a>
                </span>
              </div>
            )}

            {/* Native WhatsApp Link when valid so mobile & iframe browsers never block it */}
            {isFormValid && whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleValidationCheck(e)}
                className="karam-gold-btn inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-full px-6 py-3 text-[15.5px] font-bold text-[#1a1204]"
              >
                <MessageCircle className="h-4.5 w-4.5 text-[#1a1204]" aria-hidden="true" />
                <span>{t.booking.sendWhatsApp}</span>
              </a>
            ) : (
              <button
                type="submit"
                className="karam-gold-btn inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-full px-6 py-3 text-[15.5px] font-bold text-[#1a1204]"
              >
                <MessageCircle className="h-4.5 w-4.5 text-[#1a1204]" aria-hidden="true" />
                <span>{t.booking.sendWhatsApp}</span>
              </button>
            )}
            </form>
          </StaggerItem>
        </main>
      </div>

      <Footer onUnconfiguredAction={onUnconfiguredAction} showSubNav />
    </div>
  );
}
