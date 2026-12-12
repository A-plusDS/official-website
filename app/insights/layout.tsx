import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Insights & Perspectives from A+ Digital Solutions — essays on brand strategy, product design, web architecture, and building coherent digital work.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "Insights | A+ Digital Solutions",
    description:
      "Insights & Perspectives from A+ Digital Solutions — essays on brand strategy, product design, web architecture, and building coherent digital work.",
    url: "/insights",
  },
};

export default function InsightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
