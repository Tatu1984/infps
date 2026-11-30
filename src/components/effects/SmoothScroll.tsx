import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Eased wheel scrolling for the whole site.
 *
 * - Mouse and trackpad scrolling glide instead of stepping.
 * - Touch devices keep their native momentum scrolling.
 * - Visitors who ask for reduced motion get plain native scrolling.
 * - Scrollable overlays (mobile menu, dialogs) opt out with `data-lenis-prevent`.
 *
 * Renders nothing; mount it once inside the router.
 */
// The running instance, shared so other controls can scroll through it.
let activeLenis: Lenis | null = null;

/** Glide back to the top of the page (instant when smooth scrolling is off). */
export const scrollToTop = () => {
  if (activeLenis) {
    activeLenis.scrollTo(0, { duration: 0.9 });
    return;
  }
  const reduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
};

export const SmoothScroll = () => {
  const lenisRef = useRef<Lenis | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    // Needs both APIs; without them (very old browsers, test DOMs) scrolling stays native.
    if (typeof window.matchMedia !== "function" || typeof ResizeObserver === "undefined") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const start = () => {
      if (lenisRef.current || reducedMotion.matches) return;
      lenisRef.current = new Lenis({
        autoRaf: true,
        // In-page links glide too; the stop position below the sticky nav
        // comes from `scroll-padding-top` on <html> (theme.css).
        anchors: true,
        lerp: 0.11,
        wheelMultiplier: 1,
      });
      activeLenis = lenisRef.current;
    };
    const stop = () => {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      activeLenis = null;
    };
    const onPreferenceChange = () => (reducedMotion.matches ? stop() : start());

    start();
    reducedMotion.addEventListener("change", onPreferenceChange);
    return () => {
      reducedMotion.removeEventListener("change", onPreferenceChange);
      stop();
    };
  }, []);

  // A new page starts at the top, without gliding there from the old position.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
};
