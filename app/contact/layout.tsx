import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Let’s Talk",
  description:
    "Have something in mind? Start a project enquiry or reach A+ Digital Solutions directly to discuss branding, design, web, or custom software.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Let’s Talk | A+ Digital Solutions",
    description:
      "Have something in mind? Start a project enquiry or reach A+ Digital Solutions directly to discuss branding, design, web, or custom software.",
    url: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
