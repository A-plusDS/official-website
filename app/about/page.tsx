import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OtherkindSmileyMotif from "@/components/OtherkindSmileyMotif";
import { OtherkindBrandMark } from "@/components/OtherkindBrandMark";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Otherkind Technologies is an independent technology and creative company that brings strategy, creativity and technology together around one idea.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About us | Otherkind Technologies",
    description:
      "Otherkind Technologies is an independent technology and creative company that brings strategy, creativity and technology together around one idea.",
    url: "/about",
  },
};

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Think",
    description:
      "We understand the business, find the real problem and agree what success should look like.",
  },
  {
    number: "02",
    title: "Create",
    description:
      "We bring the right creative and technical people together to shape and build the solution.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "We coordinate the work, look after its quality and bring the finished thing to life.",
  },
] as const;

const TEAM_STANDARDS = [
  {
    title: "A close-knit core team",
    description:
      "Strategy, product thinking, design and engineering sit at the centre of everything we take on.",
  },
  {
    title: "A wider network of specialists",
    description:
      "We bring in carefully selected professionals according to what each project needs.",
  },
  {
    title: "A shared standard",
    description:
      "Whoever is involved, we coordinate the work and remain responsible for its quality.",
  },
] as const;

const WHY_WORK_WITH_US = [
  {
    term: "Business first",
    detail:
      "We start with what you're trying to change. The brand, product or system follows from that, not the other way round.",
  },
  {
    term: "One conversation",
    detail:
      "Strategy, design and technology are handled together, so you don't have to translate between separate suppliers.",
  },
  {
    term: "The right people for the work",
    detail:
      "Each project gets a team chosen for it, instead of whoever happens to be free.",
  },
  {
    term: "Clear responsibility",
    detail:
      "We coordinate everyone involved and stay responsible for the quality of what's delivered.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-soft text-pine">
      <Header />

      <main
        id="main"
        tabIndex={-1}
        className="relative isolate flex-1 overflow-x-clip outline-none"
      >
        {/* 01: Hero */}
        <section className="page-x section-y grid items-end gap-8 overflow-x-clip lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-6">
              About <OtherkindBrandMark alwaysDraw>Otherkind</OtherkindBrandMark>
            </p>
            <h1 className="display-hero fade-rise max-w-[11.5em]">
              An independent company for ambitious ideas.
            </h1>
          </div>
          <p
            className="lede fade-rise max-w-xl text-[#424845] lg:col-span-4"
            style={{ animationDelay: "140ms" }}
          >
            We help businesses turn those ideas into thoughtful brands, digital
            products and technological solutions.
          </p>
        </section>

        {/* 02: Story */}
        <section className="page-x section-y grid gap-10 overflow-x-clip border-t border-[#C2C8C3] md:grid-cols-12">
          <h2
            className="display-lg md:col-span-5"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            We saw a gap, and decided to build differently.
          </h2>
          <div
            className="space-y-6 md:col-span-6 md:col-start-7"
            data-reveal="right"
            style={{ "--reveal-stagger": "90ms" } as React.CSSProperties}
          >
            <p className="lede">
              Working across different organisations, we kept meeting the same
              problem. The people shaping a business&apos;s brand, designing its
              digital experience and building its technology often worked apart
              from one another.
            </p>
            <p>
              The result was a disconnect between the original idea and what
              finally reached customers. We started this company to bring those
              disciplines closer together, and to take a more considered,
              connected approach to solving problems.
            </p>
            <p>
              That makes us part strategist, part studio and part technology
              team. We help clients recognise opportunities, make better
              decisions and move ideas forward, whatever form the answer takes.
            </p>
          </div>
        </section>

        {/* 03: Our Perspective Dark Band + Animated Outline Smiley */}
        <section className="on-pine page-x section-y grid items-center gap-14 overflow-hidden lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p
              className="eyebrow mb-6"
              data-reveal="left"
              style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
            >
              Our Perspective
            </p>
            <h2
              className="display-hero max-w-[10em]"
              data-reveal="left"
              style={{ "--reveal-stagger": "90ms" } as React.CSSProperties}
            >
              Good ideas deserve more than the obvious.
            </h2>
            <p
              className="lede mt-7 max-w-xl text-tint"
              data-reveal="up"
              style={{ "--reveal-stagger": "160ms" } as React.CSSProperties}
            >
              We look beyond what&apos;s immediately in front of us to
              understand the bigger picture, uncover opportunities and find
              thoughtful ways to move ideas forward.
            </p>
          </div>

          <div
            data-reveal="scale"
            style={{ "--reveal-stagger": "120ms" } as React.CSSProperties}
            className="mx-auto aspect-square w-56 select-none md:w-72 lg:col-span-4 lg:mr-0"
          >
            <OtherkindSmileyMotif variant="outline" interactive />
          </div>
        </section>

        {/* 04: Process (01 Think, 02 Create, 03 Deliver) */}
        <section className="page-x section-y overflow-x-clip">
          <h2
            className="display-lg mb-14 max-w-[16em]"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            One partner, from the first idea to the finished product.
          </h2>
          <ol className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {PROCESS_STEPS.map((step, idx) => (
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
        </section>

        {/* 05: Focused Minds, Complementary Expertise */}
        <section className="overflow-x-clip bg-mist">
          <div className="page-x section-y grid gap-12 md:grid-cols-12">
            <h2
              className="display-lg md:col-span-5"
              data-reveal="left"
              style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
            >
              Focused minds, complementary expertise.
            </h2>
            <div className="space-y-10 md:col-span-6 md:col-start-7">
              {TEAM_STANDARDS.map((item, idx) => (
                <div
                  key={item.title}
                  data-reveal="right"
                  style={{ "--reveal-stagger": `${idx * 110}ms` } as React.CSSProperties}
                >
                  <h3 className="display-md text-pine">{item.title}</h3>
                  <p className="mt-3 max-w-lg">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06: Why Work With Us */}
        <section className="page-x section-y overflow-x-clip">
          <h2
            className="display-lg mb-12"
            data-reveal="left"
            style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
          >
            Why work with us
          </h2>
          <dl className="border-t border-[#C2C8C3]">
            {WHY_WORK_WITH_US.map((item, idx) => (
              <div
                key={item.term}
                data-reveal="up"
                style={{ "--reveal-stagger": `${idx * 85}ms` } as React.CSSProperties}
                className="grid gap-3 border-b border-[#C2C8C3] py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <dt className="display-md md:col-span-5">{item.term}</dt>
                <dd className="max-w-xl text-[#424845] md:col-span-6 md:col-start-7">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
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
