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

let prefetched = false;

export function prefetchAllRoutes(): void {
  if (prefetched || typeof window === "undefined") return;
  prefetched = true;
  void Promise.allSettled([
    loadMenuPage(),
    loadBookingPage(),
    loadChooseDishesPage(),
    loadAboutPage(),
    loadLocationPage(),
  ]).then((results) => {
    if (results.some((result) => result.status === "rejected")) {
      prefetched = false;
    }
  });
}
