# A+ Digital Solutions (A+ DS)

> **Strategy before design. Craft before code.**  
> A creative digital partner shaping strategy, brand identity, product design, and custom software for ambitious teams.

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Vercel-Deployment-black?style=flat&logo=vercel)](https://vercel.com)

---

## ✦ Overview

**A+ Digital Solutions** is a multidisciplinary studio built to eliminate the divide between creative branding and technical software engineering. This repository houses the official company web platform, designed with high visual fidelity, thoughtful typographic rhythm, and responsive performance.

### Key Highlights
- **Integrated Design System**: Custom palette using Pine (`#091A14`), Alabaster (`#FAF9F5`), and Cream (`#F3F1EA`) with refined editorial typography (Sora, Inter, Playfair Display, Cormorant Garamond).
- **Fast & Responsive**: Built with Next.js App Router for optimal core web vitals and mobile responsiveness.
- **Dynamic Portfolios & Services**: Comprehensive showcases for studio services, filtered case studies, and interactive inquiry workflows.

---

## ✦ Studio Capabilities

1. **Brand Strategy & Graphic Craft**  
   Positioning, naming, visual identity systems, brand guideline books, and design collateral.
2. **UI/UX & Product Design**  
   User research, interaction flows, modular design systems, and web/mobile interface craft.
3. **Web Engineering**  
   Modern company websites, portfolios, headless frontends, and bespoke e-commerce experiences.
4. **Tailored WordPress Studio**  
   Custom WordPress architectures, blocks, custom post types, and speed-optimized themes.
5. **Web Applications & Custom Software**  
   Full-stack web applications, custom platforms, API integrations, and MVPs.
6. **Quality Assurance & Systems**  
   Cross-browser validation, performance auditing, usability checks, and code hygiene.

---

## ✦ Project Structure

```text
aplus-digital-solutions/
├── app/
│   ├── about/            # Studio philosophy, standards, and team story
│   ├── case-studies/      # Filterable showcase of client engagements
│   ├── contact/           # Pathway-based interactive inquiry form
│   ├── services/          # Detailed capability breakdown
│   ├── globals.css        # Studio design tokens, theme variables & utilities
│   ├── layout.tsx         # Root layout (Google Fonts, metadata, branding)
│   └── page.tsx           # Studio landing page
├── components/
│   ├── BrandLogo.tsx      # SVG logo marks, lockups, and monograms
│   ├── Header.tsx         # Responsive navigation, dropdowns, and mobile menu
│   ├── Footer.tsx         # Comprehensive studio footer & socials
│   ├── HomeHero.tsx       # Primary landing showcase
│   ├── HomeServicesStage.tsx # Interactive capability preview
│   ├── HomeCaseStudies.tsx   # Curated project highlights
│   ├── HomePartnerStage.tsx  # Studio partnership & engagement models
│   ├── HomeContactBand.tsx   # Fast client-side intake form
│   └── SubpageReturn.tsx  # Navigation return utility for subpages
├── public/
│   └── assets/            # Studio imagery, case study assets, and icons
├── next.config.mjs        # Next.js runtime & image configuration
├── tailwind.config.ts     # Tailwind design system extensions
├── tsconfig.json          # TypeScript strict configuration
└── package.json           # Dependencies and project scripts
```

---

## ✦ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Library**: [React 18](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with PostCSS & Autoprefixer
- **Icons**: [Lucide React](https://lucide.dev/) & Custom SVG Assets
- **Fonts**: [Google Fonts](https://fonts.google.com/) via `next/font` (Sora, Inter, Playfair Display, Cormorant Garamond, Montserrat)

---

## ✦ Getting Started

### Prerequisites
- Node.js 18.17+ or later
- npm (or pnpm / yarn)

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/A-plusDS/official-website.git
cd official-website
npm install
```

### 2. Local Development
Run the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### 3. Production Build
Verify the build locally before deploying:
```bash
npm run build
npm run start
```

---

## ✦ Deployment (Vercel)

This project is optimized for deployment on **[Vercel](https://vercel.com)** with zero additional configuration needed.

### Continuous Deployment via GitHub (Recommended)
1. Push this repository to your `A-plusDS` GitHub account:
   ```bash
   git push -u origin main
   ```
2. Log into [Vercel](https://vercel.com) and click **"Add New..." → "Project"**.
3. Import the `A-plusDS/official-website` repository.
4. Keep the default settings:
   - **Framework Preset**: `Next.js`
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
5. Click **Deploy**.

---

## ✦ Design System Colors

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Pine Deep** | `#06130E` | Deep background, footers |
| **Pine** | `#091A14` | Primary brand background, dark text |
| **Alabaster** | `#FAF9F5` | Hero text, light cards, primary contrast |
| **Cream** | `#F3F1EA` | Secondary surface, subtle section cards |
| **Border Dark** | `#1A3328` | Subtle border for dark cards |
| **Border Light** | `#E4E1D7` | Crisp divider for light surfaces |

---

## ✦ Contact & Inquiries

- **Email**: [otherkindtechnologies@gmail.com](mailto:otherkindtechnologies@gmail.com)
- **GitHub**: [@A-plusDS](https://github.com/A-plusDS)
- **Studio**: A+ Digital Solutions

---

© 2026 A+ Digital Solutions. All rights reserved.
