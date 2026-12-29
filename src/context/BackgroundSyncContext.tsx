import type { ReactNode } from "react";

export interface SyncSlide {
  id: string;
  src: string;
  avifSrc?: string;
  mobileSrc?: string;
  mobileAvifSrc?: string;
  fallbackSrc?: string;
  lqip?: string;
  position: string;
}

/**
 * Signature Hero photograph supplied by the user for Eng Seng Restaurant (永成餐室),
 * served as high-clarity responsive AVIF/WebP (118–201 KB AVIF vs 2.6 MB raw PNG)
 * with original PNG fallback for sub-1s first paint.
 */
export const HERO_SLIDES: SyncSlide[] = [
  {
    id: "hero-exterior",
    src: "/assets/optimized/brand/hero-v2.webp",
    avifSrc: "/assets/optimized/brand/hero-v2.avif",
    mobileSrc: "/assets/optimized/brand/hero-v2-sm.webp",
    mobileAvifSrc: "/assets/optimized/brand/hero-v2-sm.avif",
    fallbackSrc: "/assets/aistudio/file_00000000ae0492108ee5ae8b01f5c6c0_bd82ec3c.png",
    lqip: "data:image/webp;base64,UklGRuQAAABXRUJQVlA4INgAAADwBACdASoQABgAPuleqE0pJSOiMAgBIB0JbACdMoMYHYV7ykRGIVvzu3fvi/1egpwA/eNgfIJgh4RAKYToKfyjHOMKImdOfcQFM5TajH3np41CRVmyBFh0NNd+isejFvEWWGWzWh4r+PZa4tJllWRRL6sotmnWBfOzUHmGK/tk5k3/2yAaAFtmxgzvB7Kxfr/Y1Rj9MOSUNJ9mbb9vg2E+YXnce+1bIzZST9rj1cDvKr10DfM2lZPob5oCaXJoDJMQn/4sRf3FsXlNHQ1TsmOt92jLN2fgAAA=",
    position: "50% 55%",
  },
];

/**
 * Ambient botanical/floral background slideshow preserved to keep site architecture unchanged.
 */
export const BACKGROUND_SLIDESHOW_SLIDES: SyncSlide[] = [
  { id: "slide-01", src: "/assets/optimized/backgrounds/slide-01.webp", avifSrc: "/assets/optimized/backgrounds/slide-01.avif", position: "50% 45%" },
  { id: "slide-02", src: "/assets/optimized/backgrounds/slide-02.webp", avifSrc: "/assets/optimized/backgrounds/slide-02.avif", position: "60% 50%" },
  { id: "slide-03", src: "/assets/optimized/backgrounds/slide-03.webp", avifSrc: "/assets/optimized/backgrounds/slide-03.avif", position: "50% 45%" },
  { id: "slide-04", src: "/assets/optimized/backgrounds/slide-04.webp", avifSrc: "/assets/optimized/backgrounds/slide-04.avif", position: "50% 50%" },
];

/** Exact 10-second visible hold per slide, independent of the smooth 1.5s fade transition */
export const SLIDESHOW_HOLD_MS = 10000;
export const SLIDESHOW_CROSSFADE_MS = 1500;

export function BackgroundSyncProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
