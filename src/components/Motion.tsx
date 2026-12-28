import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

interface RevealMeta {
  callback: () => void;
  queueKey?: string;
  queuePaceMs: number;
  maxQueueMs: number;
}

interface RevealPoolEntry {
  observer: IntersectionObserver;
  items: Map<Element, RevealMeta>;
}

interface QueueState {
  nextSlotTime: number;
  timers: Set<number>;
}

const revealObserverPool = new Map<string, RevealPoolEntry>();
const revealQueues = new Map<string, QueueState>();

function schedulePacedCallback(
  meta: RevealMeta,
  isAboveViewport: boolean
): (() => void) | null {
  if (!meta.queueKey || isAboveViewport || meta.queuePaceMs <= 0) {
    meta.callback();
    return null;
  }

  let q = revealQueues.get(meta.queueKey);
  if (!q) {
    q = { nextSlotTime: 0, timers: new Set() };
    revealQueues.set(meta.queueKey, q);
  }

  const now = performance.now();
  const maxAllowed = now + meta.maxQueueMs;
  const scheduledAt = Math.min(Math.max(now, q.nextSlotTime), maxAllowed);
  const delay = Math.max(0, Math.round(scheduledAt - now));
  q.nextSlotTime = scheduledAt + meta.queuePaceMs;

  if (delay === 0) {
    meta.callback();
    return null;
  }

  const queueKey = meta.queueKey;
  const timerId = window.setTimeout(() => {
    const active = revealQueues.get(queueKey);
    active?.timers.delete(timerId);
    if (active && active.timers.size === 0 && performance.now() > active.nextSlotTime + 400) {
      revealQueues.delete(queueKey);
    }
    meta.callback();
  }, delay);
  q.timers.add(timerId);
  return () => {
    window.clearTimeout(timerId);
    const active = revealQueues.get(queueKey);
    active?.timers.delete(timerId);
    if (active && active.timers.size === 0 && performance.now() > active.nextSlotTime + 400) {
      revealQueues.delete(queueKey);
    }
  };
}

function observeReveal(
  node: Element,
  threshold: number,
  rootMargin: string,
  meta: RevealMeta
): () => void {
  const key = `${threshold}|${rootMargin}`;
  let entry = revealObserverPool.get(key);

  if (!entry) {
    const items = new Map<Element, RevealMeta>();
    const observer = new IntersectionObserver(
      (entries) => {
        const triggered: Array<{
          meta: RevealMeta;
          top: number;
          left: number;
          aboveViewport: boolean;
        }> = [];

        for (const ioEntry of entries) {
          const rect = ioEntry.boundingClientRect;
          const aboveViewport = rect.bottom < 0;
          if (ioEntry.isIntersecting || aboveViewport) {
            const itemMeta = items.get(ioEntry.target);
            if (itemMeta) {
              items.delete(ioEntry.target);
              observer.unobserve(ioEntry.target);
              triggered.push({
                meta: itemMeta,
                top: rect.top,
                left: rect.left,
                aboveViewport,
              });
            }
          }
        }

        if (triggered.length > 1) {
          triggered.sort((a, b) =>
            Math.abs(a.top - b.top) > 12 ? a.top - b.top : a.left - b.left
          );
        }

        for (const t of triggered) {
          schedulePacedCallback(t.meta, t.aboveViewport);
        }

        if (items.size === 0) {
          observer.disconnect();
          revealObserverPool.delete(key);
        }
      },
      { threshold, rootMargin }
    );
    entry = { observer, items };
    revealObserverPool.set(key, entry);
  }

  entry.items.set(node, meta);
  entry.observer.observe(node);

  return () => {
    const current = revealObserverPool.get(key);
    if (!current) return;
    current.items.delete(node);
    current.observer.unobserve(node);
    if (current.items.size === 0) {
      current.observer.disconnect();
      revealObserverPool.delete(key);
    }
  };
}

/**
 * Passive safety-net sweep that runs briefly after momentum scroll stops
 * so elements already inside or scrolled past the viewport never stay hidden.
 */
const safetySweepCallbacks = new Map<Element, () => void>();
let safetyListening = false;
let safetyTimer: number | null = null;

