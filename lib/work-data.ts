export type WorkFilterCategory = "client" | "internal";

export type WorkMediaConfig =
  | {
      kind: "single";
      src: string;
      alt: string;
      width: number;
      height: number;
      bgClass: string;
    }
  | {
      kind: "framed-contain";
      src: string;
      alt: string;
      width: number;
      height: number;
      bgClass: string;
      aspectClass: string;
    }
  | {
      kind: "desktop-mobile";
      desktopSrc: string;
      desktopAlt: string;
      desktopWidth: number;
      desktopHeight: number;
      mobileSrc: string;
      mobileAlt: string;
      mobileWidth: number;
      mobileHeight: number;
      bgClass: string;
    }
  | {
      kind: "twin-mobile";
      leftSrc: string;
      leftAlt: string;
      rightSrc: string;
      rightAlt: string;
      width: number;
      height: number;
      bgClass: string;
    }
  | {
      kind: "single-phone";
      src: string;
      alt: string;
      width: number;
      height: number;
      bgClass: string;
    };

export interface WorkGalleryItem {
  colSpan: 5 | 6 | 7 | 12;
  media: WorkMediaConfig;
  caption: string;
  aspectOverride?: string;
}

export interface WorkCaseStudy {
  slug: string;
  title: string;
  category: string;
  metaTitle: string;
  metaDescription: string;
  eyebrowLabel: "Internal product" | "Client project" | "Editorial platform";
  filterGroup: WorkFilterCategory;
  ongoing?: boolean;
  isInternalBadge?: boolean;
  workCardColSpan: string;
  workCardAspect: string;
  workCardMedia: WorkMediaConfig;
  moreWorkMedia?: WorkMediaConfig;
  heroSummary: string;
  externalUrl?: string;
  externalLabel?: string;
  metadataRows: {
    label: string;
    value: string;
    ongoingDot?: boolean;
  }[];
  heroFigureMedia: WorkMediaConfig;
  heroFigureCaption?: string;
  contextParagraphs: string[];
  opportunityLead: string;
  bandHeading: string;
  deliveredHeading: string;
  deliveredItems: string[];
  highlights: {
    title: string;
    description: string;
  }[];
  gallery: WorkGalleryItem[];
  servicesInvolved: {
    href: string;
    label: string;
  }[];
  moreWorkSlugs: [string, string];
}

