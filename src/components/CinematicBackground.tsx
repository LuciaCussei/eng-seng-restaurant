import { useEffect, useRef, useState } from "react";
import {
  BACKGROUND_SLIDESHOW_SLIDES,
  SLIDESHOW_CROSSFADE_MS,
  SLIDESHOW_HOLD_MS,
} from "../context/BackgroundSyncContext";

interface CinematicBackgroundProps {
  /**
   * "section" anchors the slideshow flush at the bottom edge of the Hero
   * inside the homepage content flow with a sticky full-viewport stage.
   * "page" spans the full viewport behind inner routes.
   */
  mode?: "section" | "page";
}

// Keep current index continuous across route navigations
let persistedSlideIndex = 0;

export function CinematicBackground({ mode = "page" }: CinematicBackgroundProps) {
  const totalSlides = BACKGROUND_SLIDESHOW_SLIDES.length;
  const [slideState, setSlideState] = useState<{ active: number; prev: number }>(() => {
    const start = persistedSlideIndex % totalSlides;
    return { active: start, prev: start };
  });

  // Mount remaining 3 slide <img> nodes immediately after initial frame so Hero LCP stays first
  const [allLayersMounted, setAllLayersMounted] = useState<boolean>(() => mode === "page");

  const imgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const activeRef = useRef(slideState.active);

  useEffect(() => {
    activeRef.current = slideState.active;
    persistedSlideIndex = slideState.active;
  }, [slideState.active]);

  useEffect(() => {
    if (allLayersMounted) return;
    const timer = window.setTimeout(() => {
      setAllLayersMounted(true);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [allLayersMounted]);

  // Decode all mounted background images upfront so every 10-second crossfade is instant and never stalls
  useEffect(() => {
    if (!allLayersMounted) return;
    let cancelled = false;
    const warmDecode = async () => {
      for (let i = 0; i < totalSlides; i++) {
        if (cancelled) return;
        const img = imgRefs.current[i];
        if (!img) continue;
        if (img.complete && img.naturalWidth > 0 && typeof img.decode === "function") {
          try {
            await img.decode();
          } catch {
            // Safe ignore if browser aborts decode on unmount
          }
        }
      }
    };
    const timer = window.setTimeout(() => {
      void warmDecode();
    }, 150);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [allLayersMounted, totalSlides]);

  // Clean, drift-free 10-second loop over all 4 persistent GPU opacity layers
  useEffect(() => {
    if (typeof window === "undefined" || totalSlides <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let timerId: number | null = null;

    const ensureSlideReady = (index: number): Promise<boolean> => {
      const slide = BACKGROUND_SLIDESHOW_SLIDES[index];
      if (!slide) return Promise.resolve(false);
      const existing = imgRefs.current[index];
      if (existing && existing.complete && existing.naturalWidth > 0) {
        if (typeof existing.decode === "function") {
          return existing
            .decode()
            .then(() => true)
            .catch(() => true);
        }
        return Promise.resolve(true);
      }

      return new Promise((resolve) => {
        const loader = new Image();
        loader.decoding = "async";
        const done = (ok: boolean) => {
          loader.onload = null;
          loader.onerror = null;
          resolve(ok);
        };
        loader.onload = () => {
          if (typeof loader.decode === "function") {
            loader.decode().then(() => done(true)).catch(() => done(true));
          } else {
            done(true);
          }
        };
        loader.onerror = () => done(false);
        loader.src = slide.src;
      });
    };

    const scheduleTick = (delayMs: number) => {
      if (timerId !== null) window.clearTimeout(timerId);
      timerId = window.setTimeout(async () => {
        if (cancelled) return;
        if (document.hidden) {
          scheduleTick(SLIDESHOW_HOLD_MS);
          return;
        }
        const current = activeRef.current;
        const next = (current + 1) % totalSlides;
        const ok = await ensureSlideReady(next);
        if (cancelled) return;
        if (ok) {
          setSlideState({ active: next, prev: current });
        }
        scheduleTick(SLIDESHOW_HOLD_MS);
      }, delayMs);
    };

    scheduleTick(SLIDESHOW_HOLD_MS);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (timerId !== null) {
          window.clearTimeout(timerId);
          timerId = null;
        }
      } else {
        scheduleTick(SLIDESHOW_HOLD_MS);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [totalSlides]);

  const { active, prev } = slideState;
  const isCrossfading = active !== prev;

  return (
    <div
      aria-hidden="true"
      className={
        mode === "section"
          ? "karam-cinema-bg karam-cinema-bg--section"
          : "karam-cinema-bg karam-cinema-bg--page"
      }
    >
      <div className="karam-cinema-bg__stage">
        <div className="karam-cinema-bg__motion">
          {BACKGROUND_SLIDESHOW_SLIDES.map((slide, index) => {
            if (!allLayersMounted && index !== active) {
              return null;
            }
            const isActive = index === active;
            const isPrev = isCrossfading && index === prev;
            const opacity = isActive || isPrev ? 1 : 0;
            const zIndex = isActive ? 2 : isPrev ? 1 : 0;

            return (
              <img
                key={slide.id}
                ref={(el) => {
                  imgRefs.current[index] = el;
                }}
                src={slide.src}
                alt=""
                loading="eager"
                decoding="async"
                fetchPriority={mode === "page" && index === active ? "high" : "low"}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.dataset.retried) {
                    img.dataset.retried = "1";
                    img.src = `${slide.src}?r=1`;
                  }
                }}
                style={{
                  objectPosition: slide.position,
                  opacity,
                  zIndex,
                  transition: isActive && isCrossfading
                    ? `opacity ${SLIDESHOW_CROSSFADE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`
                    : "none",
                }}
                className="karam-cinema-bg__layer"
              />
            );
          })}
        </div>

        <div
          className={
            mode === "section"
              ? "karam-cinema-bg__veil karam-cinema-bg__veil--section"
              : "karam-cinema-bg__veil"
          }
        />
      </div>
    </div>
  );
}
