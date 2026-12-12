"use client";

import { useEffect } from "react";

export default function ArticleReaderEffects() {
  useEffect(() => {
    const bar = document.getElementById("reading-progress");
    const article = document.getElementById("article-content");
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let scrollHandler: (() => void) | null = null;
    if (bar && article) {
      if (reducedMotion) {
        bar.style.display = "none";
      } else {
        const update = () => {
          const rect = article.getBoundingClientRect();
          const total = article.offsetHeight - window.innerHeight * 0.55;
          if (total <= 0) {
            bar.style.width = "0%";
            return;
          }
          const progress = Math.min(
            Math.max(-rect.top + window.innerHeight * 0.2, 0),
            total
          );
          bar.style.width = `${((progress / total) * 100).toFixed(1)}%`;
        };
        scrollHandler = update;
        window.addEventListener("scroll", update, { passive: true });
        update();
      }
    }

    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".toc-links a")
    );
    let observer: IntersectionObserver | null = null;
    if (links.length && typeof IntersectionObserver !== "undefined") {
      const headings = links
        .map((link) => {
          const href = link.getAttribute("href");
          return href && href.startsWith("#")
            ? document.getElementById(href.slice(1))
            : null;
        })
        .filter((el): el is HTMLElement => Boolean(el));

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              links.forEach((link) => {
                link.classList.toggle(
                  "active",
                  link.getAttribute("href") === `#${entry.target.id}`
                );
              });
            }
          });
        },
        { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
      );
      headings.forEach((h) => observer?.observe(h));
    }

    const mobileTocLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".toc-mobile a")
    );
    const closeMobileToc = (e: Event) => {
      const target = e.currentTarget as HTMLElement | null;
      const d = target?.closest("details");
      if (d) d.removeAttribute("open");
    };
    mobileTocLinks.forEach((a) => a.addEventListener("click", closeMobileToc));

    return () => {
      if (scrollHandler) {
        window.removeEventListener("scroll", scrollHandler);
      }
      if (observer) {
        observer.disconnect();
      }
      mobileTocLinks.forEach((a) =>
        a.removeEventListener("click", closeMobileToc)
      );
    };
  }, []);

  return (
    <div
      className="reading-progress-bar"
      id="reading-progress"
      aria-hidden="true"
    />
  );
}
