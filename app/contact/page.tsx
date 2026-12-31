import React, { Suspense } from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OtherkindSmileyMotif from "@/components/OtherkindSmileyMotif";
import ContactEnquiryForm from "@/components/contact/ContactEnquiryForm";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Let's talk",
  description:
    "Start a project, explore a partnership or ask a question. Contact Otherkind Technologies by form, email or WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-soft text-pine">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Let's talk", path: "/contact" },
        ]}
      />
      <Header />

      <main
        id="main"
        tabIndex={-1}
        className="relative isolate flex-1 overflow-x-clip outline-none"
      >
        <div className="page-x grid gap-12 overflow-x-clip py-16 md:py-24 lg:grid-cols-12">
          <section className="lg:col-span-5">
            <p className="eyebrow mb-6">Contact</p>
            <h1 className="display-hero fade-rise">Let&apos;s talk.</h1>
            <p
              className="lede fade-rise mt-6 max-w-md text-[#424845]"
              style={{ animationDelay: "120ms" }}
            >
              Whether you&apos;re a client, a partner, a collaborator or simply
              curious, tell us what&apos;s on your mind.
            </p>

            <dl
              className="fade-rise mt-9 max-w-md"
              style={{ animationDelay: "180ms" }}
            >
              <div className="border-t border-[#C2C8C3] py-4">
                <dt className="text-sm text-[#424845]">Email</dt>
                <dd className="mt-1">
                  <a
                    href="mailto:otherkindtechnologies@gmail.com"
                    className="link-line inline break-all"
                  >
                    otherkindtechnologies@gmail.com
                  </a>
                </dd>
              </div>
              <div className="border-y border-[#C2C8C3] py-4">
                <dt className="text-sm text-[#424845]">WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    href="https://wa.me/2347039034353"
                    target="_blank"
                    rel="noreferrer"
                    className="link-line inline-block"
                  >
                    +234 703 903 4353
                  </a>
                </dd>
              </div>
            </dl>

            <OtherkindSmileyMotif
              variant="solid"
              className="mt-10 hidden w-56 lg:block"
            />
          </section>

          <section
            aria-label="Enquiry form"
            data-reveal="right"
            style={{ "--reveal-stagger": "80ms" } as React.CSSProperties}
            className="relative self-start overflow-hidden rounded-2xl border border-[#C2C8C3] bg-mist p-6 md:p-8 lg:col-span-7"
          >
            <Suspense fallback={<div className="min-h-[32rem]" />}>
              <ContactEnquiryForm />
            </Suspense>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