export const WORK_CASE_STUDIES: WorkCaseStudy[] = [
  {
    slug: "evently-ai",
    title: "Evently AI",
    category: "Digital product",
    metaTitle: "Evently AI: Digital product",
    metaDescription:
      "Ongoing work: product design and development for Evently AI, a platform for AI-assisted digital event invitations.",
    eyebrowLabel: "Internal product",
    filterGroup: "internal",
    ongoing: true,
    isInternalBadge: true,
    workCardColSpan: "md:col-span-8",
    workCardAspect: "aspect-[4/3] md:aspect-[16/9]",
    workCardMedia: {
      kind: "single",
      src: "/assets/otherkind/work/evently-laptop.webp",
      alt: "Evently AI open on a laptop, with the heading Your Story, Beautifully Told",
      width: 2064,
      height: 1152,
      bgClass: "bg-pine-raised",
    },
    heroSummary:
      "A product in progress that turns event details and a few photos into an animated invitation.",
    externalUrl: "https://event-ai-three.vercel.app/",
    externalLabel: "See the current version",
    metadataRows: [
      { label: "Product", value: "Evently AI" },
      { label: "Field", value: "Digital invitations" },
      { label: "Status", value: "Ongoing", ongoingDot: true },
    ],
    heroFigureMedia: {
      kind: "single",
      src: "/assets/otherkind/work/evently-laptop.webp",
      alt: "Evently AI open on a laptop, with the heading Your Story, Beautifully Told",
      width: 2064,
      height: 1152,
      bgClass: "bg-pine-raised",
    },
    contextParagraphs: [
      "Evently AI is a web application for people planning weddings, traditional marriages and birthdays. A host adds the details and up to six photos, and the product drafts an animated invitation page to share.",
      "An early version is live and the product is still being built, so what you see here will change.",
    ],
    opportunityLead:
      "Digital invitations often ask people to choose between a flat image and a complicated website builder. There's room for something in between: personal, culturally at home, and ready without any technical work.",
    bandHeading: "Product design and development, in progress.",
    deliveredHeading: "What we're working on",
    deliveredItems: ["Product design", "Web application development"],
    highlights: [
      {
        title: "AI that starts the story",
        description:
          "The product suggests wording, colours and typography suited to the type of celebration.",
      },
      {
        title: "Six styles to begin from",
        description:
          "Including Luxury Gold, African Heritage, Floral and Modern Minimal, with editing for text, photos and music.",
      },
      {
        title: "Sharing and replies",
        description:
          "Invitations are shared by link or QR code, and guests can reply without installing an app.",
      },
    ],
    gallery: [
      {
        colSpan: 7,
        media: {
          kind: "single",
          src: "/assets/otherkind/work/evently-how.webp",
          alt: "Evently AI page explaining three steps: tell us about your event, AI crafts your invitation, share with guests",
          width: 1800,
          height: 1125,
          bgClass: "bg-pine-raised",
        },
        caption: "How it works, from the current version.",
      },
      {
        colSpan: 5,
        media: {
          kind: "twin-mobile",
          leftSrc: "/assets/otherkind/work/evently-mobile.webp",
          leftAlt: "Evently AI home page on a phone",
          rightSrc: "/assets/otherkind/work/evently-how-mobile.webp",
          rightAlt: "Evently AI steps on a phone",
          width: 780,
          height: 1688,
          bgClass: "bg-pine-raised",
        },
        aspectOverride: "aspect-[8/7] md:aspect-auto md:h-full",
        caption: "The current version on a phone.",
      },
    ],
    servicesInvolved: [
      {
        href: "/services/ui-ux-product-design",
        label: "UI/UX & Product Design",
      },
      {
        href: "/services/software-product-development",
        label: "Software & Product Development",
      },
      {
        href: "/services/ai-automation-intelligent-systems",
        label: "AI Automation & Intelligent Systems",
      },
    ],
    moreWorkSlugs: ["breed-perfumes", "griggs-specialist-hospital"],
  },
  {
    slug: "breed-perfumes",
    title: "Breed Perfumes",
    category: "E-commerce website",
    metaTitle: "Breed Perfumes: E-commerce website",
    metaDescription:
      "Case study: an e-commerce website for Breed Perfumes, bringing a Nigerian fragrance house's signature collection online.",
    eyebrowLabel: "Client project",
    filterGroup: "client",
    workCardColSpan: "md:col-span-4",
    workCardAspect: "aspect-[4/3] md:aspect-[3/4]",
    workCardMedia: {
      kind: "single",
      src: "/assets/otherkind/work/breed-bottle.webp",
      alt: "A square amber Breed eau de parfum bottle with a brass cap on a block of stone",
      width: 1200,
      height: 896,
      bgClass: "bg-tint",
    },
    heroSummary:
      "A Nigerian fragrance house's own collection, brought from a Lagos boutique to an online store.",
    externalUrl: "https://breedperfumes.com/",
    externalLabel: "Visit the website",
    metadataRows: [
      { label: "Client", value: "Breed Perfume Limited" },
      { label: "Field", value: "Fragrance" },
      { label: "Status", value: "Live website" },
    ],
    heroFigureMedia: {
      kind: "single",
      src: "/assets/otherkind/work/breed-bottle.webp",
      alt: "A square amber Breed eau de parfum bottle with a brass cap on a block of stone",
      width: 1200,
      height: 896,
      bgClass: "bg-tint",
    },
    contextParagraphs: [
      "Breed Perfumes makes its own collection of long-lasting scents, from fresh aromatics to warm ambers, leathers and deep ouds. Its boutique is at Classic Mall in Ojo, Lagos.",
    ],
    opportunityLead:
      "Customers had to visit the boutique or message the shop to see which bottles were available, compare them and place an order. The collection deserved to be discovered by people who couldn't walk in.",
    bandHeading: 'A storefront built around “Define your signature”.',
    deliveredHeading: "What we delivered",
    deliveredItems: [
      "Website design",
      "E-commerce development",
      "Mobile shopping experience",
    ],
    highlights: [
      {
        title: "The collection, organised",
        description:
          "Best sellers, new arrivals and the full catalogue, with sizes and prices in naira on every product.",
      },
      {
        title: "Help choosing a scent",
        description:
          "Product pages set out the scent notes, supported by live search and a wishlist.",
      },
      {
        title: "From cart to delivery",
        description:
          "A cart and checkout that work on a phone, with order tracking and account history.",
      },
    ],
    gallery: [
      {
        colSpan: 12,
        media: {
          kind: "twin-mobile",
          leftSrc: "/assets/otherkind/work/breed-mobile.webp",
          leftAlt:
            "Breed Perfumes home page on a phone with the heading Define your Signature",
          rightSrc: "/assets/otherkind/work/breed-products-mobile.webp",
          rightAlt:
            "Breed Perfumes best sellers on a phone, showing My Man and The Boss",
          width: 780,
          height: 1688,
          bgClass: "bg-pine-raised",
        },
        aspectOverride: "aspect-[4/3] md:aspect-[16/9]",
        caption: "The store on a phone.",
      },
      {
        colSpan: 6,
        media: {
          kind: "single",
          src: "/assets/otherkind/work/breed-home.webp",
          alt: "Breed Perfumes home page with perfume bottles and the heading Define your Signature",
          width: 1800,
          height: 1125,
          bgClass: "bg-pine-raised",
        },
        caption: "The home page.",
      },
      {
        colSpan: 6,
        media: {
          kind: "single",
          src: "/assets/otherkind/work/breed-products.webp",
          alt: "Grid of best-selling perfumes with prices and add to cart buttons",
          width: 1800,
          height: 1125,
          bgClass: "bg-tint",
        },
        caption: "Best sellers, with prices and sizes in view.",
      },
    ],
    servicesInvolved: [
      {
        href: "/services/websites-digital-experiences",
        label: "Websites & Digital Experiences",
      },
      {
        href: "/services/software-product-development",
        label: "Software & Product Development",
      },
    ],
    moreWorkSlugs: ["griggs-specialist-hospital", "the-bold-reviews"],
  },
  {
    slug: "griggs-specialist-hospital",
    title: "Griggs Specialist Hospital",
    category: "Healthcare website",
    metaTitle: "Griggs Specialist Hospital: Healthcare website",
    metaDescription:
      "Case study: information architecture and website development for Griggs Specialist Hospital in Abijo, Lagos.",
    eyebrowLabel: "Client project",
    filterGroup: "client",
    workCardColSpan: "md:col-span-6",
    workCardAspect: "aspect-[4/3]",
    workCardMedia: {
      kind: "desktop-mobile",
      desktopSrc: "/assets/otherkind/work/griggs-home.webp",
      desktopAlt:
        "Griggs Specialist Hospital home page with a clinical team beside a patient",
      desktopWidth: 1800,
      desktopHeight: 1125,
      mobileSrc: "/assets/otherkind/work/griggs-services-mobile.webp",
      mobileAlt:
        "Medical services listed on a phone, including urology, fertility and surgery",
      mobileWidth: 780,
      mobileHeight: 1688,
      bgClass: "bg-tint",
    },
    heroSummary:
      "A calmer way into specialist care for patients along the Lekki-Epe corridor in Lagos.",
    externalUrl: "https://griggsspecialisthospital.com.ng/",
    externalLabel: "Visit the website",
    metadataRows: [
      { label: "Client", value: "Griggs Specialist Hospital" },
      { label: "Field", value: "Healthcare" },
      { label: "Status", value: "Live website" },
    ],
    heroFigureMedia: {
      kind: "desktop-mobile",
      desktopSrc: "/assets/otherkind/work/griggs-home.webp",
      desktopAlt:
        "Griggs Specialist Hospital home page with a clinical team beside a patient",
      desktopWidth: 1800,
      desktopHeight: 1125,
      mobileSrc: "/assets/otherkind/work/griggs-services-mobile.webp",
      mobileAlt:
        "Medical services listed on a phone, including urology, fertility and surgery",
      mobileWidth: 780,
      mobileHeight: 1688,
      bgClass: "bg-tint",
    },
    contextParagraphs: [
      "Griggs Specialist Hospital offers specialist care in Abijo, on the Lekki-Epe corridor in Lagos. Its services include fertility, nephrology, cardiology, obstetrics and surgery.",
    ],
    opportunityLead:
      "People looking for specialist care are often worried and short of time. They need to find the right department and a way to make contact, without wading through medical language.",
    bandHeading: "Order, reassurance and a direct way to get in touch.",
    deliveredHeading: "What we delivered",
    deliveredItems: ["Information architecture", "Website development"],
    highlights: [
      {
        title: "A patient-first structure",
        description:
          "Specialties are separated clearly, so visitors can go straight to the care they're looking for.",
      },
      {
        title: "Service pages that explain",
        description:
          "Overviews of departments, programmes and pathways, written to be understood.",
      },
      {
        title: "Contact within reach",
        description:
          "Appointments, phone numbers and the hospital's address are easy to find on any device.",
      },
    ],
    gallery: [
      {
        colSpan: 7,
        media: {
          kind: "single",
          src: "/assets/otherkind/work/griggs-services.webp",
          alt: "Medical services section with cards for each specialty",
          width: 1800,
          height: 1125,
          bgClass: "bg-tint",
        },
        caption: "Specialties, laid out for quick scanning.",
      },
      {
        colSpan: 5,
        media: {
          kind: "twin-mobile",
          leftSrc: "/assets/otherkind/work/griggs-mobile.webp",
          leftAlt: "Griggs Specialist Hospital home page on a phone",
          rightSrc: "/assets/otherkind/work/griggs-services-mobile.webp",
          rightAlt: "Specialties on a phone",
          width: 780,
          height: 1688,
          bgClass: "bg-tint",
        },
        aspectOverride: "aspect-[8/7] md:aspect-auto md:h-full",
        caption: "Home and specialties on a phone.",
      },
    ],
    servicesInvolved: [
      {
        href: "/services/ui-ux-product-design",
        label: "UI/UX & Product Design",
      },
      {
        href: "/services/websites-digital-experiences",
        label: "Websites & Digital Experiences",
      },
    ],
    moreWorkSlugs: ["the-bold-reviews", "the-last-page"],
  },
  {
    slug: "the-bold-reviews",
    title: "The Bold Reviews",
    category: "Editorial website",
    metaTitle: "The Bold Reviews: Editorial website",
    metaDescription:
      "Case study: editorial website design, setup and care for The Bold Reviews, an independent consumer review publication.",
    eyebrowLabel: "Editorial platform",
    filterGroup: "internal",
    workCardColSpan: "md:col-span-6",
    workCardAspect: "aspect-[4/3]",
    workCardMedia: {
      kind: "twin-mobile",
      leftSrc: "/assets/otherkind/work/bold-mobile.webp",
      leftAlt:
        "The Bold Reviews home page on a phone with its latest article",
      rightSrc: "/assets/otherkind/work/bold-article-mobile.webp",
      rightAlt: "A product review article open on a phone",
      width: 780,
      height: 1688,
      bgClass: "bg-pine-raised",
    },
    heroSummary:
      "An independent review publication, organised so long guides stay easy to read and easy to find.",
    externalUrl: "https://theboldreviews.com/",
    externalLabel: "Visit the website",
    metadataRows: [
      { label: "Client", value: "The Bold Reviews" },
      { label: "Field", value: "Consumer media and reviews" },
      { label: "Status", value: "Live website" },
    ],
    heroFigureMedia: {
      kind: "twin-mobile",
      leftSrc: "/assets/otherkind/work/bold-mobile.webp",
      leftAlt:
        "The Bold Reviews home page on a phone with its latest article",
      rightSrc: "/assets/otherkind/work/bold-article-mobile.webp",
      rightAlt: "A product review article open on a phone",
      width: 780,
      height: 1688,
      bgClass: "bg-pine-raised",
    },
    contextParagraphs: [
      "The Bold Reviews publishes consumer reviews, wellness articles and product comparisons for people deciding what's worth buying.",
    ],
    opportunityLead:
      "Review sites often bury their own writing under clutter, and readers stop trusting them. This one needed structure across several categories and room for long guides to breathe.",
    bandHeading: "Structure that lets the writing lead.",
    deliveredHeading: "What we delivered",
    deliveredItems: [
      "Editorial website",
      "Category and article layouts",
      "Ongoing maintenance",
    ],
    highlights: [
      {
        title: "A clear publishing setup",
        description:
          "Category layouts and article templates that keep new pieces consistent without extra effort.",
      },
      {
        title: "Reading comes first",
        description:
          "Strong headings, sensible line lengths and a layout that works on a phone.",
      },
      {
        title: "Ongoing care",
        description:
          "Maintenance and support, so the editorial team can concentrate on publishing.",
      },
    ],
    gallery: [
      {
        colSpan: 6,
        media: {
          kind: "single",
          src: "/assets/otherkind/work/bold-home.webp",
          alt: "The Bold Reviews home page with recent articles in a grid",
          width: 1800,
          height: 1125,
          bgClass: "bg-tint",
        },
        caption: "The home page, organised by category.",
      },
      {
        colSpan: 6,
        media: {
          kind: "single",
          src: "/assets/otherkind/work/bold-article.webp",
          alt: "A published review with a large title and product photograph",
          width: 1800,
          height: 1125,
          bgClass: "bg-tint",
        },
        caption: "A published review.",
      },
    ],
    servicesInvolved: [
      {
        href: "/services/websites-digital-experiences",
        label: "Websites & Digital Experiences",
      },
    ],
    moreWorkSlugs: ["the-last-page", "vd-autos"],
  },
  {
    slug: "the-last-page",
    title: "The Last Page",
    category: "Brand identity",
    metaTitle: "The Last Page: Brand identity",
    metaDescription:
      "Case study: brand identity, guidelines and social templates for The Last Page, an intimate community of readers.",
    eyebrowLabel: "Client project",
    filterGroup: "client",
    workCardColSpan: "md:col-span-4",
    workCardAspect: "aspect-[4/3]",
    workCardMedia: {
      kind: "single",
      src: "/assets/otherkind/work/last-page-scene.webp",
      alt: "Three cloth-bound books, an open notebook and a pen on a wooden table in warm light",
      width: 1200,
      height: 896,
      bgClass: "bg-tint",
    },
    heroSummary:
      "An identity for a book community that wanted to feel like a literary journal, not another social club.",
    metadataRows: [
      { label: "Client", value: "The Last Page (TLP)" },
      { label: "Field", value: "Literary community and culture" },
      { label: "Status", value: "Identity and guidelines" },
    ],
    heroFigureMedia: {
      kind: "single",
      src: "/assets/otherkind/work/last-page-scene.webp",
      alt: "Three cloth-bound books, an open notebook and a pen on a wooden table in warm light",
      width: 1200,
      height: 896,
      bgClass: "bg-tint",
    },
    contextParagraphs: [
      "The Last Page is a small, intentional community of readers founded by Purity and Oyinna. Its line says it well: where the book ends, the conversation begins.",
    ],
    opportunityLead:
      "The community's gatherings were thoughtful and intimate, but informal templates and mismatched graphics made it look like any other book club online. It needed an identity with the same care as the conversations.",
    bandHeading: "Print-journal restraint, made for a screen.",
    deliveredHeading: "What we delivered",
    deliveredItems: [
      "Master brand guidelines",
      "Primary and burgundy logos",
      "Monthly book flyer",
      "Instagram and WhatsApp templates",
    ],
    highlights: [
      {
        title: "A disciplined palette",
        description:
          "Deep burgundy, antique gold, warm ivory, midnight black and soft stone. Five colours, no gradients.",
      },
      {
        title: "Editorial typography",
        description:
          "Playfair Display for headings and quotes, Montserrat for everything that supports them.",
      },
      {
        title: "A logo system",
        description:
          "A primary lockup and a reversed version on burgundy, so the mark holds up on light and dark.",
      },
      {
        title: "Announcements worth keeping",
        description:
          "A monthly book flyer and a set of social templates built from the same quiet rules.",
      },
    ],
    gallery: [
      {
        colSpan: 12,
        media: {
          kind: "single",
          src: "/assets/otherkind/work/last-page-logo-burgundy.webp",
          alt: "The Last Page logo in ivory and gold on burgundy, with the line Where the book ends, the conversation begins",
          width: 1024,
          height: 682,
          bgClass: "bg-tint",
        },
        caption: "The reversed logo on burgundy.",
      },
      {
        colSpan: 6,
        media: {
          kind: "framed-contain",
          src: "/assets/otherkind/work/last-page-flyer.webp",
          alt: "November Book of the Month flyer for Rain Can Never Know by Michael Afenfia",
          width: 768,
          height: 1024,
          bgClass: "bg-tint",
          aspectClass: "aspect-[4/5]",
        },
        caption: "The November Book of the Month announcement.",
      },
      {
        colSpan: 6,
        media: {
          kind: "framed-contain",
          src: "/assets/otherkind/work/last-page-logo-white.webp",
          alt: "The Last Page logo in burgundy and gold on white",
          width: 512,
          height: 341,
          bgClass: "bg-tint",
          aspectClass: "aspect-[4/5]",
        },
        caption: "The primary logo on white.",
      },
    ],
    servicesInvolved: [
      {
        href: "/services/brand-strategy-creative",
        label: "Brand Strategy & Creative",
      },
    ],
    moreWorkSlugs: ["vd-autos", "pristine-fashion-closet"],
  },
  {
    slug: "vd-autos",
    title: "VD Autos",
    category: "Brand guidelines and social",
    metaTitle: "VD Autos: Brand guidelines and social",
    metaDescription:
      "Case study: brand guidelines, positioning and social media graphics for VD Autos, an automotive sales and sourcing company.",
    eyebrowLabel: "Client project",
    filterGroup: "client",
    workCardColSpan: "md:col-span-4",
    workCardAspect: "aspect-[4/3]",
    workCardMedia: {
      kind: "single",
      src: "/assets/otherkind/work/vd-autos-logo-navy.webp",
      alt: "VD Autos logo on deep navy",
      width: 1600,
      height: 900,
      bgClass: "bg-pine-raised",
    },
    heroSummary:
      "Brand rules and launch graphics that help a car business look as dependable as it wants to be.",
    metadataRows: [
      { label: "Client", value: "VD Autos (VD Group)" },
      { label: "Field", value: "Automotive sales, sourcing and trade-ins" },
      { label: "Status", value: "Identity and guidelines" },
    ],
    heroFigureMedia: {
      kind: "single",
      src: "/assets/otherkind/work/vd-autos-logo-navy.webp",
      alt: "VD Autos logo on deep navy",
      width: 1600,
      height: 900,
      bgClass: "bg-pine-raised",
    },
    heroFigureCaption:
      "The official VD Autos mark on its approved navy ground.",
    contextParagraphs: [
      "VD Autos, a VD Group company, sells and sources vehicles and handles trade-ins. Its promise is “Driven by trust”.",
    ],
    opportunityLead:
      "Buying a car can feel opaque. VD Autos already had an official mark; what it needed was a system around it, so every listing, service flyer and announcement carried the same authority.",
    bandHeading: "Clear rules, so trust looks consistent.",
    deliveredHeading: "What we delivered",
    deliveredItems: [
      "Master brand guidelines",
      "Logo usage rules",
      "Social media graphics",
    ],
    highlights: [
      {
        title: "A master brand guide",
        description:
          "Positioning, logo rules, colour and type in one place, with the official mark preserved exactly.",
      },
      {
        title: "A confident, plain voice",
        description:
          "Direct language about mileage, inspection and handover, without the usual hype.",
      },
      {
        title: "Launch and social graphics",
        description:
          "Templates for service announcements, listings and buyer advice. The planned Vehicle Verification service is marked “Coming soon” until it's live.",
      },
    ],
    gallery: [
      {
        colSpan: 12,
        media: {
          kind: "framed-contain",
          src: "/assets/otherkind/work/vd-autos-announcement.webp",
          alt: "VD Autos service announcement graphic",
          width: 1024,
          height: 1024,
          bgClass: "bg-pine-raised",
          aspectClass: "aspect-[4/3] md:aspect-[16/9]",
        },
        caption: "Service announcement, with verification marked as coming soon.",
      },
    ],
    servicesInvolved: [
      {
        href: "/services/brand-strategy-creative",
        label: "Brand Strategy & Creative",
      },
    ],
    moreWorkSlugs: ["pristine-fashion-closet", "evently-ai"],
  },
  {
    slug: "pristine-fashion-closet",
    title: "Pristine Fashion Closet",
    category: "E-commerce website",
    metaTitle: "Pristine Fashion Closet: E-commerce website",
    metaDescription:
      "Case study: the Pristine Fashion Closet online store, built by Otherkind Technologies for a contemporary menswear shop in Lekki, Lagos.",
    eyebrowLabel: "Client project",
    filterGroup: "client",
    workCardColSpan: "md:col-span-4",
    workCardAspect: "aspect-[4/3] md:aspect-[3/4]",
    workCardMedia: {
      kind: "single-phone",
      src: "/assets/otherkind/work/pristine-shop-mobile.webp",
      alt: "Pristine Fashion Closet shop page on a phone, showing category and brand filters above products",
      width: 780,
      height: 1688,
      bgClass: "bg-tint",
    },
    moreWorkMedia: {
      kind: "desktop-mobile",
      desktopSrc: "/assets/otherkind/work/pristine-home.webp",
      desktopAlt:
        "Pristine Fashion Closet home page with the heading Want to see more? over a photograph of clothing and footwear",
      desktopWidth: 1800,
      desktopHeight: 1125,
      mobileSrc: "/assets/otherkind/work/pristine-shop-mobile.webp",
      mobileAlt:
        "Pristine Fashion Closet shop page on a phone, showing category and brand filters above products",
      mobileWidth: 780,
      mobileHeight: 1688,
      bgClass: "bg-tint",
    },
    heroSummary:
      "An online store for a Lekki menswear shop, where every piece can be browsed, bought or asked about.",
    externalUrl: "https://pristinefashioncloset.com/",
    externalLabel: "Visit the website",
    metadataRows: [
      { label: "Client", value: "Pristine Fashion Closet" },
      { label: "Field", value: "Menswear, footwear and accessories" },
      { label: "Status", value: "Live website" },
    ],
    heroFigureMedia: {
      kind: "desktop-mobile",
      desktopSrc: "/assets/otherkind/work/pristine-home.webp",
      desktopAlt:
        "Pristine Fashion Closet home page with the heading Want to see more? over a photograph of clothing and footwear",
      desktopWidth: 1800,
      desktopHeight: 1125,
      mobileSrc: "/assets/otherkind/work/pristine-shop-mobile.webp",
      mobileAlt:
        "Pristine Fashion Closet shop page on a phone, showing category and brand filters above products",
      mobileWidth: 780,
      mobileHeight: 1688,
      bgClass: "bg-tint",
    },
    contextParagraphs: [
      "Pristine Fashion Closet sells contemporary menswear, footwear and accessories from its store in Lekki, Lagos, and delivers across Nigeria. The business has been running since 2017.",
    ],
    opportunityLead:
      "Some shoppers know exactly what they want. Others need sizing advice, a price on request or a closer look before they decide. An online store has to serve both, and still point people to the shop in Lekki.",
    bandHeading:
      "We built the website. Here's what shoppers find on it.",
    deliveredHeading: "What we delivered",
    deliveredItems: ["Website build", "Online store"],
    highlights: [
      {
        title: "A catalogue that's easy to narrow",
        description:
          "Shoppers can browse by category, brand, collection or size, or search for something specific.",
      },
      {
        title: "Shop the complete look",
        description:
          "Curated outfits with numbered pieces, so each item can be inspected, bought or enquired about in place.",
      },
      {
        title: "A conversation when it's needed",
        description:
          "WhatsApp enquiries sit beside the buy button for sizing, private orders and price-on-request pieces.",
      },
      {
        title: "A link to the real shop",
        description:
          "Store location, directions, pickup and delivery estimates are part of the journey, not hidden in a footer.",
      },
    ],
    gallery: [
      {
        colSpan: 7,
        media: {
          kind: "single",
          src: "/assets/otherkind/work/pristine-shop.webp",
          alt: "Shop page with filters for brand, category, collection and size beside a grid of products",
          width: 1800,
          height: 1125,
          bgClass: "bg-tint",
        },
        caption: "The shop page, with filters that stay beside the products.",
      },
      {
        colSpan: 5,
        media: {
          kind: "twin-mobile",
          leftSrc: "/assets/otherkind/work/pristine-mobile.webp",
          leftAlt: "Pristine Fashion Closet home page on a phone",
          rightSrc: "/assets/otherkind/work/pristine-shop-mobile.webp",
          rightAlt: "Product listing on a phone with quick buy links",
          width: 780,
          height: 1688,
          bgClass: "bg-pine-raised",
        },
        aspectOverride: "aspect-[8/7] md:aspect-auto md:h-full",
        caption: "Home and shop on a phone.",
      },
    ],
    servicesInvolved: [
      {
        href: "/services/websites-digital-experiences",
        label: "Websites & Digital Experiences",
      },
    ],
    moreWorkSlugs: ["evently-ai", "breed-perfumes"],
  },
];

export function getWorkCaseStudy(slug: string): WorkCaseStudy | undefined {
  return WORK_CASE_STUDIES.find((p) => p.slug === slug);
}
