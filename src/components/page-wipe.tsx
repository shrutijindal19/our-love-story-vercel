import { useBlocker, useRouter } from "@tanstack/react-router";
import { useCallback, useEffect, useRef } from "react";

const COVER_MS = 460;
const REVEAL_MS = 460;

type Phase = "idle" | "covering" | "covered" | "revealing";

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Circular page turn: a red circle grows from the centre until it covers the screen,
 * the page changes underneath, then the circle opens from the centre to reveal it.
 * Lives in the root layout and catches every page change, back and forward.
 */
export function PageWipe() {
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const phase = useRef<Phase>("idle");
  const frame = useRef(0);
  const safety = useRef(0);

  const run = useCallback((mode: "cover" | "reveal", duration: number) => {
    return new Promise<void>((resolve) => {
      const el = overlayRef.current;
      if (!el) {
        resolve();
        return;
      }
      const max = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 12;
      const start = performance.now();
      el.style.visibility = "visible";
      el.style.pointerEvents = "auto";

      const paint = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const r = ease(t) * max;
        el.style.background =
          mode === "cover"
            ? `radial-gradient(circle at 50% 50%, var(--wine) 0px, var(--burgundy) ${Math.max(0, r * 0.7)}px, var(--love-red-deep) ${Math.max(0, r - 5)}px, var(--champagne) ${Math.max(0, r - 4)}px, var(--champagne) ${r}px, transparent ${r + 1}px)`
            : `radial-gradient(circle at 50% 50%, transparent ${r}px, var(--champagne) ${r + 1}px, var(--champagne) ${r + 5}px, var(--love-red-deep) ${r + 6}px, var(--burgundy) ${r + max * 0.35}px, var(--wine) ${r + max}px)`;
        if (t < 1) {
          frame.current = requestAnimationFrame(paint);
        } else {
          resolve();
        }
      };
      frame.current = requestAnimationFrame(paint);
    });
  }, []);

  const reveal = useCallback(async () => {
    if (phase.current !== "covered") return;
    window.clearTimeout(safety.current);
    phase.current = "revealing";
    await run("reveal", REVEAL_MS);
    const el = overlayRef.current;
    if (el) {
      el.style.visibility = "hidden";
      el.style.pointerEvents = "none";
    }
    phase.current = "idle";
  }, [run]);

  useBlocker({
    enableBeforeUnload: false,
    shouldBlockFn: async ({ current, next }) => {
      if (current.pathname === next.pathname) return false;
      if (phase.current !== "idle") return false;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      phase.current = "covering";
      await run("cover", COVER_MS);
      phase.current = "covered";
      // never leave the screen covered if the page change stalls
      safety.current = window.setTimeout(() => void reveal(), 2500);
      return false;
    },
  });

  useEffect(() => {
    const unsubscribe = router.subscribe("onResolved", () => void reveal());
    return () => {
      unsubscribe();
      cancelAnimationFrame(frame.current);
      window.clearTimeout(safety.current);
    };
  }, [router, reveal]);

  return (
    <div
      ref={overlayRef}
      data-testid="page-wipe"
      aria-hidden="true"
      className="pointer-events-none invisible fixed inset-0 z-[60]"
    />
  );
}
