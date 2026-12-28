import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ImgHTMLAttributes,
} from "react";
import { UtensilsCrossed } from "lucide-react";

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Optional fallback image URL tried if the primary src fails (e.g., full-size when thumb fails). */
  fallbackSrc?: string;
  /** Optional ultra-tiny blurred preview data URI shown instantly at 0ms while loading. */
  lqip?: string;
  /** Optional AVIF source URL rendered first inside <picture> for maximum compression. */
  avifSrc?: string;
  /** Optional media query restricting when avifSrc/avifSrcSet is selected (e.g. "(max-width: 767px)"). */
  avifMedia?: string;
  /** Optional AVIF responsive srcSet rendered first inside <picture>. */
  avifSrcSet?: string;
  /** Optional responsive WebP srcSet rendered inside <picture>. */
  webpSrcSet?: string;
}

/**
 * Session-level cache of successfully loaded image keys so scrolling away,
 * switching categories, or navigating back renders already-downloaded images
 * immediately at opacity 1 with zero blank frames, flicker, or re-fade.
 */
const MAX_LOADED_CACHE = 450;
const loadedImageCache = new Set<string>();

function markImageLoaded(key?: string, resolvedSrc?: string) {
  if (loadedImageCache.size > MAX_LOADED_CACHE) {
    const oldest = loadedImageCache.values().next().value;
    if (oldest !== undefined) loadedImageCache.delete(oldest);
  }
  if (key) loadedImageCache.add(key);
  if (resolvedSrc) loadedImageCache.add(resolvedSrc);
}

function isImageKnownLoaded(key?: string): boolean {
  return Boolean(key && loadedImageCache.has(key));
}

/**
 * Resilient, zero-flicker image component:
 * 1. Keeps the <picture>/<img> DOM tree 100% stable across its entire lifecycle
 *    (never wraps/unwraps <picture> after load — eliminates post-load blink & re-decode).
 * 2. Remembers loaded images in memory so scrolling away and returning is instantaneous.
 * 3. Serves AVIF via <picture>, falling back automatically to WebP / original.
 * 4. Retries once on transient network glitch, then tries `fallbackSrc`.
 */
export function SafeImage({
  src,
  fallbackSrc,
  lqip,
  avifSrc,
  avifMedia,
  avifSrcSet,
  webpSrcSet,
  srcSet,
  sizes,
  alt = "",
  className = "",
  style,
  onLoad,
  onError,
  ...rest
}: SafeImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const cacheKey = avifSrcSet ?? avifSrc ?? src;
  const knownCached = isImageKnownLoaded(cacheKey) || isImageKnownLoaded(src);

  const [currentSrc, setCurrentSrc] = useState<string | undefined>(src);
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState<boolean>(knownCached);
  const [wasCached, setWasCached] = useState<boolean>(knownCached);
  const [failed, setFailed] = useState(false);

  const prevSrcRef = useRef(src);
  const prevFallbackRef = useRef(fallbackSrc);

  // Only reset loading state when the actual image URL changes (never on unrelated re-renders)
  useEffect(() => {
    if (prevSrcRef.current === src && prevFallbackRef.current === fallbackSrc) {
      return;
    }
    prevSrcRef.current = src;
    prevFallbackRef.current = fallbackSrc;
    const cached = isImageKnownLoaded(cacheKey) || isImageKnownLoaded(src);
    setCurrentSrc(src);
    setAttempt(0);
    setLoaded(cached);
    setWasCached(cached);
    setFailed(false);
  }, [src, fallbackSrc, cacheKey]);

  // Synchronously detect images the browser already decoded in memory
  useLayoutEffect(() => {
    const node = imgRef.current;
    if (node && node.complete && node.naturalWidth > 0) {
      markImageLoaded(cacheKey, node.currentSrc || currentSrc);
      if (!loaded) {
        setLoaded(true);
        setWasCached(true);
      }
    }
  }, [currentSrc, cacheKey, loaded]);

  if (failed || !currentSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center karam-adaptive-slot text-[#e7c673]/60 ${className}`}
      >
        <UtensilsCrossed className="h-8 w-8" aria-hidden="true" />
      </div>
    );
  }

  const effectiveWebpSrcSet = webpSrcSet ?? srcSet;
  // Disable <source> entries on error retry so the browser falls back to WebP / original
  const usePicture =
    attempt === 0 && Boolean(avifSrc || avifSrcSet || effectiveWebpSrcSet);

  // Inline LQIP background directly on <img> while loading keeps the DOM flat & stable
  // and avoids mounting/unmounting extra overlay nodes after load.
  const imgStyle =
    !loaded && lqip
      ? {
          ...style,
          backgroundImage: `url("${lqip}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }
      : style;

  const placeholderClass = loaded
    ? wasCached
      ? ""
      : "karam-img-loaded"
    : lqip
      ? "karam-img-lqip"
      : "karam-img-shimmer";

  const imgEl = (
    <img
      referrerPolicy="no-referrer"
      {...rest}
      ref={imgRef}
      src={currentSrc}
      srcSet={attempt === 0 ? srcSet : undefined}
      sizes={sizes}
      alt={alt}
      style={imgStyle}
      className={`${className} ${placeholderClass}`}
      onLoad={(e) => {
        markImageLoaded(cacheKey, e.currentTarget.currentSrc || currentSrc);
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        if (attempt === 0 && src) {
          setAttempt(1);
          setLoaded(false);
          setWasCached(false);
          const sep = src.includes("?") ? "&" : "?";
          setCurrentSrc(`${src}${sep}r=1`);
          return;
        }
        if (attempt === 1 && fallbackSrc && fallbackSrc !== src) {
          setAttempt(2);
          setLoaded(false);
          setWasCached(false);
          setCurrentSrc(fallbackSrc);
          return;
        }
        setFailed(true);
        onError?.(e);
      }}
    />
  );

  // Always preserve the exact same DOM shape (<picture> or <img>) until error retry
  if (usePicture) {
    return (
      <picture className="block h-full w-full">
        {(avifSrcSet || avifSrc) && (
          <source
            type="image/avif"
            media={avifMedia}
            srcSet={avifSrcSet ?? avifSrc}
            sizes={avifSrcSet ? sizes : undefined}
          />
        )}
        {effectiveWebpSrcSet && (
          <source
            type="image/webp"
            srcSet={effectiveWebpSrcSet}
            sizes={sizes}
          />
        )}
        {imgEl}
      </picture>
    );
  }

  return imgEl;
}
