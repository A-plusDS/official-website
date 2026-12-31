"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, label, summary, [role='option'], [role='combobox']";
const TEXT_INPUT_SELECTOR =
  "input, textarea, select, [contenteditable='true']";

type CursorMode = "idle" | "hover" | "text";

export default function OtherkindDotCursor() {
  const desktopLeadRef = useRef<HTMLSpanElement>(null);
  const desktopTrailRef = useRef<HTMLSpanElement>(null);
  const mobileLeadRef = useRef<HTMLSpanElement>(null);
  const mobileTrailRef = useRef<HTMLSpanElement>(null);
  const touchLayerRef = useRef<HTMLDivElement>(null);

  // 1. Desktop Cursor — Verbatim Lovable Dual-Dot Elastic Follow Implementation
  useEffect(() => {
    if (typeof window === "undefined") return;

    const desktopMedia = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const root = document.documentElement;

    let rafId = 0;
    let target = { x: 0, y: 0 };
    let lead = { x: 0, y: 0 };
    let trail = { x: 0, y: 0 };
    let gap = 11;
    let scale = 1;
    let mode: CursorMode = "idle";
    let active = false;

    const setOpacity = (visible: boolean) => {
      for (const el of [desktopLeadRef.current, desktopTrailRef.current]) {
        if (el) el.style.opacity = visible ? "1" : "0";
      }
    };

    const tick = () => {
      const targetGap = mode === "hover" ? 20 : 11;
      const targetScale = mode === "hover" ? 1.45 : mode === "text" ? 0 : 1;

      gap += (targetGap - gap) * 0.18;
      scale += (targetScale - scale) * 0.2;

      lead = {
        x: lead.x + (target.x - lead.x) * 0.62,
        y: lead.y + (target.y - lead.y) * 0.62,
      };
      trail = {
        x: trail.x + (lead.x + gap - trail.x) * 0.24,
        y: trail.y + (lead.y - trail.y) * 0.24,
      };

      if (desktopLeadRef.current) {
        desktopLeadRef.current.style.transform = `translate3d(${lead.x}px, ${lead.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      if (desktopTrailRef.current) {
        desktopTrailRef.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const stopDesktop = () => {
      active = false;
      cancelAnimationFrame(rafId);
      setOpacity(false);
      delete root.dataset.cursor;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!desktopMedia.matches || e.pointerType !== "mouse") {
        if (active) stopDesktop();
        return;
      }

      target = { x: e.clientX, y: e.clientY };
      const el = e.target instanceof Element ? e.target : null;
      mode = el?.closest(TEXT_INPUT_SELECTOR)
        ? "text"
        : el?.closest(INTERACTIVE_SELECTOR)
          ? "hover"
          : "idle";

      if (!active) {
        active = true;
        lead = { ...target };
        trail = { x: target.x + gap, y: target.y };
        root.dataset.cursor = "dots";
        setOpacity(true);
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    root.addEventListener("pointerleave", stopDesktop);
    desktopMedia.addEventListener("change", stopDesktop);

    return () => {
      stopDesktop();
      window.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", stopDesktop);
      desktopMedia.removeEventListener("change", stopDesktop);
    };
  }, []);

  // 2. Mobile Wind-Swirl Scroll Two-Dot Effect + Subtle Tap Ripple (< 1024px / touch)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotionMedia = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotionMedia.matches) return;

    const finePointerMedia = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const isMobileContext = () =>
      window.innerWidth < 1024 || !finePointerMedia.matches;

    let scrollRafId = 0;
    let lastScrollY = window.scrollY;
    let lastScrollAt = 0;
    let windSpeed = 0;
    let scrollDir = 1;
    let dirEase = 1;
    let phase = 0.4;
    let opacity = 0;
    let scale = 0.65;
    let swirlRunning = false;

    let lead = { x: window.innerWidth * 0.68, y: window.innerHeight * 0.54 };
    let trail = { x: lead.x + 14, y: lead.y + 6 };

    const applyMobileDots = (op: number, sc: number) => {
      const opStr = op.toFixed(3);
      if (mobileLeadRef.current) {
        mobileLeadRef.current.style.opacity = opStr;
        mobileLeadRef.current.style.transform = `translate3d(${lead.x.toFixed(
          2
        )}px, ${lead.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${sc.toFixed(
          3
        )})`;
      }
      if (mobileTrailRef.current) {
        mobileTrailRef.current.style.opacity = (op * 0.92).toFixed(3);
        mobileTrailRef.current.style.transform = `translate3d(${trail.x.toFixed(
          2
        )}px, ${trail.y.toFixed(
          2
        )}px, 0) translate(-50%, -50%) scale(${(sc * 0.92).toFixed(3)})`;
      }
    };

    const tickSwirl = () => {
      if (!isMobileContext()) {
        swirlRunning = false;
        opacity = 0;
        applyMobileDots(0, 0.5);
        return;
      }

      const now = performance.now();
      const idleMs = now - lastScrollAt;
      const isScrolling = idleMs < 190;

      // Decay wind gust speed naturally after scroll action stops
      windSpeed *= isScrolling ? 0.92 : 0.86;
      dirEase += (scrollDir - dirEase) * 0.16;

      // Advance orbital wind swirl phase cleanly in the direction of scroll
      phase += dirEase * (0.048 + windSpeed * 0.036);

      const targetOpacity = isScrolling ? 0.96 : 0;
      const targetScale = isScrolling
        ? Math.min(1.28, 0.98 + windSpeed * 0.14)
        : 0.48;

      opacity += (targetOpacity - opacity) * (isScrolling ? 0.26 : 0.1);
      scale += (targetScale - scale) * (isScrolling ? 0.22 : 0.11);

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Sweeping S-curve breeze across safe viewport center margins
      const anchorX = vw * 0.5 + Math.sin(phase * 0.72) * (vw * 0.3);
      const anchorY =
        vh * 0.52 +
        Math.cos(phase * 0.95) * (vh * 0.2) -
        dirEase * Math.sin(phase * 0.45) * (vh * 0.1);

      // Orbiting wind swirl radius & angle for the trailing dot
      const orbitRadius = 11 + Math.min(16, windSpeed * 7.5);
      const swirlTargetX = anchorX + Math.cos(phase * 1.45) * orbitRadius * 0.45;
      const swirlTargetY = anchorY + Math.sin(phase * 1.45) * orbitRadius * 0.35;

      lead = {
        x: lead.x + (swirlTargetX - lead.x) * 0.34,
        y: lead.y + (swirlTargetY - lead.y) * 0.34,
      };

      const trailOrbitAngle = phase * 1.6 - dirEase * 1.9;
      const trailTargetX = lead.x + Math.cos(trailOrbitAngle) * orbitRadius;
      const trailTargetY = lead.y + Math.sin(trailOrbitAngle) * orbitRadius;

      trail = {
        x: trail.x + (trailTargetX - trail.x) * 0.19,
        y: trail.y + (trailTargetY - trail.y) * 0.19,
      };

      applyMobileDots(opacity, scale);

      if (!isScrolling && opacity < 0.015 && windSpeed < 0.02) {
        swirlRunning = false;
        applyMobileDots(0, 0.5);
        return;
      }

      scrollRafId = requestAnimationFrame(tickSwirl);
    };

    const onScroll = () => {
      if (!isMobileContext()) return;

      const currentY = window.scrollY;
      const rawDy = currentY - lastScrollY;
      lastScrollY = currentY;

      if (Math.abs(rawDy) < 0.5) return;

      // Ignore huge instant jumps (e.g. route change scroll reset)
      if (Math.abs(rawDy) > 360) return;

      const clampedDy = Math.max(-85, Math.min(85, rawDy));
      scrollDir = clampedDy >= 0 ? 1 : -1;
      windSpeed = Math.min(2.4, windSpeed + Math.abs(clampedDy) * 0.032);
      phase += clampedDy * 0.008;
      lastScrollAt = performance.now();

      if (!swirlRunning) {
        swirlRunning = true;
        // Start slightly behind current breeze arc for graceful entry
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        lead = {
          x: vw * 0.5 + Math.sin(phase * 0.72) * (vw * 0.3),
          y: vh * 0.52 + Math.cos(phase * 0.95) * (vh * 0.2),
        };
        trail = { x: lead.x - scrollDir * 12, y: lead.y - scrollDir * 8 };
        scrollRafId = requestAnimationFrame(tickSwirl);
      }
    };

    const onTouchPointerDown = (e: PointerEvent) => {
      const layer = touchLayerRef.current;
      if (!layer) return;
      const isMobileOrTouch =
        window.innerWidth < 1024 || e.pointerType !== "mouse";
      if (!isMobileOrTouch) return;

      const isInteractive =
        e.target instanceof Element &&
        Boolean(e.target.closest(INTERACTIVE_SELECTOR));

      const burst = document.createElement("div");
      burst.className = `ok-touch-dots ${
        isInteractive ? "is-interactive" : ""
      }`;
      burst.style.left = `${e.clientX}px`;
      burst.style.top = `${e.clientY}px`;

      const dotLeft = document.createElement("span");
      dotLeft.className = "ok-touch-dot ok-touch-dot-l";
      const dotRight = document.createElement("span");
      dotRight.className = "ok-touch-dot ok-touch-dot-r";

      burst.appendChild(dotLeft);
      burst.appendChild(dotRight);
      layer.appendChild(burst);

      const removeTimer = window.setTimeout(() => {
        burst.remove();
      }, 560);

      burst.addEventListener(
        "animationend",
        () => {
          window.clearTimeout(removeTimer);
          burst.remove();
        },
        { once: true }
      );
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onTouchPointerDown, { passive: true });

    return () => {
      cancelAnimationFrame(scrollRafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onTouchPointerDown);
    };
  }, []);

  const dotClasses =
    "pointer-events-none fixed left-0 top-0 z-[100] size-2 rounded-full bg-fresh opacity-0 outline outline-[1.5px] outline-soft/70 transition-opacity duration-200 will-change-transform";

  return (
    <>
      <div aria-hidden="true">
        <span ref={desktopTrailRef} className={dotClasses} />
        <span ref={desktopLeadRef} className={dotClasses} />
      </div>
      <div aria-hidden="true" className="lg:hidden">
        <span
          ref={mobileTrailRef}
          className="pointer-events-none fixed left-0 top-0 z-[100] size-2 rounded-full bg-fresh opacity-0 outline outline-[1.5px] outline-soft/70 shadow-[0_0_12px_rgba(40,180,99,0.32)] will-change-transform"
        />
        <span
          ref={mobileLeadRef}
          className="pointer-events-none fixed left-0 top-0 z-[100] size-2 rounded-full bg-fresh opacity-0 outline outline-[1.5px] outline-soft/70 shadow-[0_0_14px_rgba(40,180,99,0.38)] will-change-transform"
        />
      </div>
      <div
        ref={touchLayerRef}
        className="ok-touch-layer lg:hidden"
        aria-hidden="true"
      />
    </>
  );
}
