import React from "react";
import type { Metadata } from "next";
import LegalPageShell, { type LegalSection } from "@/components/LegalPageShell";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Otherkind Technologies handles enquiries, applications and personal information sent through this website.",
  path: "/privacy",
});

const EMAIL = "otherkindtechnologies@gmail.com";

const SECTIONS: LegalSection[] = [
  {
    title: "What we collect",
    body: (
      <>
        <p>
          When you send an enquiry, we receive what you type into the form:
          your name, email address, organisation if you give one, the type of
          enquiry and your message. We also record when it was sent.
        </p>
        <p>
          When you send an application from the Careers page, we receive your
          name, email address, discipline, portfolio or LinkedIn link if you
          give one, and your note.
        </p>
        <p>
          If you email us or message us on WhatsApp, we receive what you choose
          to send.
        </p>
      </>
    ),
  },
  {
    title: "How we use it",
    body: (
      <p>
        We use your details to read, answer and follow up your enquiry or
        application. We don&apos;t sell them or add you to a mailing list
        because you contacted us.
      </p>
    ),
  },
  {
    title: "Who handles it",
    body: (
      <p>
        Enquiries and applications are stored with the service that runs this
        website, and a notification is emailed to us. The site also loads its
        typefaces from Google Fonts, so your browser contacts Google&apos;s
        servers when a page opens.
      </p>
    ),
  },
  {
    title: "Cookies and analytics",
    body: (
      <p>
        We don&apos;t use advertising or analytics cookies on this website. If
        that changes, we&apos;ll update this page and ask for your consent
        where it&apos;s needed.
      </p>
    ),
  },
  {
    title: "Links to other websites",
    body: (
      <p>
        Our work pages link to websites run by other organisations. Their own
        privacy policies apply once you&apos;re there.
      </p>
    ),
  },
  {
    title: "Your choices",
    body: (
      <p>
        You can ask what information we hold about you, or ask us to correct or
        delete it, by writing to{" "}
        <a href={`mailto:${EMAIL}`} className="link-line break-words">
          {EMAIL}
        </a>
        .
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]}
      />
      <LegalPageShell
        title="Privacy Policy"
        intro="This page explains what information this website collects, what we use it for and how you can ask us about it."
        sections={SECTIONS}
      />
    </>
  );
}
