/**
 * Retries transient dynamic module fetch errors (e.g. dev server restart or
 * spotty mobile network) before propagating to the error boundary.
 */
async function retryDynamicImport<T>(
  loader: () => Promise<T>,
  retries = 2,
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await loader();
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        await new Promise((resolve) => window.setTimeout(resolve, 250 * (attempt + 1)));
      }
    }
  }
  throw lastError;
}

/**
 * Shared route chunk loaders so lazy pages can be prefetched during idle time
 * or on menu intent (hover / focus / open) with zero circular imports.
 */
export const loadAboutPage = () =>
  retryDynamicImport(() => import("../pages/About").then((m) => ({ default: m.AboutPage })));

export const loadBookingPage = () =>
  retryDynamicImport(() => import("../pages/Booking").then((m) => ({ default: m.BookingPage })));

export const loadChooseDishesPage = () =>
  retryDynamicImport(() =>
    import("../pages/ChooseDishes").then((m) => ({ default: m.ChooseDishesPage })),
  );

export const loadLocationPage = () =>
  retryDynamicImport(() => import("../pages/Location").then((m) => ({ default: m.LocationPage })));

export const loadMenuPage = () =>
  retryDynamicImport(() => import("../pages/Menu").then((m) => ({ default: m.MenuPage })));

const ROUTE_LOADERS = new Map<string, () => Promise<unknown>>([
  ["/menu", loadMenuPage],
  ["/about", loadAboutPage],
  ["/location", loadLocationPage],
  ["/booking", loadBookingPage],
  ["/choose-dishes", loadChooseDishesPage],
]);

export function prefetchRouteByPath(path: string): void {
  const loader = ROUTE_LOADERS.get(path);
  if (loader) void loader();
}

function isDataSaverEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(conn?.saveData);
}

let prefetched = false;

export function prefetchAllRoutes(): void {
  if (prefetched || typeof window === "undefined" || isDataSaverEnabled()) return;
  prefetched = true;
  const loaders = [
    loadMenuPage,
    loadBookingPage,
    loadLocationPage,
    loadAboutPage,
    loadChooseDishesPage,
  ];
  void (async () => {
    let failed = false;
    for (const loader of loaders) {
      try {
        await loader();
      } catch {
        failed = true;
      }
    }
    if (failed) prefetched = false;
  })();
}

export function scheduleIdleRoutePrefetch(): () => void {
  if (typeof window === "undefined" || isDataSaverEnabled()) {
    return () => {};
  }
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  let idleId: number | null = null;
  let timerId: number | null = null;

  const start = () => {
    if (win.requestIdleCallback) {
      idleId = win.requestIdleCallback(() => {
        void loadMenuPage();
      }, { timeout: 2500 });
    } else {
      timerId = window.setTimeout(() => {
        void loadMenuPage();
      }, 1500);
    }
  };

  if (document.readyState === "complete") {
    start();
  } else {
    window.addEventListener("load", start, { once: true });
  }

  return () => {
    window.removeEventListener("load", start);
    if (idleId !== null && win.cancelIdleCallback) win.cancelIdleCallback(idleId);
    if (timerId !== null) window.clearTimeout(timerId);
  };
}
