"use client";

import React, { useEffect, useRef, useState } from "react";

interface OtherkindSmileyMotifProps {
  variant?: "solid" | "outline" | "ambient";
  className?: string;
  interactive?: boolean;
}

export default function OtherkindSmileyMotif({
  variant = "solid",
  className = "",
  interactive = true,
}: OtherkindSmileyMotifProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headShiftRef = useRef<SVGGElement>(null);
  const [blinkLeft, setBlinkLeft] = useState(false);
  const [blinkRight, setBlinkRight] = useState(false);
  const [isSmilingDeep, setIsSmilingDeep] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Natural cadence: crisp full blinks + occasional playful single-eye wink
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const timers: Array<ReturnType<typeof setTimeout>> = [];
    let cancelled = false;
    let cycle = 0;

    const scheduleNext = () => {
      if (cancelled) return;
      cycle += 1;

      // Every 3rd cycle: playful single-eye wink + warm smile lift
      if (cycle % 3 === 0) {
        setBlinkRight(true);
        setIsSmilingDeep(true);

        timers.push(
          setTimeout(() => {
            if (!cancelled) setBlinkRight(false);
          }, 280)
        );
        timers.push(
          setTimeout(() => {
            if (!cancelled) setIsSmilingDeep(false);
          }, 720)
        );
      } else {
        // Crisp two-eye blink
        setBlinkLeft(true);
        setBlinkRight(true);
        timers.push(
          setTimeout(() => {
            if (cancelled) return;
            setBlinkLeft(false);
            setBlinkRight(false);

            // Occasional quick follow-up double-blink
            if (cycle % 4 === 2) {
              timers.push(
                setTimeout(() => {
                  if (cancelled) return;
                  setBlinkLeft(true);
                  setBlinkRight(true);
                  timers.push(
                    setTimeout(() => {
                      if (!cancelled) {
                        setBlinkLeft(false);
                        setBlinkRight(false);
                      }
                    }, 150)
                  );
                }, 160)
              );
            }
          }, 175)
        );
      }

      const nextDelay = 2500 + ((cycle * 683) % 1400);
      timers.push(setTimeout(scheduleNext, nextDelay));
    };

    timers.push(setTimeout(scheduleNext, 1300));

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  // Gentle desktop pointer tracking so the inner gold head shifts cleanly inside the outer shape
  useEffect(() => {
    if (!interactive || typeof window === "undefined") return;
    const isFine = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFine || reducedMotion) return;

    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / Math.max(window.innerWidth * 0.45, 220);
      const dy = (e.clientY - cy) / Math.max(window.innerHeight * 0.45, 220);
      targetX = Math.max(-1, Math.min(1, dx)) * 7.5;
      targetY = Math.max(-1, Math.min(1, dy)) * 6.0;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.1;
      curY += (targetY - curY) * 0.1;
      if (headShiftRef.current) {
        headShiftRef.current.style.transform = `translate3d(${curX.toFixed(
          2
        )}px, ${curY.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [interactive]);

  const handleMouseEnter = () => {
    if (!interactive) return;
    setIsHovered(true);
    setIsSmilingDeep(true);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setIsHovered(false);
    setIsSmilingDeep(false);
  };

  const handleClick = () => {
    if (!interactive) return;
    setBlinkRight(true);
    setIsSmilingDeep(true);
    setTimeout(() => setBlinkRight(false), 260);
    setTimeout(() => setIsSmilingDeep(false), 700);
  };

  const isOutline = variant === "outline";
  const isAmbient = variant === "ambient";
  const isWinking = blinkRight && !blinkLeft;

  if (isOutline) {
    return (
      <div
        ref={containerRef}
        className={`ok-smiley-wrap is-outline ${isHovered ? "is-hovered" : ""} ${
          isWinking ? "is-winking" : ""
        } ${isSmilingDeep ? "is-smiling-deep" : ""} ${className}`.trim()}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        aria-hidden="true"
      >
        <svg viewBox="0 0 260 260" fill="none" className="block size-full">
          <g ref={headShiftRef}>
            <g
              className="ok-inner-head"
              style={{ transformOrigin: "130px 130px" }}
            >
              <path
                d="M130 22C186 22 234 68 238 126C242 184 196 238 134 238C72 238 22 188 22 128C22 68 74 22 130 22Z"
                stroke="#C5A04B"
                strokeWidth="1.4"
                strokeOpacity="0.78"
              />

              {/* Left Eye */}
              <circle
                cx="110"
                cy="112"
                r="10"
                fill="#28B463"
                style={{ transformOrigin: "110px 112px" }}
                className={`ok-eye-circle ${blinkLeft ? "is-closed" : ""}`}
              />
              <path
                d="M99 113 Q110 103 121 113"
                stroke="#28B463"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
                className={`ok-eye-wink ${blinkLeft ? "is-visible" : ""}`}
              />

              {/* Right Eye (blinks & winks) */}
              <circle
                cx="148"
                cy="112"
                r="10"
                fill="#28B463"
                style={{ transformOrigin: "148px 112px" }}
                className={`ok-eye-circle ${blinkRight ? "is-closed" : ""}`}
              />
              <path
                d="M137 113 Q148 103 159 113"
                stroke="#28B463"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
                className={`ok-eye-wink ${blinkRight ? "is-visible" : ""}`}
              />

              {/* Clean Smile Arc */}
              <path
                d="M96 154C116 172 146 172 164 152"
                stroke="#FDFDFC"
                strokeWidth="2.6"
                strokeLinecap="round"
                style={{ transformOrigin: "130px 156px" }}
                className="ok-smile-path"
              />
            </g>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`ok-smiley-wrap ${isAmbient ? "is-ambient" : "is-solid"} ${
        isHovered ? "is-hovered" : ""
      } ${isWinking ? "is-winking" : ""} ${
        isSmilingDeep ? "is-smiling-deep" : ""
      } ${className}`.trim()}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      aria-hidden="true"
    >
      <svg viewBox="0 0 320 320" fill="none" className="block size-full">
        {/* Outer Organic Dark-Green Vessel (Verbatim Lovable Silhouette) */}
        <path
          d="M168 24C236 24 294 74 298 148C302 222 248 286 174 292C100 298 34 246 28 172C22 98 100 24 168 24Z"
          fill={isAmbient ? "rgba(9, 26, 20, 0.06)" : "#091A14"}
        />

        {/* Inner Irregular Gold Head + Living Face Moving Inside the Dark-Green Space */}
        <g ref={headShiftRef}>
          <g
            className="ok-inner-head"
            style={{ transformOrigin: "181px 152px" }}
          >
            {/* Inner Irregular Gold Head Outline (Verbatim Lovable Path) */}
            <path
              d="M196 58C242 64 274 108 268 158C262 208 214 252 162 246C110 240 82 192 94 142C106 92 150 52 196 58Z"
              stroke={isAmbient ? "rgba(197, 160, 75, 0.55)" : "#C5A04B"}
              strokeWidth={isAmbient ? "2" : "1.5"}
              strokeOpacity={isAmbient ? "0.9" : "0.8"}
            />

            {/* Left Fresh Green Eye */}
            <circle
              cx="138"
              cy="128"
              r="14"
              fill={isAmbient ? "rgba(40, 180, 99, 0.78)" : "#28B463"}
              style={{ transformOrigin: "138px 128px" }}
              className={`ok-eye-circle ${blinkLeft ? "is-closed" : ""}`}
            />
            <path
              d="M123 129 Q138 117 153 129"
              stroke={isAmbient ? "rgba(40, 180, 99, 0.85)" : "#28B463"}
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
              className={`ok-eye-wink ${blinkLeft ? "is-visible" : ""}`}
            />

            {/* Right Fresh Green Eye (Blinks & Playful Winks) */}
            <circle
              cx="174"
              cy="128"
              r="14"
              fill={isAmbient ? "rgba(40, 180, 99, 0.78)" : "#28B463"}
              style={{ transformOrigin: "174px 128px" }}
              className={`ok-eye-circle ${blinkRight ? "is-closed" : ""}`}
            />
            <path
              d="M159 129 Q174 117 189 129"
              stroke={isAmbient ? "rgba(40, 180, 99, 0.85)" : "#28B463"}
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
              className={`ok-eye-wink ${blinkRight ? "is-visible" : ""}`}
            />

            {/* Sleek Clean Crescent Smile */}
            <path
              d="M116 184C136 206 182 206 204 182"
              stroke={isAmbient ? "rgba(9, 26, 20, 0.45)" : "#FDFDFC"}
              strokeWidth={isAmbient ? "4.2" : "3"}
              strokeLinecap="round"
              style={{ transformOrigin: "160px 186px" }}
              className="ok-smile-path"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
