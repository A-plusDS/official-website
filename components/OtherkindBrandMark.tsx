import React from "react";

interface OtherkindBrandMarkProps {
  children: React.ReactNode;
  alwaysDraw?: boolean;
  className?: string;
}

/**
 * Wraps mentions of Otherkind / Otherkind Technologies in copy with a smooth,
 * tapered obsidian green calligraphy brush stroke beneath the baseline.
 */
export function OtherkindBrandMark({
  children,
  alwaysDraw = false,
  className = "",
}: OtherkindBrandMarkProps) {
  return (
    <span
      className={`ok-brand-brush ${alwaysDraw ? "is-immediate" : ""} ${className}`}
      data-reveal={alwaysDraw ? undefined : "brush"}
    >
      <span className="relative z-[1] font-medium text-pine [.on-pine_&]:text-soft">
        {children}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 26"
        fill="none"
        preserveAspectRatio="none"
        className="ok-brand-brush-svg"
      >
        <path
          d="M4 16.2C38 9.4 98 6.8 164 9.2C189 10.1 206 11.4 216 12.8C217.5 13.0 217.6 15.1 215.2 15.6C174 19.6 92 22.8 10 21.8C4.4 21.7 0.5 18.6 4 16.2Z"
          fill="currentColor"
          fillOpacity="0.92"
        />
        <path
          d="M24 22.2C84 19.8 152 17.6 206 19.4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.38"
        />
      </svg>
    </span>
  );
}

/**
 * Automatically wraps "Otherkind Technologies" and "Otherkind" inside plain prose strings.
 */
export function HighlightOtherkind({
  text,
  alwaysDraw = false,
}: {
  text: string;
  alwaysDraw?: boolean;
}) {
  const parts = text.split(/(Otherkind Technologies|Otherkind)/g);
  if (parts.length === 1) {
    return <>{text}</>;
  }

  return (
    <>
      {parts.map((part, idx) =>
        part === "Otherkind Technologies" || part === "Otherkind" ? (
          <OtherkindBrandMark key={idx} alwaysDraw={alwaysDraw}>
            {part}
          </OtherkindBrandMark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}
