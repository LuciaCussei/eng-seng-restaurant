/**
 * Bounded-concurrency image preloader preventing network saturation on slow mobile
 * connections while warming upcoming photos ahead of scroll and navigation.
 */

const MAX_CONCURRENT_PRELOADS = 4;
const preloadedUrls = new Set<string>();
const queue: Array<{ url: string; high: boolean }> = [];
let activeCount = 0;

function drainQueue() {
  while (activeCount < MAX_CONCURRENT_PRELOADS && queue.length > 0) {
    const item = queue.shift();
    if (!item) break;
    activeCount++;

    const img = new Image();
    img.decoding = "async";
    if (item.high && "fetchPriority" in img) {
      (img as HTMLImageElement & { fetchPriority: string }).fetchPriority = "high";
    }
    const finish = () => {
      img.onload = null;
      img.onerror = null;
      activeCount = Math.max(0, activeCount - 1);
      drainQueue();
    };
    img.onload = () => {
      if (item.high && typeof img.decode === "function") {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = item.url;
  }
}

export function preloadImage(url: string | undefined, high = false): void {
  if (!url || typeof window === "undefined") return;
  if (!high) {
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g") {
      return;
    }
  }
  if (preloadedUrls.has(url)) return;
  preloadedUrls.add(url);

  if (high) {
    queue.unshift({ url, high: true });
  } else {
    queue.push({ url, high: false });
  }
  drainQueue();
}

export function preloadResponsiveImage(opts: {
  webpMobile?: string;
  webpDesktop?: string;
  mobileBreakpointW?: number;
  high?: boolean;
}): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  const bp = opts.mobileBreakpointW ?? 767;
  const isMobile = window.innerWidth <= bp;
  const target = isMobile
    ? (opts.webpMobile ?? opts.webpDesktop)
    : (opts.webpDesktop ?? opts.webpMobile);
  preloadImage(target, opts.high);
  return Promise.resolve();
}
