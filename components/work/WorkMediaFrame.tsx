import React from "react";
import type { WorkMediaConfig } from "@/lib/work-data";

export function WorkMediaFrame({
  media,
  aspectClass,
  priority = false,
}: {
  media: WorkMediaConfig;
  aspectClass?: string;
  priority?: boolean;
}) {
  if (media.kind === "single") {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl ${media.bgClass}${
          aspectClass ? ` ${aspectClass}` : ""
        }`}
      >
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={priority ? "eager" : "lazy"}
          className="size-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  if (media.kind === "framed-contain") {
    const framedAspect = aspectClass || media.aspectClass;
    return (
      <div
        className={`relative overflow-hidden rounded-2xl ${media.bgClass} ${framedAspect}`}
        style={framedAspect === "aspect-[4/5]" ? { aspectRatio: "4 / 5" } : undefined}
      >
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading="lazy"
          className="absolute inset-[8%] size-[84%] object-contain drop-shadow-2xl transition-transform duration-1000 ease-soft group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  const frameAspect = aspectClass || "aspect-[4/3]";

  if (media.kind === "single-phone") {
    return (
      <div
        className={`relative flex items-start justify-center gap-[6%] overflow-hidden rounded-2xl ${media.bgClass} ${frameAspect} px-[9%] pt-[8%]`}
      >
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading="lazy"
          className="h-auto w-[42%] rounded-[1.1rem] border-[3px] border-pine shadow-2xl shadow-pine/30 transition-transform duration-1000 ease-soft group-hover:-translate-y-3 md:w-[66%] md:rounded-[1.6rem] md:border-[5px]"
        />
      </div>
    );
  }

  if (media.kind === "desktop-mobile") {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl ${media.bgClass} ${frameAspect}`}
      >
        <img
          src={media.desktopSrc}
          alt={media.desktopAlt}
          width={media.desktopWidth}
          height={media.desktopHeight}
          loading={priority ? "eager" : "lazy"}
          className="absolute left-[7%] top-[10%] h-auto w-[84%] rounded-lg shadow-2xl shadow-pine/25 transition-transform duration-1000 ease-soft group-hover:-translate-y-2 md:rounded-xl"
        />
        <img
          src={media.mobileSrc}
          alt={media.mobileAlt}
          width={media.mobileWidth}
          height={media.mobileHeight}
          loading="lazy"
          className="absolute right-[5%] top-[34%] h-auto w-[23%] rounded-[1.1rem] border-[3px] border-pine shadow-2xl shadow-pine/30 transition-transform duration-1000 ease-soft group-hover:-translate-y-5 md:rounded-[1.6rem] md:border-[5px]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-start justify-center gap-[6%] overflow-hidden rounded-2xl ${media.bgClass} ${frameAspect} px-[9%] pt-[8%]`}
    >
      <img
        src={media.leftSrc}
        alt={media.leftAlt}
        width={media.width}
        height={media.height}
        loading={priority ? "eager" : "lazy"}
        className="h-auto w-[38%] rounded-[1.1rem] border-[3px] border-pine shadow-2xl shadow-pine/30 transition-transform duration-1000 ease-soft group-hover:-translate-y-3 md:rounded-[1.6rem] md:border-[5px]"
      />
      <img
        src={media.rightSrc}
        alt={media.rightAlt}
        width={media.width}
        height={media.height}
        loading="lazy"
        className="mt-[12%] h-auto w-[38%] rounded-[1.1rem] border-[3px] border-pine shadow-2xl shadow-pine/30 transition-transform duration-1000 ease-soft group-hover:translate-y-3 md:rounded-[1.6rem] md:border-[5px]"
      />
    </div>
  );
}
