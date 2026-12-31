import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WorkMediaFrame } from "@/components/work/WorkMediaFrame";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import {
  WORK_CASE_STUDIES,
  getWorkCaseStudy,
  type WorkMediaConfig,
} from "@/lib/work-data";
import { buildPageMetadata } from "@/lib/seo";

function getCaseStudyOgImage(
  media: WorkMediaConfig,
  fallbackTitle: string
) {
  if (media.kind === "desktop-mobile") {
    return {
      url: media.desktopSrc,
      width: media.desktopWidth,
      height: media.desktopHeight,
      alt: media.desktopAlt || fallbackTitle,
      type: "image/webp",
    };
  }
  if (media.kind === "twin-mobile") {
    return {
      url: media.leftSrc,
      width: media.width,
      height: media.height,
      alt: media.leftAlt || fallbackTitle,
      type: "image/webp",
    };
  }
  return {
    url: media.src,
    width: media.width,
    height: media.height,
    alt: media.alt || fallbackTitle,
    type: "image/webp",
  };
}

export function generateStaticParams() {
  return WORK_CASE_STUDIES.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getWorkCaseStudy(params.slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return buildPageMetadata({
    title: project.metaTitle,
    description: project.metaDescription,
    path: `/work/${project.slug}`,
    image: getCaseStudyOgImage(project.heroFigureMedia, project.title),
  });
}

export default function WorkCaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getWorkCaseStudy(params.slug);
  if (!project) {
    notFound();
  }

  const moreProjects = project.moreWorkSlugs
    .map((slug) => getWorkCaseStudy(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="flex min-h-screen flex-col bg-soft text-pine">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ]}
      />
      <Header />

      <main
        id="main"
        tabIndex={-1}
        className="relative isolate flex-1 overflow-x-clip outline-none"
      >
        {/* 01: Case Study Hero */}
        <section className="page-x overflow-x-clip pb-14 pt-14 md:pb-20 md:pt-24">
          <Link
            href="/work"
            className="mb-8 inline-flex items-center gap-2 py-1 text-[#424845] transition-colors hover:text-pine"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            <span>All work</span>
          </Link>

          <p className="eyebrow mb-5">{project.eyebrowLabel}</p>
          <h1 className="display-hero fade-rise">{project.title}</h1>

          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div
              className="fade-rise md:col-span-6"
              style={{ animationDelay: "120ms" }}
            >
              <p className="lede">{project.heroSummary}</p>

              {project.externalUrl && project.externalLabel && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-8 inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#7F8681] bg-transparent px-6 text-sm font-medium tracking-[0.01em] text-pine transition-colors duration-300 hover:border-pine hover:bg-mist"
                >
                  <span>{project.externalLabel}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              )}
            </div>

            <dl
              className="fade-rise md:col-span-5 md:col-start-8"
              style={{ animationDelay: "180ms" }}
            >
              {project.metadataRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-t border-[#C2C8C3] py-3.5"
                >
                  <dt className="text-[#424845]">{row.label}</dt>
                  <dd>
                    {row.ongoingDot ? (
                      <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm">
                        <span
                          aria-hidden="true"
                          className="size-2 rounded-full bg-gold"
                        />
                        {row.value}
                      </span>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 02: Full-Width Hero Showcase Figure */}
        <figure className="page-x overflow-x-clip">
          <div className="group block rounded-2xl">
            <WorkMediaFrame
              media={project.heroFigureMedia}
              aspectClass="aspect-[4/3] md:aspect-[16/9]"
              priority
            />
          </div>
          {project.heroFigureCaption && (
            <figcaption className="mt-4 text-[#424845]">
              {project.heroFigureCaption}
            </figcaption>
          )}
        </figure>

        {/* 03: Context & Opportunity */}
        <section className="page-x section-y grid gap-14 overflow-x-clip md:grid-cols-12 md:gap-8">
          <div
            className="space-y-5 md:col-span-5"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            <h2 className="display-md">The context</h2>
            {project.contextParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div
            className="space-y-5 md:col-span-6 md:col-start-7"
            data-reveal="right"
            style={{ "--reveal-stagger": "100ms" } as React.CSSProperties}
          >
            <h2 className="display-md">The opportunity</h2>
            <p className="lede">{project.opportunityLead}</p>
          </div>
        </section>

        {/* 04: Dark Pine Solution & Deliverables Band */}
        <section className="on-pine overflow-x-clip">
          <div className="page-x section-y grid gap-14 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5">
              <h2
                className="display-lg"
                data-reveal="left"
                style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
              >
                {project.bandHeading}
              </h2>

              <div
                className="mt-10"
                data-reveal="up"
                style={{ "--reveal-stagger": "110ms" } as React.CSSProperties}
              >
                <h3 className="text-[#B7CBC1]">{project.deliveredHeading}</h3>
                <ul className="mt-3 space-y-1.5 text-soft">
                  {project.deliveredItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-9 md:col-span-6 md:col-start-7">
              {project.highlights.map((highlight, idx) => (
                <div
                  key={highlight.title}
                  data-reveal="right"
                  style={{ "--reveal-stagger": `${idx * 90}ms` } as React.CSSProperties}
                  className="border-t border-[#394A43] pt-6"
                >
                  <h3 className="display-md">{highlight.title}</h3>
                  <p className="mt-2.5 max-w-lg text-[#B7CBC1]">
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05: Project Gallery */}
        <section aria-label="Project images" className="page-x section-y overflow-x-clip">
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-12">
            {project.gallery.map((item, idx) => {
              const colClass =
                item.colSpan === 12
                  ? "md:col-span-12"
                  : item.colSpan === 7
                    ? "md:col-span-7"
                    : item.colSpan === 5
                      ? "md:col-span-5"
                      : "md:col-span-6";

              const frameAspect =
                item.aspectOverride ??
                (item.media.kind === "framed-contain"
                  ? item.media.aspectClass
                  : "");

              return (
                <figure
                  key={idx}
                  data-reveal="image"
                  style={{ "--reveal-stagger": `${(idx % 2) * 100}ms` } as React.CSSProperties}
                  className={`flex flex-col ${colClass}`}
                >
                  <div className="group grow">
                    <WorkMediaFrame
                      media={item.media}
                      aspectClass={frameAspect || undefined}
                    />
                  </div>
                  <figcaption className="mt-4 text-[#424845]">
                    {item.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* 06: Services Involved */}
        <section className="page-x overflow-x-clip border-t border-[#C2C8C3] py-14 md:py-20">
          <h2
            className="display-md mb-6"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            Services involved
          </h2>
          <ul
            className="flex flex-wrap gap-x-10 gap-y-4"
            data-reveal="up"
            style={{ "--reveal-stagger": "80ms" } as React.CSSProperties}
          >
            {project.servicesInvolved.map((service) => (
              <li key={service.href}>
                <Link href={service.href} className="link-line inline-block">
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* 07: More Work */}
        <section className="page-x section-y overflow-x-clip bg-mist">
          <h2
            className="display-lg mb-12"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            More work
          </h2>
          <ul className="grid items-start gap-x-8 gap-y-12 md:grid-cols-12 md:gap-y-10">
            {moreProjects.map((more, idx) => (
              <li
                key={more.slug}
                className="md:col-span-6"
                data-reveal="image"
                style={{ "--reveal-stagger": `${idx * 110}ms` } as React.CSSProperties}
              >
                <Link
                  href={`/work/${more.slug}`}
                  className="group block rounded-2xl"
                >
                  <WorkMediaFrame
                    media={more.moreWorkMedia ?? more.workCardMedia}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-4">
                    <div>
                      {more.ongoing && (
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
                      <h3 className="display-md">{more.title}</h3>
                      <p className="mt-1 text-[0.95rem] text-[#424845]">
                        {more.category}
                      </p>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 size-5 text-[#424845] transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* 08: Closing CTA */}
        <section className="on-pine page-x flex flex-col items-start gap-8 overflow-x-clip py-20 md:flex-row md:items-center md:justify-between md:py-24">
          <h2
            className="display-xl max-w-[12em]"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            Have something in mind? Let&apos;s explore what&apos;s possible.
          </h2>
          <div
            data-reveal="right"
            style={{ "--reveal-stagger": "90ms" } as React.CSSProperties}
          >
            <Link
              href="/contact"
              className="group inline-flex h-13 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-fresh px-7 text-sm font-medium tracking-[0.01em] text-pine transition-colors duration-300 hover:bg-soft"
            >
              <span>Start a conversation</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
