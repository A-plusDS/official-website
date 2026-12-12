"use client";

import { useEffect } from "react";

export default function ServiceRevealObserver() {
  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rows = document.querySelectorAll<HTMLElement>(".reveal-row");

    if (reduced || !rows.length || typeof IntersectionObserver === "undefined") {
      rows.forEach((r) => r.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    rows.forEach((row) => {
      const rect = row.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        row.classList.add("is-visible");
      } else {
        observer.observe(row);
      }
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("js-reveal-ready");
    };
  }, []);

  return null;
}
