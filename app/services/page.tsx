import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { SERVICES_DATA } from "@/lib/services-data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Brand strategy, UI/UX and product design, websites, software development, AI automation, and digital consulting and quality assurance.",
  path: "/services",
});

export default function ServicesPage() {
  const featuredServices = SERVICES_DATA.slice(0, 3);
  const moreServices = SERVICES_DATA.slice(3);

  return (
    <div className="flex min-h-screen flex-col bg-soft text-pine">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <Header />

      <main
        id="main"
        tabIndex={-1}
        className="relative isolate flex-1 overflow-x-clip outline-none"
      >
        {/* Hero */}
        <section className="page-x section-y grid items-end gap-8 overflow-x-clip lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-6">Our Capabilities</p>
            <h1 className="display-hero fade-rise max-w-[11.5em]">
              Six disciplines designed to work together.
            </h1>
          </div>
          <p
            className="lede fade-rise max-w-xl text-[#424845] lg:col-span-4"
            style={{ animationDelay: "140ms" }}
          >
            Every engagement begins with understanding the business problem, then
            bringing together the right strategy, design and engineering.
          </p>
        </section>

        {/* Featured Services (01 - 03 Alternating Light / Pine / Light) */}
        <div className="border-t border-[#C2C8C3]">
          {featuredServices.map((service, idx) => {
            const isPine = service.indexTheme === "pine";
            const reverseOrder = idx === 1;
            return (
              <section
                key={service.slug}
                id={service.slug}
                className={`page-x grid scroll-mt-20 items-center gap-10 overflow-x-clip py-16 md:py-24 lg:grid-cols-12 lg:gap-12 ${
                  isPine ? "on-pine" : ""
                }`}
              >
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={896}
                  height={1200}
                  loading={idx === 0 ? "eager" : "lazy"}
                  data-reveal="image"
                  style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
                  className={`aspect-[4/3] w-full rounded-2xl object-cover lg:col-span-5 ${
                    reverseOrder ? "lg:order-last" : ""
                  }`}
                />

                <div
                  className="lg:col-span-7"
                  data-reveal={reverseOrder ? "left" : "right"}
                  style={{ "--reveal-stagger": "100ms" } as React.CSSProperties}
                >
                  <p className="flex items-center gap-4">
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium tabular-nums ${
                        isPine
                          ? "border-fresh bg-fresh text-pine"
                          : "border-[#C2C8C3] bg-mist text-pine"
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="eyebrow">{service.eyebrow}</span>
                  </p>

                  <h2 className="display-lg mt-5">{service.title}</h2>
                  <p
                    className={`lede mt-5 max-w-[42rem] ${
                      isPine ? "text-tint" : "text-[#424845]"
                    }`}
                  >
                    {service.indexDescription}
                  </p>

                  <ul className="mb-6 mt-6 flex flex-wrap gap-1.5">
                    {service.indexTags.map((tag) => (
                      <li
                        key={tag}
                        className={`ok-tag-pill ${
                          isPine
                            ? "border-[#394A43] text-soft"
                            : "border-[#C2C8C3] bg-mist text-pine"
                        }`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-x-8 gap-y-2">
                    <Link
                      href={`/services/${service.slug}`}
                      aria-label={`Explore ${service.title}`}
                      className={`group/arrow inline-flex items-center gap-2 py-1 text-sm font-medium tracking-[0.01em] underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-fresh ${
                        isPine ? "text-fresh" : ""
                      }`}
                    >
                      <span>Explore this service</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover/arrow:-translate-y-0.5 group-hover/arrow:translate-x-0.5"
                      />
                    </Link>

                    <Link
                      href="/contact?about=project"
                      className="group/arrow inline-flex items-center gap-2 py-1 text-sm font-medium tracking-[0.01em] underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-fresh"
                    >
                      <span>{service.indexCtaLabel}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover/arrow:-translate-y-0.5 group-hover/arrow:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* More Services (04 - 06) */}
        <section
          aria-label="More services"
          className="page-x section-y overflow-x-clip border-t border-[#C2C8C3] bg-mist"
        >
          <ul className="grid gap-6 lg:grid-cols-3 lg:gap-8">
            {moreServices.map((service, idx) => {
              const isPine = service.indexTheme === "pine";
              return (
                <li
                  key={service.slug}
                  id={service.slug}
                  data-reveal="up"
                  style={{ "--reveal-stagger": `${idx * 100}ms` } as React.CSSProperties}
                  className={`flex scroll-mt-20 flex-col rounded-2xl border p-6 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-8 lg:p-8 ${
                    isPine
                      ? "on-pine border-[#394A43]"
                      : "border-[#C2C8C3] bg-soft"
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={896}
                    height={1200}
                    loading="lazy"
                    className="aspect-[8/5] w-full rounded-xl object-cover md:max-lg:h-full"
                  />

                  <div className="flex grow flex-col">
                    <p
                      className={`mt-5 text-xs font-medium tabular-nums tracking-wide ${
                        isPine ? "text-fresh" : "text-index"
                      }`}
                    >
                      {service.number}
                    </p>
                    <h2 className="display-md mt-2">{service.title}</h2>
                    <p
                      className={`mb-5 mt-3 text-[0.95rem] leading-6 ${
                        isPine ? "text-tint" : "text-[#424845]"
                      }`}
                    >
                      {service.indexDescription}
                    </p>

                    <div className="mt-auto">
                      <div className="flex flex-wrap gap-x-8 gap-y-2">
                        <Link
                          href={`/services/${service.slug}`}
                          aria-label={`Explore ${service.title}`}
                          className={`group/arrow inline-flex items-center gap-2 py-1 text-sm font-medium tracking-[0.01em] underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-fresh ${
                            isPine ? "text-fresh" : ""
                          }`}
                        >
                          <span>Explore this service</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 transition-transform duration-200 group-hover/arrow:-translate-y-0.5 group-hover/arrow:translate-x-0.5"
                          />
                        </Link>

                        <Link
                          href="/contact?about=project"
                          className="group/arrow inline-flex items-center gap-2 py-1 text-sm font-medium tracking-[0.01em] underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-fresh"
                        >
                          <span>{service.indexCtaLabel}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 transition-transform duration-200 group-hover/arrow:-translate-y-0.5 group-hover/arrow:translate-x-0.5"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}
