import React from "react";
import type { Metadata } from "next";
import LegalPageShell, { type LegalSection } from "@/components/LegalPageShell";
import { OtherkindBrandMark } from "@/components/OtherkindBrandMark";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description: "Terms for using the Otherkind Technologies website.",
  path: "/terms",
});

const EMAIL = "otherkindtechnologies@gmail.com";

const SECTIONS: LegalSection[] = [
  {
    title: "Using this website",
    body: (
      <p>
        You&apos;re welcome to browse, share links to our pages and contact us.
        Please don&apos;t misuse the site, try to disrupt it or send automated
        or unlawful content through the form.
      </p>
    ),
  },
  {
    title: "What you'll find here",
    body: (
      <p>
        We describe our services and work as accurately as we can. The
        information is general and isn&apos;t an offer or professional advice
        for your particular situation. Work marked “Ongoing” is still changing.
      </p>
    ),
  },
  {
    title: "Ownership",
    body: (
      <p>
        The <OtherkindBrandMark>Otherkind Technologies</OtherkindBrandMark> name,
        logo, text and graphics belong to us. Client names, logos and images
        belong to their respective owners and are shown to illustrate our work.
        Please ask before reusing any of it.
      </p>
    ),
  },
  {
    title: "Other websites",
    body: (
      <p>
        We link to websites we don&apos;t control. We aren&apos;t responsible
        for their content or how they operate.
      </p>
    ),
  },
  {
    title: "Enquiries",
    body: (
      <p>
        Sending an enquiry doesn&apos;t create a contract or commit either of us
        to a project. Please don&apos;t include confidential information until
        we&apos;ve agreed how it will be handled.
      </p>
    ),
  },
  {
    title: "Changes and questions",
    body: (
      <p>
        We may update these terms and will change the date above when we do.
        Questions are welcome at{" "}
        <a href={`mailto:${EMAIL}`} className="link-line break-words">
          {EMAIL}
        </a>
        .
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ]}
      />
      <LegalPageShell
        title="Terms of Service"
        intro="These terms cover your use of this website. Any project we take on together is covered by its own written agreement."
        sections={SECTIONS}
      />
    </>
  );
}
