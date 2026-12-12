import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Selected work from A+ Digital Solutions across brand identity, graphic design, web engineering, e-commerce, and digital products.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Case Studies | A+ Digital Solutions",
    description:
      "Selected work from A+ Digital Solutions across brand identity, graphic design, web engineering, e-commerce, and digital products.",
    url: "/case-studies",
  },
};

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
