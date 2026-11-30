import { useEffect } from "react";

/**
 * Content that sits below the fold eases into place the first time it is
 * scrolled into view. Works site-wide by selector, so pages need no markup.
 *
 * Safe by default: content is only ever hidden by this script, so with no
 * JavaScript, with reduced motion, in automated browsers (the prerenderer,
 * crawlers) and in print everything is simply visible.
 */
const TARGETS = [
  ".ip-section-head",
  ".ip-services > *",
  ".ip-cases > *",
  ".ip-values > *",
  ".ip-products > *",
  ".ip-process > *",
  ".ip-shift-grid > *",
  ".ip-grid > *",
  ".ip-stats",
  ".ip-quote",
  ".ip-band",
  ".ip-ins-grid > *",
  ".ip-prod-row",
].join(",");

const STAGGER_MS = 70;
const STAGGER_COLUMNS = 4;

export const ScrollReveal = () => {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      !("MutationObserver" in window) ||
      typeof window.matchMedia !== "function" ||
      navigator.webdriver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Anything already on screen stays put: no flash on page load.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
        const index = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.setProperty("--ip-reveal-delay", `${(index % STAGGER_COLUMNS) * STAGGER_MS}ms`);
        el.dataset.reveal = "pending";
        observer.observe(el);
      });
    };

    let frame: number | null = null;
    const scheduleScan = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        scan();
      });
    };

    scan();
    // Pages load lazily and lists re-render, so keep picking up new content.
    const mutations = new MutationObserver(scheduleScan);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        delete el.dataset.reveal;
      });
    };
  }, []);

  return null;
};
