"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { WORK_CASE_STUDIES } from "@/lib/work-data";
import { WorkMediaFrame } from "@/components/work/WorkMediaFrame";

type FilterValue = "all" | "client" | "internal";

const FILTERS: { value: FilterValue; label: string; href: string }[] = [
  { value: "all", label: "All Projects", href: "/work" },
  { value: "client", label: "Client Work", href: "/work?show=client" },
  {
    value: "internal",
    label: "Internal & Ongoing",
    href: "/work?show=internal",
  },
];

function getCardGridLayout(
  slug: string,
  defaultColSpan: string,
  defaultAspect: string,
  activeFilter: FilterValue
): { colSpan: string; aspect: string } {
  if (activeFilter === "client" && slug === "griggs-specialist-hospital") {
    return {
      colSpan: "md:col-span-8",
      aspect: "aspect-[4/3] md:aspect-[16/9]",
    };
  }
  if (activeFilter === "internal" && slug === "evently-ai") {
    return {
      colSpan: "md:col-span-6",
      aspect: "aspect-[4/3]",
    };
  }
  return {
    colSpan: defaultColSpan,
    aspect: defaultAspect,
  };
}

export default function WorkIndexClient() {
  const searchParams = useSearchParams();
  const show = searchParams.get("show");
  const activeFilter: FilterValue =
    show === "client" ? "client" : show === "internal" ? "internal" : "all";

  const visibleProjects = WORK_CASE_STUDIES.filter((project) => {
    if (activeFilter === "all") return true;
    return project.filterGroup === activeFilter;
  });

  return (
    <>
      <section className="page-x overflow-x-clip pb-12 pt-16 md:pt-24">
        <p className="eyebrow mb-4 font-sans">Selected Work</p>
        <h1 className="display-hero fade-rise">Ideas Made Tangible.</h1>
        <p className="lede ok-work-lede mt-4 max-w-[46rem] font-sans text-[#424845]">
          Client engagements, digital platforms and internal initiatives across
          brand, product, web and intelligent systems.
        </p>

        <nav
          aria-label="Filter projects"
          className="ok-work-filters mt-9 flex flex-wrap gap-2 font-sans"
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.value;
            return (
              <Link
                key={f.value}
                href={f.href}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                data-status={isActive ? "active" : undefined}
                className={`rounded-full border px-5 py-2 font-sans text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "border-pine bg-pine text-soft"
                    : "border-[#C2C8C3] text-pine hover:border-pine"
                }`}
              >
                {f.label}
              </Link>
            );
          })}
        </nav>
      </section>

      <section
        aria-label="Projects"
        className="page-x overflow-x-clip bg-mist py-16 md:py-24"
      >
        <ul className="grid items-start gap-x-8 gap-y-12 md:grid-cols-12 md:gap-y-10">
          {visibleProjects.map((project, idx) => {
            const { colSpan, aspect } = getCardGridLayout(
              project.slug,
              project.workCardColSpan,
              project.workCardAspect,
              activeFilter
            );
            return (
            <li
              key={`${activeFilter}-${project.slug}`}
              className={colSpan}
              data-reveal="image"
              style={{
                "--reveal-stagger": `${(idx % 3) * 90}ms`,
              } as React.CSSProperties}
            >
              <Link
                href={`/work/${project.slug}`}
                className="group block rounded-2xl"
              >
                <WorkMediaFrame
                  media={project.workCardMedia}
                  aspectClass={aspect}
                />

                <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-4">
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span
                        className={
                          project.isInternalBadge
                            ? "eyebrow rounded-full bg-pine px-2.5 py-1 text-fresh"
                            : "eyebrow"
                        }
                      >
                        {project.eyebrowLabel}
                      </span>
                      {project.ongoing && (
                        <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm">
                          <span
                            aria-hidden="true"
                            className="size-2 rounded-full bg-gold"
                          />
                          Ongoing
                        </span>
                      )}
                    </div>
                    <h2 className="display-md">{project.title}</h2>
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
          })}
        </ul>
      </section>
    </>
  );
}
