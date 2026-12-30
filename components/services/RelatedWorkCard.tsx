import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { RelatedWorkProject } from "@/lib/services-data";

export function RelatedWorkCard({
  project,
  staggerMs = 0,
}: {
  project: RelatedWorkProject;
  staggerMs?: number;
}) {
  const { media } = project;
  const colSpanClass = project.wideOnSingle ? "md:col-span-8" : "md:col-span-6";
  const aspectClass = project.wideOnSingle
    ? "aspect-[4/3] md:aspect-[16/9]"
    : "aspect-[4/3]";

  return (
    <li
      className={colSpanClass}
      data-reveal="image"
      style={{ "--reveal-stagger": `${staggerMs}ms` } as React.CSSProperties}
    >
      <Link href={project.href} className="group block rounded-2xl">
        {media.kind === "single" && (
          <div
            className={`relative overflow-hidden rounded-2xl ${media.bgClass} ${aspectClass}`}
          >
            <img
              src={media.src}
              alt={media.alt}
              width={media.width}
              height={media.height}
              loading="lazy"
              className="size-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.025]"
            />
          </div>
        )}

        {media.kind === "desktop-mobile" && (
          <div
            className={`relative overflow-hidden rounded-2xl ${media.bgClass} ${aspectClass}`}
          >
            <img
              src={media.desktopSrc}
              alt={media.desktopAlt}
              width={media.desktopWidth}
              height={media.desktopHeight}
              loading="lazy"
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
        )}

        {media.kind === "twin-mobile" && (
          <div
            className={`relative flex items-start justify-center gap-[6%] overflow-hidden rounded-2xl ${media.bgClass} ${aspectClass} px-[9%] pt-[8%]`}
          >
            <img
              src={media.leftSrc}
              alt={media.leftAlt}
              width={media.width}
              height={media.height}
              loading="lazy"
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
        )}

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-4">
          <div>
            {project.ongoing && (
              <div className="mb-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-gold"
                  />
                  Ongoing
                </span>
              </div>
            )}
            <h3 className="display-md">{project.title}</h3>
            <p className="mt-1 text-[0.95rem] text-[#424845]">
              {project.category}
            </p>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 size-5 text-[#424845] transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine"
          />
        </div>
      </Link>
    </li>
  );
}
