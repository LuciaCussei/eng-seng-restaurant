import type { ReactNode } from "react";

export interface SyncSlide {
  id: string;
  src: string;
  avifSrc?: string;
  mobileSrc?: string;
  position: string;
}

/**
 * Signature Hero photograph supplied by the user for Eng Seng Restaurant (永成餐室).
 */
export const HERO_SLIDES: SyncSlide[] = [
  {
    id: "hero-exterior",
    src: "/assets/aistudio/file_00000000ae0492108ee5ae8b01f5c6c0_bd82ec3c.png",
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
