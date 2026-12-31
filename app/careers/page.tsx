import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CareersApplicationForm from "@/components/careers/CareersApplicationForm";
import { OtherkindBrandMark } from "@/components/OtherkindBrandMark";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers",
  description:
    "Work with Otherkind Technologies. How we work with designers, strategists, creatives and engineers, and how to introduce yourself.",
  path: "/careers",
});

interface OpenRole {
  title: string;
  arrangement: string;
  location: string;
  summary: string;
}

const OPEN_ROLES: OpenRole[] = [];

const CULTURE_VALUES = [
  {
    title: "Creativity",
    text: "Willingness to look past the obvious and explore original, meaningful angles.",
  },
  {
    title: "Curiosity",
    text: "Asking sharper questions to understand the business context before jumping to tools.",
  },
  {
    title: "Ownership",
    text: "Taking pride in outcomes, details and follow-through without needing micromanagement.",
  },
  {
    title: "Collaboration",
    text: "Bringing strategy, design and engineering together as one conversation.",
  },
  {
    title: "Quality",
    text: "Caring about the quiet details: typography, performance, accessibility and clarity.",
  },
  {
    title: "Continuous learning",
    text: "Staying adaptable as technology evolves while keeping human judgement at the centre.",
  },
];

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-soft text-pine">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ]}
      />
      <Header />

      <main
        id="main"
        tabIndex={-1}
        className="relative isolate flex-1 overflow-x-clip outline-none"
      >
        {/* 01: Careers Hero */}
        <section className="page-x section-y grid items-end gap-8 overflow-x-clip lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-6">
              Careers at{" "}
              <OtherkindBrandMark alwaysDraw>Otherkind</OtherkindBrandMark>
            </p>
            <h1 className="display-hero fade-rise max-w-[11.5em]">
              Build thoughtful work with curious minds.
            </h1>
          </div>
          <p
            className="lede fade-rise max-w-xl text-[#424845] lg:col-span-4"
            style={{ animationDelay: "140ms" }}
          >
            We&apos;re always glad to meet designers, engineers, strategists
            and problem-solvers who care deeply about craft and clarity.
          </p>
        </section>

        {/* 02: Dark Pine Culture & Values */}
        <section className="on-pine page-x section-y overflow-x-clip">
          <p className="eyebrow mb-4">Culture &amp; Values</p>
          <h2
            className="display-xl mb-12 max-w-[8em]"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            What shapes how we work together.
          </h2>

          <ol className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {CULTURE_VALUES.map((item, idx) => (
              <li
                key={item.title}
                data-reveal="up"
                style={{
                  "--reveal-stagger": `${(idx % 3) * 85}ms`,
                } as React.CSSProperties}
                className="rounded-2xl border border-[#394A43] bg-pine-raised p-6"
              >
                <span
                  className={`text-xs font-medium tracking-wide tabular-nums ${
                    idx % 6 < 3 ? "text-fresh" : "text-gold"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1.5 text-xl font-medium leading-7">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[0.95rem] leading-6 text-[#B7CBC1]">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* 03: Current Opportunities + Open Application Form */}
        <section className="page-x section-y grid gap-12 overflow-x-clip lg:grid-cols-12">
          <div
            className="lg:col-span-5"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            <p className="eyebrow mb-5">Current Opportunities</p>
            <h2 className="display-xl">
              {OPEN_ROLES.length > 0
                ? "Open roles."
                : "No specific role listed? Introduce yourself anyway."}
            </h2>

            {OPEN_ROLES.length > 0 ? (
              <ul className="mt-6 space-y-4">
                {OPEN_ROLES.map((role) => (
                  <li
                    key={role.title}
                    className="rounded-2xl border border-[#C2C8C3] bg-mist p-6"
                  >
                    <h3 className="text-lg font-medium">{role.title}</h3>
                    <p className="mt-1 text-sm text-[#424845]">
                      {role.arrangement}, {role.location}
                    </p>
                    <p className="mt-3 text-[0.95rem]">{role.summary}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6 rounded-2xl border border-[#C2C8C3] bg-mist p-6">
                <h3 className="font-medium">Open Applications</h3>
                <p className="mt-2 text-[0.95rem] leading-6 text-[#424845]">
                  We don&apos;t have published vacancies at the moment, but we
                  welcome open applications and collaborator introductions
                  year-round.
                </p>
              </div>
            )}
          </div>

          <div
            data-reveal="right"
            style={{ "--reveal-stagger": "90ms" } as React.CSSProperties}
            className="relative overflow-hidden rounded-2xl border border-[#C2C8C3] bg-mist p-6 md:p-8 lg:col-span-7"
          >
            <CareersApplicationForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
