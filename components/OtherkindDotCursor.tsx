"use client";

import { useEffect, useRef } from "react";

export default function OtherkindDotCursor() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isFinePointer =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isFinePointer || reducedMotion || window.innerWidth < 1024) {
      document.documentElement.removeAttribute("data-cursor");
      return;
    }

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
        target.closest("a, button, label, summary, [role='button'], [role='option'], input, select, textarea")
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
        wrapRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      document.documentElement.removeAttribute("data-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={wrapRef} className="ok-dot-cursor" aria-hidden="true">
      <span className="ok-dot" />
      <span className="ok-dot" />
    </div>
  );
}