function runSafetySweep() {
  safetyTimer = null;
  const vh = window.innerHeight || 800;
  for (const [node, reveal] of Array.from(safetySweepCallbacks.entries())) {
    if (!node.isConnected) {
      safetySweepCallbacks.delete(node);
      continue;
    }
    const rect = node.getBoundingClientRect();
    if (rect.height > 0 && (rect.top < vh * 0.94 || rect.bottom < 0)) {
      safetySweepCallbacks.delete(node);
      reveal();
    }
  }
}

function scheduleSafetySweep() {
  if (safetyTimer !== null) window.clearTimeout(safetyTimer);
  safetyTimer = window.setTimeout(runSafetySweep, 80);
}

function registerSafetySweep(node: Element, reveal: () => void): () => void {
  safetySweepCallbacks.set(node, reveal);
  if (!safetyListening && typeof window !== "undefined") {
    safetyListening = true;
    window.addEventListener("scroll", scheduleSafetySweep, { passive: true });
    window.addEventListener("resize", scheduleSafetySweep, { passive: true });
  }
  return () => {
    safetySweepCallbacks.delete(node);
    if (safetySweepCallbacks.size === 0 && safetyListening) {
      safetyListening = false;
      window.removeEventListener("scroll", scheduleSafetySweep);
      window.removeEventListener("resize", scheduleSafetySweep);
      if (safetyTimer !== null) {
        window.clearTimeout(safetyTimer);
        safetyTimer = null;
      }
    }
  };
}

/**
 * Shared-observer hook for smooth viewport-triggered CSS reveals.
 * `immediate` uses a double-rAF flip so above-the-fold elements still animate smoothly
 * on initial mount instead of skipping their CSS transition.
 */
export function useRevealInView<T extends HTMLElement = HTMLDivElement>(
  options?: {
    threshold?: number;
    rootMargin?: string;
    immediate?: boolean;
    queueKey?: string;
    queuePaceMs?: number;
    maxQueueMs?: number;
  }
) {
  const ref = useRef<T>(null);
  const immediate = options?.immediate ?? false;
  const threshold = options?.threshold ?? 0.04;
  const rootMargin = options?.rootMargin ?? "0px 0px -36px 0px";
  const queueKey = options?.queueKey;
  const queuePaceMs = options?.queuePaceMs ?? 0;
  const maxQueueMs = Math.min(options?.maxQueueMs ?? 180, 220);

  const [isVisible, setIsVisible] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (isVisible) return;

    if (prefersReducedMotion()) {
      setIsVisible(true);
      return;
    }

    if (immediate) {
      let raf2: number | null = null;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        if (raf2 !== null) window.cancelAnimationFrame(raf2);
      };
    }

    const node = ref.current;
    if (!node) return;

    let mounted = true;
    let revealed = false;
    let cancelPending: (() => void) | null = null;
    let rafReveal1: number | null = null;
    let rafReveal2: number | null = null;

    const trigger = () => {
      if (!mounted || revealed) return;
      revealed = true;
      setIsVisible(true);
    };

    const rect = node.getBoundingClientRect();
    if (rect.height > 0 && rect.top < window.innerHeight * 0.92) {
      rafReveal1 = window.requestAnimationFrame(() => {
        rafReveal2 = window.requestAnimationFrame(() => {
          if (rect.bottom < 0 || !queueKey || queuePaceMs <= 0) {
            trigger();
          } else {
            cancelPending = schedulePacedCallback(
              { callback: trigger, queueKey, queuePaceMs, maxQueueMs },
              false
            );
          }
        });
      });
      return () => {
        mounted = false;
        if (rafReveal1 !== null) window.cancelAnimationFrame(rafReveal1);
        if (rafReveal2 !== null) window.cancelAnimationFrame(rafReveal2);
        cancelPending?.();
      };
    }

    if (typeof IntersectionObserver === "undefined") {
      trigger();
      return () => {
        mounted = false;
      };
    }

    const stopObserver = observeReveal(node, threshold, rootMargin, {
      callback: trigger,
      queueKey,
      queuePaceMs,
      maxQueueMs,
    });
    const stopSafety = registerSafetySweep(node, () => {
      if (revealed) return;
      cancelPending?.();
      cancelPending = schedulePacedCallback(
        { callback: trigger, queueKey, queuePaceMs, maxQueueMs },
        false
      );
    });

    return () => {
      mounted = false;
      cancelPending?.();
      stopObserver();
      stopSafety();
    };
  }, [immediate, isVisible, threshold, rootMargin, queueKey, queuePaceMs, maxQueueMs]);

  return { ref, isVisible };
}

