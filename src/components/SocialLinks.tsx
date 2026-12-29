import { RESTAURANT_CONFIG, buildWhatsAppUrl } from "../data/restaurant";
import { useI18n } from "../i18n/I18nContext";

interface SocialLinksProps {
  size?: "sm" | "md";
  onUnconfiguredAction: (title: string, message: string) => void;
}

export function SocialLinks({
  size = "md",
  onUnconfiguredAction,
}: SocialLinksProps) {
  const { t } = useI18n();
  const btnSize = size === "sm" ? "h-9 w-9" : "h-10 w-10 sm:h-11 sm:w-11";
  const iconSize = size === "sm" ? "h-4.5 w-4.5" : "h-5 w-5 sm:h-[21px] sm:w-[21px]";
  const btnStyle = "karam-social-btn";

  const directWhatsApp = RESTAURANT_CONFIG.socialLinks.whatsapp.trim();
  const whatsappUrl =
    directWhatsApp ||
    buildWhatsAppUrl(
      RESTAURANT_CONFIG.whatsappPhone,
      t.booking.defaultReservationMsg
    );
  const facebookUrl = RESTAURANT_CONFIG.socialLinks.facebook.trim();
  const instagramUrl = RESTAURANT_CONFIG.socialLinks.instagram.trim();

  const whatsAppIcon = (
    <svg viewBox="0 0 24 24" className={iconSize} fill="currentColor" aria-hidden="true">
      <path d="M12 2.2C6.59 2.2 2.2 6.59 2.2 12c0 1.89.54 3.74 1.56 5.33L2.4 21.8l4.6-1.33A9.76 9.76 0 0 0 12 21.8c5.41 0 9.8-4.39 9.8-9.8S17.41 2.2 12 2.2Zm0 17.85a8.02 8.02 0 0 1-4.1-1.13l-.29-.18-2.73.79.79-2.66-.19-.31A8.02 8.02 0 1 1 12 20.05Zm4.41-6.01c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.43-.58 1.63-1.15.2-.56.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );

  const facebookIcon = (
    <svg viewBox="0 0 24 24" className={iconSize} fill="currentColor" aria-hidden="true">
      <path d="M13.5 21.5v-8.2h2.75l.41-3.2H13.5V8.06c0-.93.26-1.56 1.59-1.56h1.7V3.64A22.7 22.7 0 0 0 14.3 3.5c-2.46 0-4.15 1.5-4.15 4.26v2.34H7.38v3.2h2.77v8.2h3.35Z" />
    </svg>
  );

  const instagramIcon = (
    <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-2.5">
      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.meta.whatsAppAria}
          className={`${btnStyle} flex ${btnSize} shrink-0 items-center justify-center rounded-full`}
        >
          {whatsAppIcon}
        </a>
      ) : (
        <button
          type="button"
          onClick={() =>
            onUnconfiguredAction(
              "WhatsApp Not Configured",
              "Add your verified WhatsApp phone number to `whatsappPhone` in src/data/restaurant.ts."
            )
          }
          aria-label={t.meta.whatsAppAria}
          className={`${btnStyle} flex ${btnSize} shrink-0 items-center justify-center rounded-full`}
        >
          {whatsAppIcon}
        </button>
      )}

      {facebookUrl && (
        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.meta.facebookAria}
          className={`${btnStyle} flex ${btnSize} shrink-0 items-center justify-center rounded-full`}
        >
          {facebookIcon}
        </a>
      )}

      {instagramUrl && (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.meta.instagramAria}
          className={`${btnStyle} flex ${btnSize} shrink-0 items-center justify-center rounded-full`}
        >
          {instagramIcon}
        </a>
      )}
    </div>
  );
}
