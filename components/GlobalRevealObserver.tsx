"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const LEGACY_STAGGER_SELECTORS = [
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
];

const LEGACY_SINGLE_SELECTORS: {
  selector: string;
  dir?: "left" | "right" | "up";
}[] = [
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
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.setAttribute("data-revealed", "true");
        el.removeAttribute("data-reveal-exit");
      });
      document
        .querySelectorAll<HTMLElement>("[data-aplus-reveal]")
        .forEach((el) => {
          el.removeAttribute("data-aplus-reveal");
          el.removeAttribute("data-reveal-dir");
          el.style.removeProperty("--reveal-delay");
        });
      return;
    }

    document.documentElement.classList.add("aplus-motion-ready");

    const settleTimers = new WeakMap<
      HTMLElement,
      ReturnType<typeof setTimeout>
    >();

    const revealLegacy = (el: HTMLElement) => {
      if (
        el.dataset.aplusReveal === "visible" ||
        el.dataset.aplusReveal === "done"
      ) {
        return;
      }
      el.dataset.aplusReveal = "visible";

      const prevTimer = settleTimers.get(el);
      if (prevTimer) clearTimeout(prevTimer);

      const delayMs =
        parseInt(el.style.getPropertyValue("--reveal-delay") || "0", 10) || 0;
      const t = setTimeout(() => {
        if (el.dataset.aplusReveal === "visible") {
          el.dataset.aplusReveal = "done";
          el.style.removeProperty("--reveal-delay");
        }
      }, 900 + delayMs);
      settleTimers.set(el, t);
    };

    const setNativeVisible = (el: HTMLElement) => {
      el.dataset.revealed = "true";
      el.removeAttribute("data-reveal-exit");
    };

    const setNativeHidden = (
      el: HTMLElement,
      rect: DOMRect | DOMRectReadOnly
    ) => {
      const vh = window.innerHeight || 800;
      // Record which edge the element left toward so exit reverses naturally
      el.dataset.revealExit = rect.bottom < vh * 0.45 ? "top" : "bottom";
      el.dataset.revealed = "false";
    };

    const syncNativeElement = (el: HTMLElement, forceVisible?: boolean) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (forceVisible) {
        setNativeVisible(el);
        return;
      }

      // If user has scrolled to the bottom of the page, ensure visible footer/lower elements reveal cleanly
      const inView =
        rect.top <= vh * 0.94 && (rect.bottom >= vh * 0.04 || nearBottom);

      if (inView) {
        setNativeVisible(el);
      } else if (rect.top > vh + 24 || rect.bottom < -24) {
        setNativeHidden(el, rect);
      }
    };

    // Bidirectional observer for modern [data-reveal] elements (animates in & reverses on exit)
    const nativeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            setNativeVisible(el);
          } else {
            const rect = entry.boundingClientRect;
            const vh = window.innerHeight || 800;
            // Only flip hidden once comfortably past viewport edge to avoid border flicker
            if (rect.top > vh * 0.96 || rect.bottom < vh * 0.04) {
              setNativeHidden(el, rect);
            }
          }
        });
      },
      {
        threshold: [0, 0.06],
        rootMargin: "-4% 0px -5% 0px",
      }
    );

    // Legacy one-shot observer for un-migrated internal subpages
    const legacyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealLegacy(entry.target as HTMLElement);
            legacyObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );

    const registerTargets = () => {
      // 1. Register Otherkind bidirectional [data-reveal] elements
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.dataset.revealBound === "true") return;
        el.dataset.revealBound = "true";
        if (!el.dataset.revealed) {
          el.dataset.revealed = "false";
        }
        requestAnimationFrame(() => syncNativeElement(el));
        nativeObserver.observe(el);
      });

      // 2. Register legacy subpage elements until migrated page-by-page
      const candidates = new Map<
        HTMLElement,
        { delay: number; dir?: "left" | "right" | "up" }
      >();

      LEGACY_STAGGER_SELECTORS.forEach((selector) => {
        const parentSelector = selector.split(">")[0].trim();
        const childSelector = selector.split(">")[1].trim();
        document.querySelectorAll<HTMLElement>(parentSelector).forEach((parent) => {
          const items = parent.querySelectorAll<HTMLElement>(
            `:scope > ${childSelector}`
          );
          items.forEach((el, idx) => {
            if (!candidates.has(el)) {
              candidates.set(el, { delay: Math.min(idx, 6) * 85, dir: "up" });
            }
          });
        });
      });

      LEGACY_SINGLE_SELECTORS.forEach(({ selector, dir }) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          if (!candidates.has(el)) {
            candidates.set(el, { delay: 0, dir: dir || "up" });
          }
        });
      });

      candidates.forEach(({ delay, dir }, el) => {
        if (el.dataset.aplusReveal || el.hasAttribute("data-reveal")) return;
        const rect = el.getBoundingClientRect();
        const isInView =
          rect.top <= window.innerHeight * 0.94 && rect.bottom >= 0;

        if (dir && dir !== "up") el.dataset.revealDir = dir;
        if (delay > 0) el.style.setProperty("--reveal-delay", `${delay}ms`);

        if (isInView) {
          el.dataset.aplusReveal = "pending";
          requestAnimationFrame(() => {
            requestAnimationFrame(() => revealLegacy(el));
          });
        } else {
          el.dataset.aplusReveal = "pending";
          legacyObserver.observe(el);
        }
      });
    };

    registerTargets();

    let mutRaf: number | null = null;
    const mutObserver = new MutationObserver(() => {
      if (mutRaf) cancelAnimationFrame(mutRaf);
      mutRaf = requestAnimationFrame(() => registerTargets());
    });
    mutObserver.observe(document.body, { childList: true, subtree: true });

    let scrollRaf: number | null = null;
    const onScrollSync = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          syncNativeElement(el);
        });
        document
          .querySelectorAll<HTMLElement>('[data-aplus-reveal="pending"]')
          .forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.97) {
              revealLegacy(el);
              legacyObserver.unobserve(el);
            }
          });
      });
    };

    window.addEventListener("scroll", onScrollSync, { passive: true });
    window.addEventListener("resize", onScrollSync, { passive: true });

    return () => {
      nativeObserver.disconnect();
      legacyObserver.disconnect();
      mutObserver.disconnect();
      window.removeEventListener("scroll", onScrollSync);
      window.removeEventListener("resize", onScrollSync);
      if (mutRaf) cancelAnimationFrame(mutRaf);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
    };
  }, [pathname]);

  return null;
}