interface MaskedTextRevealProps {
  text: string;
  mode?: "words" | "chars" | "block";
  delayMs?: number;
  staggerMs?: number;
  className?: string;
  unitClassName?: string;
  immediate?: boolean;
}

/**
 * Kinetic masked typography reveal with smooth vertical rise.
 * Preserves full screen-reader accessibility via aria-label on split modes.
 */
export function MaskedTextReveal({
  text,
  mode = "words",
  delayMs = 0,
  staggerMs = 42,
  className = "",
  unitClassName = "",
  immediate = false,
}: MaskedTextRevealProps) {
  const { ref, isVisible } = useRevealInView<HTMLSpanElement>({
    immediate,
    threshold: 0.02,
    rootMargin: "0px 0px -24px 0px",
  });

  if (mode === "block") {
    return (
      <span
        ref={ref}
        className={`karam-text-mask inline-block ${
          isVisible ? "karam-text-mask--visible" : ""
        } ${className}`}
      >
        <span
          className={`karam-text-unit inline-block ${unitClassName}`}
          style={{ transitionDelay: `${delayMs}ms` }}
        >
          {text}
        </span>
      </span>
    );
  }

  const units = mode === "chars" ? Array.from(text) : text.split(" ");

  return (
    <span
      ref={ref}
      aria-label={text}
      className={`inline-flex flex-wrap justify-center gap-x-[0.26em] ${
        isVisible ? "karam-text-mask--visible" : ""
      } ${className}`}
      style={mode === "chars" ? { columnGap: 0 } : undefined}
    >
      {units.map((unit, idx) => {
        const display = unit === " " ? "\u00A0" : unit;
        return (
          <span
            key={`${idx}-${unit}`}
            aria-hidden="true"
            className="karam-text-mask inline-block"
          >
            <span
              className={`karam-text-unit inline-block ${unitClassName}`}
              style={{
                transitionDelay: `${delayMs + idx * staggerMs}ms`,
              }}
            >
              {display}
            </span>
          </span>
        );
      })}
    </span>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  immediate?: boolean;
  style?: CSSProperties;
  queueKey?: string;
  queuePaceMs?: number;
}

/**
 * Editorial staggered viewport reveal wrapper for cards, sections, and tiles.
 */
export function StaggerItem({
  children,
  delayMs = 0,
  className = "",
  immediate = false,
  style,
  queueKey,
  queuePaceMs = 0,
}: StaggerItemProps) {
  const { ref, isVisible } = useRevealInView<HTMLDivElement>({
    immediate,
    threshold: 0.04,
    rootMargin: "0px 0px -32px 0px",
    queueKey,
    queuePaceMs,
  });

  return (
    <div
      ref={ref}
      className={`karam-stagger-reveal ${
        isVisible ? "karam-stagger-reveal--visible" : ""
      } ${className}`}
      style={{
        ...style,
        transitionDelay: isVisible ? `${delayMs}ms` : "0ms",
      }}
    >
      {children}
    </div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Clean pass-through image frame wrapper (zero scroll-frame layout reads or jank).
 */
export function ParallaxFrame({
  children,
  className = "",
}: ParallaxFrameProps) {
  return (
    <div className={`karam-parallax-inner ${className}`}>
      {children}
    </div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Refined desktop-only magnetic hover attraction wrapper (fine pointers only).
 * Leaves mobile touch, layout, links, and click handlers completely untouched.
 */
export function MagneticButton({
  children,
  strength = 0.22,
  className = "",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      prefersReducedMotion() ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    const max = 8;
    const cx = Math.max(-max, Math.min(max, x));
    const cy = Math.max(-max, Math.min(max, y));
    node.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
    >
      {children}
    </div>
  );
}
