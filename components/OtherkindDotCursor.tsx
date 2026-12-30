"use client";

import { useEffect, useRef } from "react";

export default function OtherkindDotCursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const touchLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      document.documentElement.removeAttribute("data-cursor");
      return;
    }

    const isFinePointer =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // 1. Desktop Cursor Mode (Unchanged on lg+ fine pointers)
    const enableDesktopCursor = isFinePointer && window.innerWidth >= 1024;
    let cleanupDesktop: (() => void) | undefined;

    if (enableDesktopCursor) {
      document.documentElement.setAttribute("data-cursor", "dots");

      let targetX = -100;
      let targetY = -100;
      let curX = -100;
      let curY = -100;
      let visible = false;
      let interactive = false;
      let rafId: number | null = null;

      const syncInteractive = (target: EventTarget | null) => {
        if (!(target instanceof Element)) return;
        interactive = Boolean(
          target.closest(
            "a, button, label, summary, [role='button'], [role='option'], input, select, textarea"
          )
        );
        if (wrapRef.current) {
          wrapRef.current.classList.toggle("is-pointer", interactive);
        }
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        targetX = e.clientX;
        targetY = e.clientY;
        if (!visible) {
          visible = true;
          curX = targetX;
          curY = targetY;
          if (wrapRef.current) wrapRef.current.style.opacity = "1";
        }
        syncInteractive(e.target);
      };

      const onLeave = () => {
        visible = false;
        if (wrapRef.current) wrapRef.current.style.opacity = "0";
      };

      const onDown = () => {
        if (wrapRef.current) wrapRef.current.classList.add("is-pressed");
      };

      const onUp = () => {
        if (wrapRef.current) wrapRef.current.classList.remove("is-pressed");
      };

      const render = () => {
        curX += (targetX - curX) * 0.24;
        curY += (targetY - curY) * 0.24;
        if (wrapRef.current) {
          wrapRef.current.style.transform = `translate3d(${curX.toFixed(
            1
          )}px, ${curY.toFixed(1)}px, 0)`;
        }
        rafId = requestAnimationFrame(render);
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);
      window.addEventListener("mousedown", onDown, { passive: true });
      window.addEventListener("mouseup", onUp, { passive: true });
      rafId = requestAnimationFrame(render);

      cleanupDesktop = () => {
        document.documentElement.removeAttribute("data-cursor");
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("mouseleave", onLeave);
        window.removeEventListener("mousedown", onDown);
        window.removeEventListener("mouseup", onUp);
        if (rafId) cancelAnimationFrame(rafId);
      };
    } else {
      document.documentElement.removeAttribute("data-cursor");
    }

    // 2. Mobile Tap-Spawn Two-Dot Ripple (Active strictly on mobile/touch < 1024px)
    const onTouchPointerDown = (e: PointerEvent) => {
      const layer = touchLayerRef.current;
      if (!layer) return;
      const isMobileOrTouch =
        window.innerWidth < 1024 || e.pointerType !== "mouse";
      if (!isMobileOrTouch) return;

      const isInteractive =
        e.target instanceof Element &&
        Boolean(
          e.target.closest(
            "a, button, label, summary, [role='button'], [role='option'], input, select, textarea"
          )
        );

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

    window.addEventListener("pointerdown", onTouchPointerDown, { passive: true });

    return () => {
      if (cleanupDesktop) cleanupDesktop();
      window.removeEventListener("pointerdown", onTouchPointerDown);
    };
  }, []);

  return (
    <>
      <div ref={wrapRef} className="ok-dot-cursor" aria-hidden="true">
        <span className="ok-dot" />
        <span className="ok-dot" />
      </div>
      <div ref={touchLayerRef} className="ok-touch-layer lg:hidden" aria-hidden="true" />
    </>
  );
}
