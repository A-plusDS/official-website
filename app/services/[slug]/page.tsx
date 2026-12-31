import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { RelatedWorkCard } from "@/components/services/RelatedWorkCard";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { getServiceBySlug, SERVICES_DATA } from "@/lib/services-data";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return buildPageMetadata({
    title: service.title,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    image: {
      url: service.image,
      width: 896,
      height: 1200,
      alt: service.imageAlt || service.title,
      type: "image/webp",
    },
  });
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-soft text-pine">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      />
      <Header />

      <main
        id="main"
        tabIndex={-1}
        className="relative isolate flex-1 overflow-x-clip outline-none"
      >
        {/* 01: Hero */}
        <section className="page-x grid items-center gap-12 overflow-x-clip py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link
              href="/services"
              className="mb-8 inline-flex items-center gap-2 py-1 text-sm text-[#424845] transition-colors hover:text-pine"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              <span>All services</span>
            </Link>

            <p className="eyebrow mb-5">{service.eyebrow}</p>
            <h1 className="display-hero fade-rise">{service.title}</h1>
            <p
              className="lede fade-rise mt-7 max-w-xl text-[#424845]"
              style={{ animationDelay: "140ms" }}
            >
              {service.heroSummary}
            </p>
          </div>

          <img
            src={service.image}
            alt={service.imageAlt}
            width={896}
            height={1200}
            className="fade-rise aspect-[4/3] w-full rounded-2xl object-cover lg:col-span-5 lg:aspect-[4/5]"
            style={{ animationDelay: "120ms" }}
          />
        </section>

        {/* 02: Dark Perspective Band — Problem & Why It Matters */}
        <section className="on-pine page-x section-y overflow-x-clip">
          <h2
            className="display-xl max-w-[14em]"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            {service.bandHeadline}
          </h2>

          <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-8">
            <div
              className="space-y-5 md:col-span-6"
              data-reveal="left"
              style={{ "--reveal-stagger": "90ms" } as React.CSSProperties}
            >
              <h3 className="display-md">The problem</h3>
              <p className="lede max-w-xl">{service.problemLead}</p>
              <p className="max-w-xl text-tint/90">{service.problemBody}</p>
            </div>

            <div
              className="space-y-5 md:col-span-5 md:col-start-8"
              data-reveal="right"
              style={{ "--reveal-stagger": "150ms" } as React.CSSProperties}
            >
              <h3 className="display-md">Why it matters</h3>
              <p className="text-tint/90">{service.whyMatters}</p>
            </div>
          </div>
        </section>

        {/* 03: Capabilities + Outcomes */}
        <section className="overflow-x-clip bg-mist">
          <div className="page-x section-y grid gap-14 md:grid-cols-12 md:gap-8">
            <div
              className="md:col-span-5"
              data-reveal="left"
              style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
            >
              <h2 className="display-lg">What we can help with</h2>
              <ul className="mt-8 border-t border-[#C2C8C3]">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="border-b border-[#C2C8C3] py-3.5">
                    {cap}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <h2
                className="display-lg"
                data-reveal="right"
                style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
              >
                What you can expect
              </h2>
              <div className="mt-8 space-y-9">
                {service.outcomes.map((outcome, idx) => (
                  <div
                    key={outcome.title}
                    data-reveal="right"
                    style={{ "--reveal-stagger": `${idx * 100}ms` } as React.CSSProperties}
                  >
                    <h3 className="display-md">{outcome.title}</h3>
                    <p className="mt-2 max-w-lg text-[#424845]">
                      {outcome.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04: How We Approach It (01 Think, 02 Create, 03 Deliver) */}
        <section className="page-x section-y overflow-x-clip">
          <h2
            className="display-lg mb-14"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            How we approach it
          </h2>
          <ol className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {service.approach.map((step, idx) => (
              <li
                key={step.number}
                data-reveal="up"
                style={{ "--reveal-stagger": `${idx * 100}ms` } as React.CSSProperties}
                className="rounded-2xl border border-[#C2C8C3] bg-mist p-6 md:last:col-span-2 lg:last:col-span-1"
              >
                <span className="text-xs font-medium tracking-wide tabular-nums text-index">
                  {step.number}
                </span>
                <h3 className="mt-1.5 font-sans text-xl font-medium leading-7 text-pine">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[0.95rem] leading-6 text-[#424845]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div
            data-reveal="up"
            style={{ "--reveal-stagger": "120ms" } as React.CSSProperties}
            className="mt-14 inline-block"
          >
            <Link
              href="/contact?about=project"
              className="inline-flex h-13 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-pine px-7 text-sm font-medium tracking-[0.01em] text-soft transition-colors duration-300 hover:bg-fresh hover:text-pine"
            >
              Talk to us about this
            </Link>
          </div>
        </section>

        {/* 05: Related Work (Omitted cleanly if empty) */}
        {service.relatedWork.length > 0 && (
          <section className="page-x section-y overflow-x-clip border-t border-[#C2C8C3]">
            <h2
              className="display-lg mb-14"
              data-reveal="left"
              style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
            >
              {service.relatedHeading}
            </h2>
            <ul className="grid items-start gap-x-8 gap-y-12 md:grid-cols-12 md:gap-y-10">
              {service.relatedWork.map((project, idx) => (
                <RelatedWorkCard
                  key={project.slug}
                  project={project}
                  staggerMs={(idx % 2) * 110}
                />
              ))}
            </ul>
          </section>
        )}

        {/* 06: Next Service Band */}
        <section className="page-x overflow-x-clip border-t border-[#C2C8C3]">
          <Link
            href={`/services/${service.nextServiceSlug}`}
            className="group flex flex-col gap-2 py-12 md:flex-row md:items-baseline md:justify-between md:py-16"
          >
            <span className="text-[#424845]">Next service</span>
            <span className="display-lg transition-transform duration-500 ease-soft md:group-hover:-translate-x-3">
              {service.nextServiceTitle}
            </span>
          </Link>
        </section>

        {/* 07: Final CTA Banner */}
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
