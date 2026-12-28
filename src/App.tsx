/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, Suspense, lazy, useCallback, useEffect, useState, type ErrorInfo, type ReactNode } from "react";
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CinematicBackground } from "./components/CinematicBackground";
import { ConfigNoticeModal } from "./components/ConfigNoticeModal";
import { CookieConsentBanner } from "./components/CookieConsentBanner";
import { FullScreenMenu } from "./components/FullScreenMenu";
import { OfflineIndicator } from "./components/OfflineIndicator";
import { BackgroundSyncProvider } from "./context/BackgroundSyncContext";
import { BookingProvider } from "./context/BookingContext";
import { I18nProvider } from "./i18n/I18nContext";
import { Home } from "./pages/Home";
import { preloadImage } from "./utils/imagePreloader";
import {
  loadAboutPage,
  loadBookingPage,
  loadChooseDishesPage,
  loadLocationPage,
  loadMenuPage,
  prefetchAllRoutes,
} from "./utils/routePrefetch";

const AboutPage = lazy(loadAboutPage);
const BookingPage = lazy(loadBookingPage);
const ChooseDishesPage = lazy(loadChooseDishesPage);
const LocationPage = lazy(loadLocationPage);
const MenuPage = lazy(loadMenuPage);

interface NoticeState {
  title: string;
  message: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application error boundary caught:", error, info.componentStack);
    const isDynamicImportError =
      error.message.includes("Failed to fetch dynamically imported module") ||
      error.message.includes("Importing a module script failed") ||
      error.name === "ChunkLoadError";
    if (isDynamicImportError && typeof window !== "undefined") {
      try {
        const key = "eng_seng_chunk_reload_once";
        if (!window.sessionStorage.getItem(key)) {
          window.sessionStorage.setItem(key, "1");
          window.location.reload();
        }
      } catch {
        // Ignore privacy-mode storage errors
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="karam-page-bg flex min-h-screen flex-col items-center justify-center px-6 text-center text-[#fbf0c4]">
          <h1 className="font-display-serif text-3xl font-bold tracking-[0.06em] sm:text-4xl">
            Eng Seng Restaurant
          </h1>
          <p className="mt-3 max-w-md font-body-serif text-base text-[#f6e8be]/90">
            Something went wrong while loading this page. Please reload to continue.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="karam-nav-pill mt-6 inline-flex items-center justify-center px-6 py-2.5 font-body-serif text-sm font-bold text-[#1a1204]"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (typeof document === "undefined" || typeof window === "undefined") return;
    const canonicalUrl = `${window.location.origin}${pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute("content", canonicalUrl);
  }, [pathname]);
  return null;
}

function RouteAwareBackground() {
  const { pathname } = useLocation();
  if (pathname === "/") return null;
  return <CinematicBackground mode="page" />;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [notice, setNotice] = useState<NoticeState | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener("gmp-quota-exceeded", onQuotaExceeded);
    return () => window.removeEventListener("gmp-quota-exceeded", onQuotaExceeded);
  }, []);

  useEffect(() => {
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g") {
      return;
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timer: number | undefined;

    const scheduleWarm = () => {
      timer = window.setTimeout(() => {
        if (document.visibilityState !== "visible") return;
        const warm = () => {
          prefetchAllRoutes();
          preloadImage("/assets/optimized/brand/eng-seng-about-facade.webp");
          preloadImage("/assets/optimized/brand/eng-seng-about-interior.webp");
        };
        if (win.requestIdleCallback) {
          idleId = win.requestIdleCallback(warm, { timeout: 1500 });
        } else {
          warm();
        }
      }, 500);
    };

    if (document.readyState === "complete") {
      scheduleWarm();
    } else {
      window.addEventListener("load", scheduleWarm, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleWarm);
      if (timer !== undefined) window.clearTimeout(timer);
      if (idleId !== undefined) win.cancelIdleCallback?.(idleId);
    };
  }, []);

  const handleOpenMenu = useCallback(() => {
    prefetchAllRoutes();
    setMenuOpen(true);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const handleUnconfiguredAction = useCallback((title: string, message: string) => {
    setNotice({ title, message });
  }, []);

  const Router =
    (import.meta.env as Record<string, string | undefined>).VITE_SINGLE_FILE === "true"
      ? HashRouter
      : BrowserRouter;

  return (
    <I18nProvider>
      <Router>
      <ScrollToTop />
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{" "}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{" "}
            for instructions to update your account.
          </span>
        </div>
      )}

      <BackgroundSyncProvider>
        <div className="karam-scroll-shell">
          {/* Inner routes use full-viewport slideshow; Home renders it flush below Hero */}
          <RouteAwareBackground />

          <BookingProvider>
          <AppErrorBoundary>
          <Suspense fallback={<div className="karam-page-bg min-h-screen" aria-hidden="true" />}>
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    menuOpen={menuOpen}
                    onOpenMenu={handleOpenMenu}
                    selectedLanguage={selectedLanguage}
                    onSelectLanguage={setSelectedLanguage}
                    onUnconfiguredAction={handleUnconfiguredAction}
                  />
                }
              />
              <Route
                path="/menu"
                element={
                  <MenuPage
                    menuOpen={menuOpen}
                    onOpenMenu={handleOpenMenu}
                    selectedLanguage={selectedLanguage}
                    onSelectLanguage={setSelectedLanguage}
                    onUnconfiguredAction={handleUnconfiguredAction}
                  />
                }
              />
              <Route
                path="/about"
                element={
                  <AboutPage
                    menuOpen={menuOpen}
                    onOpenMenu={handleOpenMenu}
                    selectedLanguage={selectedLanguage}
                    onSelectLanguage={setSelectedLanguage}
                    onUnconfiguredAction={handleUnconfiguredAction}
                  />
                }
              />
              <Route path="/gallery" element={<Navigate to="/about" replace />} />
              <Route
                path="/location"
                element={
                  <LocationPage
                    menuOpen={menuOpen}
                    onOpenMenu={handleOpenMenu}
                    selectedLanguage={selectedLanguage}
                    onSelectLanguage={setSelectedLanguage}
                    onUnconfiguredAction={handleUnconfiguredAction}
                  />
                }
              />
              <Route
                path="/booking"
                element={
                  <BookingPage
                    menuOpen={menuOpen}
                    onOpenMenu={handleOpenMenu}
                    selectedLanguage={selectedLanguage}
                    onSelectLanguage={setSelectedLanguage}
                    onUnconfiguredAction={handleUnconfiguredAction}
                  />
                }
              />
              <Route
                path="/choose-dishes"
                element={
                  <ChooseDishesPage
                    menuOpen={menuOpen}
                    onOpenMenu={handleOpenMenu}
                    selectedLanguage={selectedLanguage}
                    onSelectLanguage={setSelectedLanguage}
                  />
                }
              />
              <Route
                path="*"
                element={
                  <Home
                    menuOpen={menuOpen}
                    onOpenMenu={handleOpenMenu}
                    selectedLanguage={selectedLanguage}
                    onSelectLanguage={setSelectedLanguage}
                    onUnconfiguredAction={handleUnconfiguredAction}
                  />
                }
              />
            </Routes>
          </Suspense>
          </AppErrorBoundary>
        </BookingProvider>
      </div>
      </BackgroundSyncProvider>

      <FullScreenMenu
        isOpen={menuOpen}
        onClose={handleCloseMenu}
        onUnconfiguredAction={handleUnconfiguredAction}
      />

      {notice && (
        <ConfigNoticeModal
          title={notice.title}
          message={notice.message}
          onClose={() => setNotice(null)}
        />
      )}

      <OfflineIndicator />
      <CookieConsentBanner />
      </Router>
    </I18nProvider>
  );
}
