import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OtherkindSmileyMotif from "@/components/OtherkindSmileyMotif";
import { OtherkindBrandMark } from "@/components/OtherkindBrandMark";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-soft text-pine">
      <Header />

      <main
        id="main"
        tabIndex={-1}
        className="page-x section-y flex flex-1 flex-col items-center justify-center overflow-x-clip text-center outline-none"
      >
        <div className="mb-8 w-28">
          <OtherkindSmileyMotif variant="solid" interactive />
        </div>

        <p className="eyebrow mb-4">404 · Page Not Found</p>
        <h1 className="display-xl max-w-[12em]">
          The page you seek isn&apos;t here.
        </h1>
        <p className="lede mt-5 max-w-md text-[#424845]">
          That link may have moved as{" "}
          <OtherkindBrandMark alwaysDraw>Otherkind</OtherkindBrandMark> evolved.
          Head back home or browse our recent work.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-pine px-7 text-sm font-medium tracking-[0.01em] text-soft transition-colors duration-300 hover:bg-fresh hover:text-pine"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            <span>Back home</span>
          </Link>
          <Link
            href="/work"
            className="group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#7F8681] px-7 text-sm font-medium tracking-[0.01em] text-pine transition-colors duration-300 hover:border-pine hover:bg-mist"
          >
            <span>Explore our work</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
