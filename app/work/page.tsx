import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WorkIndexClient from "@/components/work/WorkIndexClient";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Brands, websites and digital products by Otherkind Technologies, including Pristine Fashion Closet, The Last Page, Breed Perfumes and VD Autos.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Work | Otherkind Technologies",
    description:
      "Brands, websites and digital products by Otherkind Technologies, including Pristine Fashion Closet, The Last Page, Breed Perfumes and VD Autos.",
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-soft text-pine">
      <Header />

      <main
        id="main"
        tabIndex={-1}
        className="relative isolate flex-1 overflow-x-clip outline-none"
      >
        <Suspense
          fallback={
            <section className="page-x pb-12 pt-16 md:pt-24">
              <p className="eyebrow mb-4">Selected Work</p>
              <h1 className="display-hero">Ideas Made Tangible.</h1>
            </section>
          }
        >
          <WorkIndexClient />
        </Suspense>

        {/* Closing CTA */}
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
