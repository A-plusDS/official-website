import type { Metadata, Viewport } from "next";
import {
  Inter,
  Sora,
  Playfair_Display,
  Cormorant_Garamond,
  Montserrat,
} from "next/font/google";
import "./globals.css";
import GlobalRevealObserver from "@/components/GlobalRevealObserver";
import OtherkindDotCursor from "@/components/OtherkindDotCursor";
import { getSiteUrl } from "@/lib/site-url";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#091A14",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Otherkind Technologies | Different thinking, better possibilities.",
    template: "%s | Otherkind Technologies",
  },
  description:
    "We help businesses turn ambitious ideas into thoughtful brands, products and solutions through a blend of strategy, creativity and technology.",
  keywords: [
    "Otherkind Technologies",
    "brand strategy",
    "brand identity design",
    "UI/UX product design",
    "software product development",
    "AI automation workflows",
    "digital consulting",
    "web engineering",
  ],
  authors: [{ name: "Otherkind Technologies", url: siteUrl }],
  creator: "Otherkind Technologies",
  publisher: "Otherkind Technologies",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Otherkind Technologies | Different thinking, better possibilities.",
    description:
      "We help businesses turn ambitious ideas into thoughtful brands, products and solutions through a blend of strategy, creativity and technology.",
    url: siteUrl,
    siteName: "Otherkind Technologies",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/otherkind/og-otherkind.png",
        secureUrl: `${siteUrl}/assets/otherkind/og-otherkind.png`,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Otherkind Technologies | Different thinking, better possibilities.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Otherkind Technologies | Different thinking, better possibilities.",
    description:
      "We help businesses turn ambitious ideas into thoughtful brands, products and solutions through a blend of strategy, creativity and technology.",
    images: ["/assets/otherkind/og-otherkind.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/assets/otherkind/favicon.svg",
    shortcut: "/assets/otherkind/favicon.svg",
    apple: "/assets/otherkind/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      "name": "Otherkind Technologies",
      "slogan": "Different thinking, better possibilities.",
      "url": siteUrl,
      "logo": `${siteUrl}/assets/otherkind/otherkind-logo.png`,
      "description":
        "We help businesses turn ambitious ideas into thoughtful brands, products and solutions through a blend of strategy, creativity and technology.",
      "email": "otherkindtechnologies@gmail.com",
      "telephone": "+2347039034353",
      "sameAs": [
        "https://www.linkedin.com/in/otherkind-technologies-376967459",
        "https://www.instagram.com/otherkindtechnologies",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      "name": "Otherkind Technologies",
      "url": siteUrl,
      "parentOrganization": {
        "@id": `${siteUrl}/#organization`,
      },
      "areaServed": "Global",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Disciplines & Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "Brand Strategy & Creative" },
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "UI/UX & Product Design" },
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "Websites & Digital Experiences" },
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "Software & Product Development" },
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "AI Automation & Intelligent Systems" },
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "Digital Consulting & Quality Assurance" },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      "url": siteUrl,
      "name": "Otherkind Technologies",
      "publisher": {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${playfair.variable} ${cormorant.variable} ${montserrat.variable} font-sans`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Inter:opsz,wght@14..32,400..600&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <OtherkindDotCursor />
        <GlobalRevealObserver />
        {children}
      </body>
    </html>
  );
}
