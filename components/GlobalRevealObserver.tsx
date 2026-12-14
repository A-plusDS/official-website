"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const STAGGER_GROUP_SELECTORS = [
  ".partner-cards-grid > .partner-card",
  ".work-archive-grid > .archive-card",
  ".process-timeline > .process-node-card",
  ".engagement-grid > .engagement-card",
  ".about-stages > .about-stage-item",
  ".about-work-collage > .about-collage-figure",
  ".about-model-connected > .about-model-node",
  ".stacked-rail > .stacked-story",
  ".filtered-list > .filtered-story",
  ".related-reading-grid > .related-card",
  ".services-hero-mosaic > .hero-mosaic-tile",
  ".deliv-grid > .deliv-item",
  ".showcase-grid > .device-frame",
  ".two-col > .info-card",
  ".narrative-grid > .narrative-block",
  ".site-footer .footer-grid > *",
];

const SINGLE_SELECTORS: { selector: string; dir?: "left" | "right" | "up" }[] = [
  { selector: ".sec2-header" },
  { selector: ".sec2-stage" },
  { selector: ".sec2-bottom-band" },
  { selector: ".sec3-header" },
  { selector: ".carousel-container" },
  { selector: ".confidential-banner" },
  { selector: ".partner-header" },
  { selector: ".partner-footer" },
  { selector: ".conversation-card" },
  { selector: ".contact-hero-head" },
  { selector: ".contact-form-card", dir: "left" },
  { selector: ".direct-contact-card", dir: "right" },
  { selector: ".about-opening-aside", dir: "right" },
  { selector: ".about-gap-grid > div:first-child" },
  { selector: ".about-work-head" },
  { selector: ".about-model-header" },
  { selector: ".about-cta-panel" },
  { selector: ".careers-section-head" },
  { selector: ".careers-roster-cta" },
  { selector: ".services-closing-card" },
  { selector: ".partner-process-head" },
  { selector: ".feature-spread" },
  { selector: ".collection-header" },
  { selector: ".secondary-lead" },
  { selector: ".journal-closing-strip" },
  { selector: ".article-lead-figure" },
  { selector: ".essay-pullquote" },
  { selector: ".essay-inline-figure" },
  { selector: ".essay-takeaways" },
  { selector: ".essay-closing-bar" },
  { selector: ".closing-cta-card" },
  { selector: ".case-hero" },
  { selector: ".hero-band" },
  { selector: ".meta-strip" },
  { selector: ".case-cta-footer" },
];

export default function GlobalRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      document.documentElement.classList.remove("aplus-motion-ready");
      document.querySelectorAll<HTMLElement>("[data-aplus-reveal]").forEach((el) => {
        el.removeAttribute("data-aplus-reveal");
        el.removeAttribute("data-reveal-dir");
        el.style.removeProperty("--reveal-delay");
      });
      return;
    }

    document.documentElement.classList.add("aplus-motion-ready");

    const settleTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

    const revealElement = (el: HTMLElement) => {
      if (el.dataset.aplusReveal === "visible" || el.dataset.aplusReveal === "done") {
        return;
      }
      el.dataset.aplusReveal = "visible";

      const prevTimer = settleTimers.get(el);
      if (prevTimer) clearTimeout(prevTimer);

      const delayMs = parseInt(el.style.getPropertyValue("--reveal-delay") || "0", 10) || 0;
      const t = setTimeout(() => {
        if (el.dataset.aplusReveal === "visible") {
          el.dataset.aplusReveal = "done";
          el.style.removeProperty("--reveal-delay");
        }
      }, 900 + delayMs);
      settleTimers.set(el, t);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            revealElement(target);
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -28px 0px" }
    );

    const registerTargets = () => {
      const candidates = new Map<HTMLElement, { delay: number; dir?: "left" | "right" | "up" }>();

      STAGGER_GROUP_SELECTORS.forEach((selector) => {
        const parentSelector = selector.split(">")[0].trim();
        document.querySelectorAll<HTMLElement>(parentSelector).forEach((parent) => {
          const items = parent.querySelectorAll<HTMLElement>(`:scope > ${selector.split(">")[1].trim()}`);
          items.forEach((el, idx) => {
            if (!candidates.has(el)) {
              candidates.set(el, { delay: Math.min(idx, 6) * 85, dir: "up" });
            }
          });
        });
      });

      SINGLE_SELECTORS.forEach(({ selector, dir }) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          if (!candidates.has(el)) {
            candidates.set(el, { delay: 0, dir: dir || "up" });
          }
        });
      });

      candidates.forEach(({ delay, dir }, el) => {
        if (el.dataset.aplusReveal) return;
        const rect = el.getBoundingClientRect();
        const isAboveOrInView = rect.top <= window.innerHeight * 0.94 && rect.bottom >= 0;

        if (dir && dir !== "up") {
          el.dataset.revealDir = dir;
        }
        if (delay > 0) {
          el.style.setProperty("--reveal-delay", `${delay}ms`);
        }

        if (isAboveOrInView) {
          el.dataset.aplusReveal = "pending";
          requestAnimationFrame(() => {
            requestAnimationFrame(() => revealElement(el));
          });
        } else {
          el.dataset.aplusReveal = "pending";
          observer.observe(el);
        }
      });
    };

    registerTargets();

    let mutRaf: number | null = null;
    const mutObserver = new MutationObserver(() => {
      if (mutRaf) cancelAnimationFrame(mutRaf);
      mutRaf = requestAnimationFrame(() => {
        registerTargets();
      });
    });

    mutObserver.observe(document.body, { childList: true, subtree: true });

    // Failsafe check on scroll so fast scrolling never leaves any card unrevealed
    const onScrollSafety = () => {
      document.querySelectorAll<HTMLElement>('[data-aplus-reveal="pending"]').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.96) {
          revealElement(el);
          observer.unobserve(el);
        }
      });
    };
    window.addEventListener("scroll", onScrollSafety, { passive: true });

    return () => {
      observer.disconnect();
      mutObserver.disconnect();
      window.removeEventListener("scroll", onScrollSafety);
      if (mutRaf) cancelAnimationFrame(mutRaf);
    };
  }, [pathname]);

  return null;
}
