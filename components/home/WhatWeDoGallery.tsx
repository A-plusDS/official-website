"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ServiceDiscipline {
  number: string;
  id: string;
  title: string;
  slug: string;
  image: string;
  summary: string;
  tags: [string, string, string];
}

const DISCIPLINES: ServiceDiscipline[] = [
  {
    number: "01",
    id: "discipline-brand-strategy-creative",
    title: "Brand Strategy & Creative",
    slug: "/services/brand-strategy-creative",
    image: "/assets/otherkind/services/service-brand.webp",
    summary:
      "Positioning, naming, visual identity, brand guidelines, creative campaigns and product presentation built for lasting recognition.",
    tags: ["Brand strategy", "Visual identity", "Creative campaigns"],
  },
  {
    number: "02",
    id: "discipline-ui-ux-product-design",
    title: "UI/UX & Product Design",
    slug: "/services/ui-ux-product-design",
    image: "/assets/otherkind/services/service-product-design.webp",
    summary:
      "User research, product strategy, user journeys, wireframes, interface design and scalable design systems.",
    tags: ["Product strategy", "Interface design", "Design systems"],
  },
  {
    number: "03",
    id: "discipline-websites-digital-experiences",
    title: "Websites & Digital Experiences",
    slug: "/services/websites-digital-experiences",
    image: "/assets/otherkind/services/service-websites.webp",
    summary:
      "Custom business websites, personal brand platforms, portfolios, e-commerce and digital storefronts engineered for speed and clarity.",
    tags: ["Custom websites", "E-commerce", "Portfolios"],
  },
  {
    number: "04",
    id: "discipline-software-product-development",
    title: "Software & Product Development",
    slug: "/services/software-product-development",
    image: "/assets/otherkind/services/service-software.webp",
    summary:
      "Web applications, mobile applications, SaaS products and custom business platforms built for reliability and scale.",
    tags: ["Web & mobile apps", "SaaS products", "Custom software"],
  },
  {
    number: "05",
    id: "discipline-ai-automation-intelligent-systems",
    title: "AI Automation & Intelligent Systems",
    slug: "/services/ai-automation-intelligent-systems",
    image: "/assets/otherkind/services/service-ai.webp",
    summary:
      "AI-powered business workflows, assistants and agents, system integrations and intelligent operational tools that reduce repetitive work.",
    tags: ["AI workflows", "AI agents", "System integrations"],
  },
  {
    number: "06",
    id: "discipline-digital-consulting-quality-assurance",
    title: "Digital Consulting & Quality Assurance",
    slug: "/services/digital-consulting-quality-assurance",
    image: "/assets/otherkind/services/service-consulting.webp",
    summary:
      "Technology consulting, product advisory, technical planning, software testing and quality assurance for confident delivery.",
    tags: ["Technology advisory", "Software testing", "Quality assurance"],
  },
];

export default function WhatWeDoGallery() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isDesktopHover, setIsDesktopHover] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 80rem) and (hover: hover)");
    const sync = () => setIsDesktopHover(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <ul
      className="flex flex-col gap-2 xl:h-[32.5rem] xl:flex-row"
      aria-label="Service disciplines gallery"
    >
      {DISCIPLINES.map((item, idx) => {
        const isActive = activeIndex === idx;
        return (
          <li
            key={item.number}
            data-reveal="panel"
            style={{ "--reveal-stagger": `${idx * 70}ms` } as React.CSSProperties}
            onMouseMove={() => {
              if (isDesktopHover && activeIndex !== idx) {
                setActiveIndex(idx);
              }
            }}
            className={`on-pine group relative flex min-w-0 flex-col justify-end overflow-hidden rounded-2xl p-5 md:p-6 xl:basis-0 ${
              isActive ? "xl:grow-[2.8]" : "xl:grow"
            }`}
          >
            {/* Background Image */}
            <img
              src={item.image}
              alt=""
              width={896}
              height={1200}
              loading="lazy"
              className="absolute inset-0 size-full object-cover opacity-55 transition-transform duration-700 ease-soft group-hover:scale-105"
            />

            {/* Pine Gradient Scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-pine via-pine/85 to-pine/40"
            />

            {/* Top Row: Number Pill + Arrow */}
            <div className="relative flex items-center justify-between">
              <span className="rounded-full bg-pine px-2 py-1 text-xs font-medium tabular-nums tracking-wide text-fresh">
                {item.number}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className={`size-4 text-[#B7CBC1] transition-transform duration-300 ease-soft ${
                  isActive ? "rotate-45 xl:rotate-0" : ""
                }`}
              />
            </div>

            {/* Persistent Title */}
            <h3 className="relative mt-4 font-display text-[1.4rem] font-semibold leading-tight text-soft xl:text-[1.3rem] xl:leading-7">
              {item.title}
            </h3>

            {/* Smooth Expandable Details */}
            <div
              id={item.id}
              aria-hidden={!isActive}
              className={`relative z-20 grid transition-[grid-template-rows,opacity] duration-[450ms] ease-soft ${
                isActive
                  ? "grid-rows-[1fr] opacity-100"
                  : "pointer-events-none grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pt-4 xl:w-[18.5rem]">
                  <p className="max-w-xl text-[0.95rem] leading-6 text-tint">
                    {item.summary}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-[#23342d] px-2.5 py-1 text-xs font-medium text-tint"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={item.slug}
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`Explore ${item.title}`}
                    className="group/arrow mt-3 inline-flex items-center gap-2 py-2 text-sm font-medium tracking-[0.01em] text-soft underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-fresh"
                  >
                    <span>Explore this service</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-200 group-hover/arrow:-translate-y-0.5 group-hover/arrow:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Interactive Card Selection Trigger */}
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-expanded={isActive}
              aria-controls={item.id}
              aria-label={item.title}
              className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:-outline-offset-4"
            />
          </li>
        );
      })}
    </ul>
  );
}
