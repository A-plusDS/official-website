import React from "react";

interface BrandLogoProps {
  mode?: "light" | "dark";
  variant?: "lockup" | "mark";
  className?: string;
}

export default function BrandLogo({
  mode = "light",
  variant = "lockup",
  className = "",
}: BrandLogoProps) {
  const isLight = mode === "light";
  const strokeColor = isLight ? "#FAF9F5" : "#091A14";

  const markSvg = (extraClass: string) => (
    <svg
      viewBox="0 0 100 84"
      className={extraClass}
      style={{ display: "block", flexShrink: 0 }}
      aria-hidden="true"
    >
      <path
        d="M 10 76 L 42 8 L 74 76"
        fill="none"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="24"
        y1="48"
        x2="92"
        y2="48"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <line
        x1="78"
        y1="34"
        x2="78"
        y2="62"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );

  if (variant === "mark") {
    return markSvg(className || "h-8 w-auto");
  }

  return (
    <span
      className={`brand-lockup ${isLight ? "is-light" : "is-dark"} ${className}`.trim()}
      aria-hidden="true"
    >
      {markSvg("brand-lockup-mark")}
      <span className="brand-lockup-text">
        <span className="brand-lockup-title">A+ DIGITAL SOLUTIONS</span>
        <span className="brand-lockup-sub">STRATEGY · DESIGN · TECHNOLOGY</span>
      </span>
    </span>
  );
}
