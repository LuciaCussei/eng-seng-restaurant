export interface SocialLinksConfig {
  /** Full WhatsApp URL or leave empty to fall back to `whatsappPhone` configuration. */
  whatsapp: string;
  /** Official Facebook page URL. */
  facebook: string;
  /** Official Instagram profile URL. */
  instagram: string;
  /** Display handle for Instagram. */
  instagramHandle: string;
}

export interface LanguageOption {
  code: string;
  label: string;
  isConfigured: boolean;
}

export interface AboutSectionField {
  id: string;
  heading: string;
  content: string;
  isPlaceholder: boolean;
  configHint: string;
}

export interface LocationConfig {
  venueName: string;
  /** Chinese signage name displayed beneath/beside venue name */
  chineseName: string;
  /** Exact area / park placement shown on Google Maps */
  floorLabel: string;
  /** Full street address verbatim from Google Maps & WhatsApp listing */
  addressLine: string;
  /** Google Maps embed iframe URL (optional fallback when Maps JS key is unavailable) */
  mapEmbedUrl: string;
  /** Direct Google Maps directions URL */
  directionsUrl: string;
  /** Verified restaurant contact phone number for display/calling */
  contactPhone: string;
  /** Optional contact email (empty when not listed) */
  contactEmail: string;
  /** Official website / social URL */
  websiteUrl: string;
  openingHoursLabel: string;
  openingTime: string;
  dailyHours: string;
  rating: string;
  reviewCount: string;
  cuisineLabel: string;
  priceRange: string;
  highlight: string;
  accessibility: string;
  /** Default coordinates for 9007 Tampines Street 93, Singapore 528841 (refined live via Places API New on mount) */
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface RestaurantConfig {
  name: string;
  chineseName: string;
  mallSignageLabel: string;
  heroImage: string;
  heroCtaLabel: string;
  featuredHeadingLead: string;
  featuredHeadingAccent: string;
  featuredSubtitle: string;
  openingLabel: string;
  openingTime: string;
  /**
   * Digits only with country code, no "+" or spaces.
   * Verified from Eng Seng Restaurant's Google Maps & WhatsApp Business listing (+65 8611 2247).
   */
  whatsappPhone: string;
  whatsappReservationMessage: string;
  socialLinks: SocialLinksConfig;
  languages: LanguageOption[];
  aboutSections: AboutSectionField[];
  location: LocationConfig;
}

export interface BookingDishSelection {
  dishId: string;
  dishName: string;
  price?: string;
}

export interface WhatsAppBookingLabels {
  title: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  person: string;
  people: string;
  selectedDishes: string;
  message: string;
}

export interface WhatsAppBookingPayload {
  customerName: string;
  customerPhone: string;
  bookingDate?: string;
  bookingTime?: string;
  guestCount: number;
  selectedDishes: BookingDishSelection[];
  message?: string;
  labels?: WhatsAppBookingLabels;
}

export const RESTAURANT_CONFIG: RestaurantConfig = {
  name: "Eng Seng Restaurant",
  chineseName: "永成餐室",
  mallSignageLabel: "Tampines, Singapore",
  heroImage: "/assets/aistudio/file_00000000ae0492108ee5ae8b01f5c6c0_bd82ec3c.png",
  heroCtaLabel: "Explore Menu",
  featuredHeadingLead: "FEATURED",
  featuredHeadingAccent: "DISHES",
  featuredSubtitle: "A selection of our most loved dishes",
  openingLabel: "Open",
  openingTime: "Tue–Sun · 11:00–20:30",
  // Verified from the provided Google Maps & WhatsApp Business screenshots (+65 8611 2247).
  whatsappPhone: "6586112247",
  whatsappReservationMessage:
    "Hello Eng Seng Restaurant (9007 Tampines Street 93), I would like to make a reservation / order.",
  socialLinks: {
    // Leave empty so SocialLinks automatically routes through `whatsappPhone`
    whatsapp: "",
    // Verified Facebook page name (1,300 likes) from WhatsApp Business screenshot;
    // replace with direct vanity page URL if desired.
    facebook: "https://www.facebook.com/search/top?q=Eng%20Seng%20Restaurant%20Singapore",
    // Verified Instagram handle from WhatsApp Business screenshot
    instagram: "https://www.instagram.com/engsengrestaurant/",
    instagramHandle: "@engsengrestaurant",
  },
  languages: [
    { code: "en", label: "English", isConfigured: true },
    { code: "zh", label: "中文", isConfigured: true },
    { code: "ms", label: "Bahasa Melayu", isConfigured: true },
    { code: "ta", label: "தமிழ்", isConfigured: true },
  ],
  aboutSections: [
    {
      id: "introduction",
      heading: "Restaurant Introduction",
      content:
        "Eng Seng Restaurant (永成餐室) is a well-loved seafood restaurant in Singapore rated 4.1 stars across 802 reviews, renowned for its signature Black Pepper Crab, Chilli Crab, and classic zi char dishes.",
      isPlaceholder: false,
      configHint: "Based on the provided Google Maps & WhatsApp Business listings.",
    },
    {
      id: "location-highlight",
      heading: "Tampines Industrial Park A",
      content:
        "Located at 9007 Tampines Street 93, Tampines Industrial Park A, Singapore 528841. Call or message us on WhatsApp ahead of your visit to check availability and reserve your table or crabs.",
      isPlaceholder: false,
      configHint: "Verified from the Google Maps & WhatsApp Business screenshots.",
    },
    {
      id: "hours-pricing",
      heading: "Opening Hours & Pricing",
      content:
        "Closed on Mondays. Tuesday to Friday: 11:00–14:00 & 16:00–20:30. Saturday & Sunday: 14:00–21:30. Typical spend ranges from SGD 20 to 80 per person.",
      isPlaceholder: false,
      configHint: "Verified from listing hours.",
    },
  ],
  location: {
    venueName: "Eng Seng Restaurant",
    chineseName: "永成餐室",
    floorLabel: "Tampines Industrial Park A · Singapore",
    addressLine: "Tampines Industrial Park A, 9007 Tampines St 93, Singapore 528841, Singapore",
    mapEmbedUrl: "",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Eng+Seng+Restaurant+9007+Tampines+Street+93+Singapore+528841",
    contactPhone: "+65 8611 2247",
    contactEmail: "",
    websiteUrl: "https://www.facebook.com/search/top?q=Eng%20Seng%20Restaurant%20Singapore",
    openingHoursLabel: "Tue – Sun",
    openingTime: "Tue–Sun · 11:00",
    dailyHours: "Mon: Closed · Tue–Fri: 11:00–14:00, 16:00–20:30 · Sat–Sun: 14:00–21:30",
    rating: "4.1",
    reviewCount: "802",
    cuisineLabel: "Seafood Restaurant",
    priceRange: "SGD 20 – 80",
    highlight: "9007 Tampines Street 93",
    accessibility: "Dine-in & Takeaway",
    coordinates: {
      lat: 1.3347,
      lng: 103.9312,
    },
  },
};

export interface WhatsAppResult {
  opened: boolean;
  url?: string;
  reason?: string;
}

export function buildWhatsAppUrl(phoneNumber: string, messageText: string): string | null {
  const cleaned = phoneNumber.replace(/[^\d]/g, "");
  if (!cleaned) return null;
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(messageText)}`;
}

export function openWhatsAppReservation(phoneNumber: string): WhatsAppResult {
  const url = buildWhatsAppUrl(phoneNumber, RESTAURANT_CONFIG.whatsappReservationMessage);
  if (!url) {
    return {
      opened: false,
      reason:
        "WhatsApp reservation phone number is not configured yet. Add digits to `whatsappPhone` in src/data/restaurant.ts.",
    };
  }
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  return { opened: true, url };
}

export function buildWhatsAppBookingMessage(payload: WhatsAppBookingPayload): string {
  const guests = Math.max(1, Math.floor(payload.guestCount || 1));
  const labels: WhatsAppBookingLabels = payload.labels ?? {
    title: `${RESTAURANT_CONFIG.name} (${RESTAURANT_CONFIG.mallSignageLabel})`,
    name: "Name",
    phone: "Phone",
    date: "Date",
    time: "Time",
    guests: "Guests",
    person: "person",
    people: "people",
    selectedDishes: "Selected Dishes",
    message: "Message",
  };
  const lines: string[] = [
    `*${labels.title}*`,
    "",
    `${labels.name}: ${payload.customerName.trim()}`,
    `${labels.phone}: ${payload.customerPhone.trim()}`,
  ];

  if (payload.bookingDate && payload.bookingDate.trim()) {
    lines.push(`${labels.date}: ${payload.bookingDate.trim()}`);
  }
  if (payload.bookingTime && payload.bookingTime.trim()) {
    lines.push(`${labels.time}: ${payload.bookingTime.trim()}`);
  }

  lines.push(`${labels.guests}: ${guests} ${guests === 1 ? labels.person : labels.people}`);

  if (payload.selectedDishes.length > 0) {
    lines.push("", `${labels.selectedDishes}:`);
    for (const dish of payload.selectedDishes) {
      lines.push(
        dish.price ? `- ${dish.dishName} (${dish.price})` : `- ${dish.dishName}`
      );
    }
  }

  if (payload.message && payload.message.trim()) {
    lines.push("", `${labels.message}:`, payload.message.trim());
  }

  return lines.join("\n");
}

export function openWhatsAppBooking(
  phoneNumber: string,
  payload: WhatsAppBookingPayload
): WhatsAppResult {
  const messageText = buildWhatsAppBookingMessage(payload);
  const url = buildWhatsAppUrl(phoneNumber, messageText);
  if (!url) {
    return {
      opened: false,
      reason:
        "WhatsApp phone number is not configured yet. Add digits to `whatsappPhone` in src/data/restaurant.ts.",
    };
  }
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  return { opened: true, url };
}
