import React from "react";
import Link from "next/link";
import OtherkindLogo from "@/components/OtherkindLogo";

const EXPLORE_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Let's Talk" },
];

const SERVICE_LINKS = [
  {
    href: "/services/brand-strategy-creative",
    label: "Brand Strategy & Creative",
  },
  {
    href: "/services/ui-ux-product-design",
    label: "UI/UX & Product Design",
  },
  {
    href: "/services/websites-digital-experiences",
    label: "Websites & Digital Experiences",
  },
  {
    href: "/services/software-product-development",
    label: "Software & Product Development",
  },
  {
    href: "/services/ai-automation-intelligent-systems",
    label: "AI Automation & Intelligent Systems",
  },
  {
    href: "/services/digital-consulting-quality-assurance",
    label: "Digital Consulting & Quality Assurance",
  },
];

export default function Footer() {
  return (
    <footer className="on-pine page-x overflow-x-clip border-t border-[#394A43] pb-10 pt-16">
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {/* Brand Column */}
        <div
          className="lg:col-span-4"
          data-reveal="up"
          style={{ "--reveal-stagger": "0ms" } as React.CSSProperties}
        >
          <Link
            href="/"
            aria-label="Otherkind Technologies, home"
            className="inline-block rounded-md transition-opacity duration-300 ease-soft hover:opacity-90"
          >
            <OtherkindLogo className="block h-auto w-40 text-soft" />
          </Link>
          <p className="display-sm mt-5 max-w-xs text-soft">
            Different thinking, better possibilities.
          </p>
        </div>

        {/* Explore Column */}
        <nav
          aria-label="Footer"
          className="lg:col-span-2"
          data-reveal="up"
          style={{ "--reveal-stagger": "80ms" } as React.CSSProperties}
        >
          <h2 className="eyebrow mb-2">Explore</h2>
          <ul>
            {EXPLORE_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block py-1.5 text-sm text-soft transition-colors duration-200 hover:text-fresh"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Our Services Column */}
        <nav
          aria-label="Services"
          className="lg:col-span-3"
          data-reveal="up"
          style={{ "--reveal-stagger": "160ms" } as React.CSSProperties}
        >
          <h2 className="eyebrow mb-2">Our Services</h2>
          <ul>
            {SERVICE_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block py-1.5 text-sm text-soft transition-colors duration-200 hover:text-fresh"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Connect Column */}
        <div
          className="lg:col-span-3"
          data-reveal="up"
          style={{ "--reveal-stagger": "240ms" } as React.CSSProperties}
        >
          <h2 className="eyebrow mb-2">Connect</h2>
          <ul>
            <li>
              <a
                href="mailto:otherkindtechnologies@gmail.com"
                className="inline-block py-1.5 text-sm text-soft transition-colors duration-200 hover:text-fresh"
              >
                otherkindtechnologies<wbr />@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/2347039034353"
                target="_blank"
                rel="noreferrer"
                className="inline-block py-1.5 text-sm text-soft transition-colors duration-200 hover:text-fresh"
              >
                WhatsApp +234 703 903 4353
              </a>
            </li>
          </ul>

          <ul className="mt-3 flex gap-2">
            <li>
              <a
                href="https://www.linkedin.com/in/otherkind-technologies-376967459"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid size-10 place-items-center rounded-full border border-[#394A43] text-tint transition-colors duration-200 hover:border-fresh hover:text-fresh"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="size-[1.1rem]"
                >
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.86V21h-4v-5.1c0-1.27-.03-2.9-1.8-2.9-1.82 0-2.1 1.38-2.1 2.8V21h-4.5V9.75Z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/otherkindtechnologies"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid size-10 place-items-center rounded-full border border-[#394A43] text-tint transition-colors duration-200 hover:border-fresh hover:text-fresh"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                  className="size-[1.1rem]"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.2"
                    cy="6.8"
                    r="1.1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal Bottom Row */}
      <div className="mt-14 flex flex-col gap-3 border-t border-[#394A43] pt-6 text-sm text-[#B7CBC1] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Otherkind Technologies. All rights reserved.</p>
        <ul className="flex gap-6">
          <li>
            <Link
              href="/privacy"
              className="inline-block py-1.5 text-sm transition-colors duration-200 hover:text-fresh"
            >
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link
              href="/terms"
              className="inline-block py-1.5 text-sm transition-colors duration-200 hover:text-fresh"
            >
              Terms of Service
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
