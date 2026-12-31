import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export interface LegalSection {
  title: string;
  body: React.ReactNode;
}

export default function LegalPageShell({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="flex min-h-screen flex-col bg-soft text-pine">
      <Header />

      <main
        id="main"
        tabIndex={-1}
        className="relative isolate flex-1 overflow-x-clip outline-none"
      >
        <article className="page-x pb-[clamp(5rem,10vw,10rem)] pt-16 md:pt-28">
          <h1 className="display-xl fade-rise">{title}</h1>
          <p className="mt-6 text-[#424845]">Last updated 30 December 2026</p>
          <p className="lede mt-8 max-w-2xl">{intro}</p>

          <div className="mt-16 border-t border-[#C2C8C3]">
            {sections.map((section, idx) => (
              <section
                key={section.title}
                data-reveal="up"
                style={{
                  "--reveal-stagger": `${(idx % 3) * 70}ms`,
                } as React.CSSProperties}
                className="grid gap-4 border-b border-[#C2C8C3] py-10 md:grid-cols-12 md:gap-8"
              >
                <h2 className="display-md md:col-span-4">{section.title}</h2>
                <div className="max-w-2xl space-y-4 md:col-span-7 md:col-start-6">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
