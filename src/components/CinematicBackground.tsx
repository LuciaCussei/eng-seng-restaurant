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

  const imgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const activeRef = useRef(slideState.active);

  useEffect(() => {
    activeRef.current = slideState.active;
    persistedSlideIndex = slideState.active;
  }, [slideState.active]);

  // Clean 10-second slideshow loading only the next upcoming slide on demand
  useEffect(() => {
    if (typeof window === "undefined" || totalSlides <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    let cancelled = false;
    let timerId: number | null = null;
    let settleTimerId: number | null = null;

    const ensureSlideReady = (index: number): Promise<boolean> => {
      const slide = BACKGROUND_SLIDESHOW_SLIDES[index];
      if (!slide) return Promise.resolve(false);
      const existing = imgRefs.current[index];
      if (existing && existing.complete && existing.naturalWidth > 0) {
        return Promise.resolve(true);
      }

      return new Promise((resolve) => {
        const loader = new Image();
        loader.decoding = "async";
        let triedFallback = false;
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
        loader.onerror = () => {
          if (!triedFallback && slide.avifSrc) {
            triedFallback = true;
            loader.src = slide.src;
            return;
          }
          done(false);
        };
        loader.src = slide.avifSrc ?? slide.src;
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
          if (settleTimerId !== null) window.clearTimeout(settleTimerId);
          settleTimerId = window.setTimeout(() => {
            if (!cancelled) {
              setSlideState((s) => (s.active === next ? { active: next, prev: next } : s));
            }
          }, SLIDESHOW_CROSSFADE_MS + 100);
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
      if (settleTimerId !== null) window.clearTimeout(settleTimerId);
    };
  }, [totalSlides]);

  const [fadeReady, setFadeReady] = useState(false);
  const { active, prev } = slideState;
  const isCrossfading = active !== prev;

  useEffect(() => {
    if (!isCrossfading) {
      setFadeReady(false);
      return;
    }
    let raf2: number | null = null;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setFadeReady(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2 !== null) window.cancelAnimationFrame(raf2);
    };
  }, [isCrossfading, active]);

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
            const isActive = index === active;
            const isPrev = isCrossfading && index === prev;
            if (!isActive && !isPrev) {
              return null;
            }
            const zIndex = isPrev ? 2 : 1;

            return (
              <picture
                key={slide.id}
                style={{
                  opacity: isPrev && fadeReady ? 0 : 1,
                  zIndex,
                  transition: isPrev
                    ? `opacity ${SLIDESHOW_CROSSFADE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`
                    : "none",
                }}
                className="karam-cinema-bg__layer"
              >
                {slide.avifSrc && <source type="image/avif" srcSet={slide.avifSrc} />}
                <img
                  ref={(el) => {
                    imgRefs.current[index] = el;
                  }}
                  src={slide.src}
                  alt=""
                  loading={mode === "section" ? "lazy" : "eager"}
                  decoding="async"
                  fetchPriority={mode === "page" && isActive ? "high" : "low"}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.retried) {
                      img.dataset.retried = "1";
                      img.src = `${slide.src}?r=1`;
                    }
                  }}
                  style={{ objectPosition: slide.position }}
                  className="block h-full w-full object-cover"
                />
              </picture>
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
