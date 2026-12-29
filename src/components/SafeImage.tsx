import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ImgHTMLAttributes,
} from "react";
import { UtensilsCrossed } from "lucide-react";

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Optional fallback image URL tried if the primary src fails. */
  fallbackSrc?: string;
  /** Optional ultra-tiny blurred preview data URI shown instantly at 0ms while loading. */
  lqip?: string;
  /** Optional responsive AVIF srcSet rendered first inside <picture>. */
  avifSrcSet?: string;
  /** Optional responsive WebP srcSet rendered inside <picture>. */
  webpSrcSet?: string;
}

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

export function SafeImage({
  src,
  fallbackSrc,
  lqip,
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
  const knownCached = isImageKnownLoaded(src);

  const [currentSrc, setCurrentSrc] = useState<string | undefined>(src);
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState<boolean>(knownCached);
  const [wasCached, setWasCached] = useState<boolean>(knownCached);
  const [failed, setFailed] = useState(false);

  const prevSrcRef = useRef(src);
  const prevFallbackRef = useRef(fallbackSrc);

  useEffect(() => {
    if (prevSrcRef.current === src && prevFallbackRef.current === fallbackSrc) {
      return;
    }
    prevSrcRef.current = src;
    prevFallbackRef.current = fallbackSrc;
    const cached = isImageKnownLoaded(src);
    setCurrentSrc(src);
    setAttempt(0);
    setLoaded(cached);
    setWasCached(cached);
    setFailed(false);
  }, [src, fallbackSrc]);

  useLayoutEffect(() => {
    const node = imgRef.current;
    if (node && node.complete && node.naturalWidth > 0) {
      markImageLoaded(src, node.currentSrc || currentSrc);
      if (!loaded) {
        setLoaded(true);
        setWasCached(true);
      }
    }
  }, [currentSrc, src, loaded]);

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
  const usePicture = attempt === 0 && Boolean(avifSrcSet || effectiveWebpSrcSet);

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
        markImageLoaded(src, e.currentTarget.currentSrc || currentSrc);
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

  if (usePicture) {
    return (
      <picture className="block h-full w-full">
        {avifSrcSet && (
          <source
            type="image/avif"
            srcSet={avifSrcSet}
            sizes={sizes}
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
