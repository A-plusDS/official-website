import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import OtherkindSmileyMotif from "@/components/OtherkindSmileyMotif";
import { OtherkindBrandMark } from "@/components/OtherkindBrandMark";
import WhatWeDoGallery from "@/components/home/WhatWeDoGallery";

const PERSPECTIVE_PILLARS = [
  {
    dotColor: "bg-fresh",
    title: "Business understanding",
    description:
      "Helping businesses solve problems, discover opportunities and grow with clarity.",
  },
  {
    dotColor: "bg-fresh",
    title: "Distinctive thinking",
    description:
      "Approaching challenges with curiosity, strategy and a willingness to explore better possibilities.",
  },
  {
    dotColor: "bg-gold",
    title: "Collaborative expertise",
    description:
      "Bringing creative and technology expertise together to turn ideas into meaningful outcomes.",
  },
] as const;

export function HeroSection() {
  return (
    <section className="page-x relative grid min-h-[calc(100svh-4.5rem)] content-end items-center gap-12 overflow-hidden bg-soft pb-12 pt-10 text-pine lg:min-h-[calc(100svh-5rem)] lg:content-center lg:grid-cols-12 lg:py-16">
      {/* Mobile-only ambient smiling/winking motif anchored in the upper canvas above the bottom-veiled copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-start justify-center overflow-hidden pt-4 sm:pt-8 lg:hidden"
      >
        <div className="flex aspect-square w-[min(116vw,34rem)] items-center justify-center opacity-90">
          <OtherkindSmileyMotif
            variant="ambient"
            interactive={false}
            className="w-full"
          />
        </div>
        {/* Smooth bottom veil keeps upper face unobstructed while cradling lower typography */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-soft/55 via-[48%] to-soft/95" />
      </div>

      {/* Left Column: 7-col text block keeping 2-line hero headline & comfortable breathing room */}
      <div className="relative z-10 lg:col-span-7">
        <h1 className="display-hero fade-rise text-pine [text-shadow:0_1px_18px_rgba(253,253,252,0.92)] lg:[text-shadow:none]">
          Different thinking,
          <br /> better possibilities.
        </h1>

        <div className="fade-rise" style={{ animationDelay: "200ms" }}>
          <p className="lede mt-6 max-w-[42rem] font-medium text-pine/90 [text-shadow:0_1px_14px_rgba(253,253,252,0.95)] lg:mt-7 lg:font-normal lg:text-[#424845] lg:[text-shadow:none]">
            We help businesses turn ambitious ideas into thoughtful brands,
            products and solutions through a blend of strategy, creativity and
            technology.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 lg:mt-9">
            <Link
              href="/work"
              className="group inline-flex h-13 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-pine px-7 text-sm font-medium tracking-[0.01em] text-soft transition-colors duration-300 hover:bg-fresh hover:text-pine"
            >
              <span>Explore our work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/#what-we-do"
              className="inline-flex h-13 items-center justify-center whitespace-nowrap rounded-full border border-[#7F8681] bg-soft/85 px-7 text-sm font-medium tracking-[0.01em] text-pine backdrop-blur-sm transition-colors duration-300 hover:border-pine hover:bg-mist lg:bg-transparent lg:backdrop-blur-none"
            >
              What we do
            </Link>
          </div>
        </div>
      </div>

      {/* Right Column Desktop: Commanding Lovable organic Hero Smiley matching mobile presence */}
      <div className="relative z-10 hidden aspect-square select-none lg:col-span-5 lg:mr-0 lg:block lg:w-[23.5rem] lg:justify-self-end xl:w-[30rem]">
        <OtherkindSmileyMotif variant="solid" interactive />
      </div>
    </section>
  );
}

export function PerspectiveSection() {
  return (
    <section className="on-pine page-x section-y overflow-x-clip">
      <p
        className="eyebrow mb-6"
        data-reveal="left"
        style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
      >
        Our Perspective
      </p>
      <div
        data-reveal="line"
        className="grid items-end gap-8 pb-12 lg:grid-cols-12"
      >
        <h2
          className="display-xl max-w-[10.5em] lg:col-span-7"
          data-reveal="left"
          style={{ "--reveal-stagger": "90ms" } as React.CSSProperties}
        >
          Good ideas deserve more than the obvious.
        </h2>
        <p
          className="lede text-tint lg:col-span-5"
          data-reveal="right"
          style={{ "--reveal-stagger": "160ms" } as React.CSSProperties}
        >
          We look beyond what&apos;s immediately in front of us to understand
          the bigger picture, uncover opportunities and find thoughtful ways to
          move ideas forward.
        </p>
      </div>
      <ul className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6">
        {PERSPECTIVE_PILLARS.map((pillar, idx) => (
          <li
            key={pillar.title}
            data-reveal="up"
            style={{ "--reveal-stagger": `${idx * 110}ms` } as React.CSSProperties}
            className="rounded-2xl bg-pine-raised p-6"
          >
            <span
              aria-hidden="true"
              className={`block h-2.5 w-2.5 rounded-full ${pillar.dotColor}`}
            />
            <h3 className="mt-3 font-sans text-xl font-medium leading-7 text-soft">
              {pillar.title}
            </h3>
            <p className="mt-2 text-[0.95rem] leading-6 text-[#B7CBC1]">
              {pillar.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function WhatWeDoSection() {
  return (
    <section
      id="what-we-do"
      className="page-x section-y scroll-mt-16 overflow-x-clip bg-soft text-pine"
    >
      <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
        <div
          className="lg:col-span-7"
          data-reveal="left"
          style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
        >
          <p className="eyebrow mb-4">What We Do</p>
          <h2 className="display-xl max-w-[9em]">
            Six disciplines, one connected practice.
          </h2>
        </div>
        <p
          data-reveal="right"
          style={{ "--reveal-stagger": "110ms" } as React.CSSProperties}
          className="max-w-md text-[0.95rem] text-[#424845] lg:col-span-5 lg:justify-self-end"
        >
          Select any discipline to explore how we bring strategy, creativity and
          technology together.
        </p>
      </div>

      <WhatWeDoGallery />
    </section>
  );
}

export function SelectedWorkSection() {
  return (
    <section className="page-x section-y overflow-x-clip bg-mist text-pine">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div
          data-reveal="left"
          style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
        >
          <p className="eyebrow mb-4">Selected Work</p>
          <h2 className="display-xl">Ideas Made Tangible.</h2>
        </div>

        <div
          data-reveal="right"
          style={{ "--reveal-stagger": "100ms" } as React.CSSProperties}
        >
          <Link
            href="/work"
            className="group/arrow inline-flex items-center gap-2 py-1 text-sm font-medium tracking-[0.01em] underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-fresh"
          >
            <span>View all projects</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover/arrow:-translate-y-0.5 group-hover/arrow:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      <ul className="grid items-start gap-x-8 gap-y-12 md:grid-cols-12 md:gap-y-10">
        {/* 01: Evently AI */}
        <li
          className="md:col-span-8"
          data-reveal="image"
          style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
        >
          <Link href="/work/evently-ai" className="group block rounded-2xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-pine-raised md:aspect-[16/9]">
              <img
                src="/assets/otherkind/work/evently-laptop.webp"
                alt="Evently AI open on a laptop, with the heading Your Story, Beautifully Told"
                width={2064}
                height={1152}
                loading="lazy"
                className="size-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.025]"
              />
            </div>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-4">
              <div>
                <div className="mb-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm">
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full bg-gold"
                    />
                    Ongoing
                  </span>
                </div>
                <h3 className="display-md">Evently AI</h3>
                <p className="mt-1 text-[0.95rem] text-[#424845]">
                  Digital product
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-5 text-[#424845] transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine"
              />
            </div>
          </Link>
        </li>

        {/* 02: Breed Perfumes */}
        <li
          className="md:col-span-4"
          data-reveal="image"
          style={{ "--reveal-stagger": "120ms" } as React.CSSProperties}
        >
          <Link href="/work/breed-perfumes" className="group block rounded-2xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-tint md:aspect-[3/4]">
              <img
                src="/assets/otherkind/work/breed-bottle.webp"
                alt="A square amber Breed eau de parfum bottle with a brass cap on a block of stone"
                width={1200}
                height={896}
                loading="lazy"
                className="size-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.025]"
              />
            </div>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-4">
              <div>
                <h3 className="display-md">Breed Perfumes</h3>
                <p className="mt-1 text-[0.95rem] text-[#424845]">
                  E-commerce website
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-5 text-[#424845] transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine"
              />
            </div>
          </Link>
        </li>

        {/* 03: Griggs Specialist Hospital (Desktop + Floating Mobile Composite) */}
        <li
          className="md:col-span-6"
          data-reveal="image"
          style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
        >
          <Link
            href="/work/griggs-specialist-hospital"
            className="group block rounded-2xl"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-tint">
              <img
                src="/assets/otherkind/work/griggs-home.webp"
                alt="Griggs Specialist Hospital home page with a clinical team beside a patient"
                width={1800}
                height={1125}
                loading="lazy"
                className="absolute left-[7%] top-[10%] h-auto w-[84%] rounded-lg shadow-2xl shadow-pine/25 transition-transform duration-1000 ease-soft group-hover:-translate-y-2 md:rounded-xl"
              />
              <img
                src="/assets/otherkind/work/griggs-services-mobile.webp"
                alt="Medical services listed on a phone, including urology, fertility and surgery"
                width={780}
                height={1688}
                loading="lazy"
                className="absolute right-[5%] top-[34%] h-auto w-[23%] rounded-[1.1rem] border-[3px] border-pine shadow-2xl shadow-pine/30 transition-transform duration-1000 ease-soft group-hover:-translate-y-5 md:rounded-[1.6rem] md:border-[5px]"
              />
            </div>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-4">
              <div>
                <h3 className="display-md">Griggs Specialist Hospital</h3>
                <p className="mt-1 text-[0.95rem] text-[#424845]">
                  Healthcare website
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-5 text-[#424845] transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine"
              />
            </div>
          </Link>
        </li>

        {/* 04: The Bold Reviews (Twin Phones with Opposing Hover Parallax) */}
        <li
          className="md:col-span-6 md:mt-12"
          data-reveal="image"
          style={{ "--reveal-stagger": "120ms" } as React.CSSProperties}
        >
          <Link
            href="/work/the-bold-reviews"
            className="group block rounded-2xl"
          >
            <div className="relative flex aspect-[4/3] items-start justify-center gap-[6%] overflow-hidden rounded-2xl bg-pine-raised px-[9%] pt-[8%]">
              <img
                src="/assets/otherkind/work/bold-mobile.webp"
                alt="The Bold Reviews home page on a phone with its latest article"
                width={780}
                height={1688}
                loading="lazy"
                className="h-auto w-[38%] rounded-[1.1rem] border-[3px] border-pine shadow-2xl shadow-pine/30 transition-transform duration-1000 ease-soft group-hover:-translate-y-3 md:rounded-[1.6rem] md:border-[5px]"
              />
              <img
                src="/assets/otherkind/work/bold-article-mobile.webp"
                alt="A product review article open on a phone"
                width={780}
                height={1688}
                loading="lazy"
                className="mt-[12%] h-auto w-[38%] rounded-[1.1rem] border-[3px] border-pine shadow-2xl shadow-pine/30 transition-transform duration-1000 ease-soft group-hover:translate-y-3 md:rounded-[1.6rem] md:border-[5px]"
              />
            </div>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-4">
              <div>
                <h3 className="display-md">The Bold Reviews</h3>
                <p className="mt-1 text-[0.95rem] text-[#424845]">
                  Editorial website
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-5 text-[#424845] transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine"
              />
            </div>
          </Link>
        </li>

        {/* 05: VD Autos */}
        <li
          className="md:col-span-7"
          data-reveal="image"
          style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
        >
          <Link href="/work/vd-autos" className="group block rounded-2xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-pine-raised md:aspect-[16/9]">
              <img
                src="/assets/otherkind/work/vd-autos-logo-navy.webp"
                alt="VD Autos logo on deep navy"
                width={1600}
                height={900}
                loading="lazy"
                className="size-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.025]"
              />
            </div>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-4">
              <div>
                <h3 className="display-md">VD Autos</h3>
                <p className="mt-1 text-[0.95rem] text-[#424845]">
                  Brand guidelines and social
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-5 text-[#424845] transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine"
              />
            </div>
          </Link>
        </li>

        {/* 06: More from the archive */}
        <li
          className="rounded-2xl border border-[#C2C8C3] bg-soft p-7 md:col-span-5"
          data-reveal="right"
          style={{ "--reveal-stagger": "120ms" } as React.CSSProperties}
        >
          <h3 className="eyebrow">More from the archive</h3>
          <p className="mt-2 text-[0.95rem] text-[#424845]">
            More client work across publishing and retail.
          </p>
          <ul className="mt-5 divide-y divide-[#C2C8C3]">
            <li>
              <Link
                href="/work/the-last-page"
                className="group display-sm flex items-center justify-between gap-4 py-4"
              >
                <span>The Last Page</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
            <li>
              <Link
                href="/work/pristine-fashion-closet"
                className="group display-sm flex items-center justify-between gap-4 py-4"
              >
                <span>Pristine Fashion Closet</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          </ul>
        </li>
      </ul>
    </section>
  );
}

export function AboutOtherkindSection() {
  return (
    <section className="page-x section-y grid gap-10 overflow-x-clip bg-soft text-pine lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div
          data-reveal="left"
          style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
        >
          <p className="eyebrow mb-4">
            About <OtherkindBrandMark>Otherkind</OtherkindBrandMark>
          </p>
          <h2 className="display-xl max-w-[7em]">
            We see the bigger picture.
          </h2>
        </div>

        {/* Organic Wave SVG with Animated Stroke Draw & Popping Dots */}
        <div
          data-reveal="wave"
          style={{ "--reveal-stagger": "120ms" } as React.CSSProperties}
          className="mt-8 w-48"
        >
          <svg
            viewBox="0 0 220 96"
            fill="none"
            aria-hidden="true"
            className="h-auto w-full"
          >
            <path
              d="M12 64C42 18 106 14 134 52C158 84 192 78 208 38"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="ok-wave-stroke"
            />
            <circle
              cx="92"
              cy="36"
              r="6"
              className="fill-fresh ok-wave-dot"
              style={{ transitionDelay: "520ms" }}
            />
            <circle
              cx="110"
              cy="36"
              r="6"
              className="fill-fresh ok-wave-dot"
              style={{ transitionDelay: "620ms" }}
            />
            <circle
              cx="176"
              cy="54"
              r="4"
              className="fill-gold ok-wave-dot"
              style={{ transitionDelay: "740ms" }}
            />
          </svg>
        </div>
      </div>

      <div
        className="space-y-5 lg:col-span-7"
        data-reveal="right"
        style={{ "--reveal-stagger": "120ms" } as React.CSSProperties}
      >
        <p className="lede">
          Businesses don&apos;t always need more ideas. Sometimes they need a
          better way to bring an existing idea to life, solve a persistent
          problem or recognise an opportunity they&apos;ve overlooked.
        </p>
        <p className="lede text-[#424845]">
          At <OtherkindBrandMark>Otherkind</OtherkindBrandMark>, we help
          businesses navigate those possibilities. We bring together strategy,
          creativity and technology, working collaboratively to develop
          thoughtful solutions that move businesses forward.
        </p>
        <p className="lede text-[#424845]">
          We believe meaningful work comes from understanding the bigger
          picture, challenging the obvious and finding better ways to make things
          happen.
        </p>

        <Link
          href="/about"
          className="group/arrow mt-2 inline-flex items-center gap-2 py-1 text-sm font-medium tracking-[0.01em] underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-fresh"
        >
          <span>Learn more about us</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover/arrow:-translate-y-0.5 group-hover/arrow:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="on-pine page-x section-y grid items-center gap-14 overflow-hidden lg:grid-cols-12">
      <div className="lg:col-span-8">
        <h2
          className="display-hero"
          data-reveal="left"
          style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
        >
          Have something in mind? Let&apos;s explore what&apos;s possible.
        </h2>
        <p
          className="lede mb-10 mt-8 max-w-[44rem] text-tint"
          data-reveal="up"
          style={{ "--reveal-stagger": "110ms" } as React.CSSProperties}
        >
          Whether you&apos;re building something new, rethinking what already
          exists or looking for a better way to move your business forward,
          we&apos;d love to hear what you&apos;re working on.
        </p>
        <div
          data-reveal="up"
          style={{ "--reveal-stagger": "190ms" } as React.CSSProperties}
          className="inline-block"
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
      </div>

      <div
        data-reveal="scale"
        style={{ "--reveal-stagger": "130ms" } as React.CSSProperties}
        className="mx-auto aspect-square w-56 select-none md:w-64 lg:col-span-4 lg:mr-0"
      >
        <OtherkindSmileyMotif variant="outline" interactive />
      </div>
    </section>
  );
}
