export interface RelatedWorkProject {
  slug: string;
  href: string;
  title: string;
  category: string;
  ongoing?: boolean;
  wideOnSingle?: boolean;
  media:
    | {
        kind: "single";
        src: string;
        alt: string;
        width: number;
        height: number;
        bgClass: string;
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
      };
}

export interface ServiceDiscipline {
  slug: string;
  number: "01" | "02" | "03" | "04" | "05" | "06";
  eyebrow: string;
  title: string;
  metaDescription: string;
  heroSummary: string;
  indexDescription: string;
  indexTags: string[];
  indexCtaLabel: string;
  indexTheme: "light" | "pine";
  image: string;
  imageAlt: string;
  bandHeadline: string;
  problemLead: string;
  problemBody: string;
  whyMatters: string;
  capabilities: string[];
  outcomes: {
    title: string;
    description: string;
  }[];
  approach: {
    number: "01" | "02" | "03";
    title: "Think" | "Create" | "Deliver";
    description: string;
  }[];
  relatedHeading: string;
  relatedWork: RelatedWorkProject[];
  nextServiceSlug: string;
  nextServiceTitle: string;
}

const WORK_PROJECTS: Record<string, RelatedWorkProject> = {
  "vd-autos": {
    slug: "vd-autos",
    href: "/work/vd-autos",
    title: "VD Autos",
    category: "Brand guidelines and social",
    media: {
      kind: "single",
      src: "/assets/otherkind/work/vd-autos-logo-navy.webp",
      alt: "VD Autos logo on deep navy",
      width: 1600,
      height: 900,
      bgClass: "bg-pine-raised",
    },
  },
  "the-last-page": {
    slug: "the-last-page",
    href: "/work/the-last-page",
    title: "The Last Page",
    category: "Brand identity",
    media: {
      kind: "single",
      src: "/assets/otherkind/work/last-page-scene.webp",
      alt: "Three cloth-bound books, an open notebook and a pen on a wooden table in warm light",
      width: 1200,
      height: 896,
      bgClass: "bg-tint",
    },
  },
  "evently-ai": {
    slug: "evently-ai",
    href: "/work/evently-ai",
    title: "Evently AI",
    category: "Digital product",
    ongoing: true,
    media: {
      kind: "single",
      src: "/assets/otherkind/work/evently-laptop.webp",
      alt: "Evently AI open on a laptop, with the heading Your Story, Beautifully Told",
      width: 2064,
      height: 1152,
      bgClass: "bg-pine-raised",
    },
  },
  "griggs-specialist-hospital": {
    slug: "griggs-specialist-hospital",
    href: "/work/griggs-specialist-hospital",
    title: "Griggs Specialist Hospital",
    category: "Healthcare website",
    media: {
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
  },
  "pristine-fashion-closet": {
    slug: "pristine-fashion-closet",
    href: "/work/pristine-fashion-closet",
    title: "Pristine Fashion Closet",
    category: "E-commerce website",
    media: {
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
  },
  "breed-perfumes": {
    slug: "breed-perfumes",
    href: "/work/breed-perfumes",
    title: "Breed Perfumes",
    category: "E-commerce website",
    media: {
      kind: "single",
      src: "/assets/otherkind/work/breed-bottle.webp",
      alt: "A square amber Breed eau de parfum bottle with a brass cap on a block of stone",
      width: 1200,
      height: 896,
      bgClass: "bg-tint",
    },
  },
  "the-bold-reviews": {
    slug: "the-bold-reviews",
    href: "/work/the-bold-reviews",
    title: "The Bold Reviews",
    category: "Editorial website",
    media: {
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
  },
};

export const SERVICES_DATA: ServiceDiscipline[] = [
  {
    slug: "brand-strategy-creative",
    number: "01",
    eyebrow: "Strategy & Identity",
    title: "Brand Strategy & Creative",
    metaDescription:
      "Brand strategy, naming, visual identity, packaging, guidelines and campaigns that give your business one clear, recognisable character.",
    heroSummary:
      "Decide what your business stands for, then give it a name, a look and a voice people can recognise.",
    indexDescription:
      "When a business outgrows its early visual presence or struggles to articulate what sets it apart, we build cohesive brand foundations that earn trust and recognition.",
    indexTags: [
      "Brand strategy",
      "Naming",
      "Visual identity",
      "Graphic design",
      "Packaging",
      "Brand guidelines",
      "Creative campaigns",
      "Product presentation",
    ],
    indexCtaLabel: "Discuss a brand project",
    indexTheme: "light",
    image: "/assets/otherkind/services/service-brand.webp",
    imageAlt:
      "Embossed paper samples, a brass compass and a fountain pen on a dark wooden table",
    bandHeadline: "Know what you stand for. Then make it unmistakable.",
    problemLead:
      "Most brands don't suffer from a lack of design. They suffer from a lack of decision. The logo says one thing, the packaging another, and the sales deck something else again.",
    problemBody:
      "When nobody has settled what the business stands for, every new item becomes a fresh debate, and customers are left to work out who you are on their own.",
    whyMatters:
      "A clear brand makes everything after it easier. Teams stop guessing, launches move faster, and people start to recognise you before they read your name.",
    capabilities: [
      "Brand strategy",
      "Naming",
      "Visual identity",
      "Graphic design",
      "Packaging",
      "Brand guidelines",
      "Creative campaigns",
      "Product presentation",
    ],
    outcomes: [
      {
        title: "A position you can say out loud",
        description:
          "Who you're for, what you do differently and why it matters, in language your whole team can use.",
      },
      {
        title: "An identity built to be used",
        description:
          "Marks, type, colour and layout that hold together on a label, a screen and a storefront.",
      },
      {
        title: "Guidelines people will follow",
        description:
          "Practical rules and ready-made templates, so the brand stays intact after we hand it over.",
      },
    ],
    approach: [
      {
        number: "01",
        title: "Think",
        description:
          "We learn the business, its audience and its market, and agree the idea the brand should be built around.",
      },
      {
        number: "02",
        title: "Create",
        description:
          "We explore directions, choose one together and develop it into a complete visual and verbal system.",
      },
      {
        number: "03",
        title: "Deliver",
        description:
          "We prepare final artwork, guidelines and launch material, and check them in the places they'll really appear.",
      },
    ],
    relatedHeading: "Related work",
    relatedWork: [
      WORK_PROJECTS["vd-autos"],
      WORK_PROJECTS["the-last-page"],
    ],
    nextServiceSlug: "ui-ux-product-design",
    nextServiceTitle: "UI/UX & Product Design",
  },
  {
    slug: "ui-ux-product-design",
    number: "02",
    eyebrow: "Product Experience",
    title: "UI/UX & Product Design",
    metaDescription:
      "User research, product strategy, journeys, wireframes, interface design and design systems for digital products that make sense the first time.",
    heroSummary:
      "Understand what people are trying to do, then design the shortest, clearest way for them to do it.",
    indexDescription:
      "Complex workflows lose users when interfaces are treated as afterthoughts. We research user behaviour, structure clear journeys and craft design systems built for real-world adoption.",
    indexTags: [
      "User research",
      "Product strategy",
      "User journeys",
      "Wireframes",
      "Interface design",
      "Design systems",
      "Product experience",
    ],
    indexCtaLabel: "Discuss a product",
    indexTheme: "pine",
    image: "/assets/otherkind/services/service-product-design.webp",
    imageAlt:
      "A tablet showing interface wireframes on a stone table in sunlight",
    bandHeadline: "Products that make sense the first time.",
    problemLead:
      "Products rarely fail because they lack features. They fail because people can't find them, don't trust them or give up halfway.",
    problemBody:
      "Teams close to a product stop seeing its rough edges. What feels obvious in a meeting can be bewildering to someone opening it for the first time.",
    whyMatters:
      "Design decisions are cheapest before anything is built. Working out the journey first saves rework, shortens development and gives people a reason to come back.",
    capabilities: [
      "User research",
      "Product strategy",
      "User journeys",
      "Wireframes",
      "Interface design",
      "Design systems",
      "Product experience",
    ],
    outcomes: [
      {
        title: "Clarity about the user",
        description:
          "A shared picture of who the product serves, what they need and where they get stuck today.",
      },
      {
        title: "Journeys you can test early",
        description:
          "Wireframes and interactive prototypes you can click through before committing to a build.",
      },
      {
        title: "A system, not just screens",
        description:
          "Reusable components and rules that keep the product consistent as it grows.",
      },
    ],
    approach: [
      {
        number: "01",
        title: "Think",
        description:
          "We look at the goal, the people and the context, and map the journeys that matter most.",
      },
      {
        number: "02",
        title: "Create",
        description:
          "We move from structure to interface, testing assumptions with prototypes along the way.",
      },
      {
        number: "03",
        title: "Deliver",
        description:
          "We document components, states and edge cases, and stay with the engineers while they build.",
      },
    ],
    relatedHeading: "Related work",
    relatedWork: [
      WORK_PROJECTS["evently-ai"],
      WORK_PROJECTS["griggs-specialist-hospital"],
    ],
    nextServiceSlug: "websites-digital-experiences",
    nextServiceTitle: "Websites & Digital Experiences",
  },
  {
    slug: "websites-digital-experiences",
    number: "03",
    eyebrow: "Web Architecture",
    title: "Websites & Digital Experiences",
    metaDescription:
      "Business websites, portfolios, personal brand sites, custom development and e-commerce storefronts, designed and built with care.",
    heroSummary:
      "Websites and storefronts that explain you well, work everywhere and give visitors a clear next step.",
    indexDescription:
      "Your website is often the first proof of your standards. We design and engineer custom web experiences, editorial platforms and digital storefronts that turn curiosity into confidence.",
    indexTags: [
      "Business websites",
      "Personal brand websites",
      "Portfolios",
      "Custom website development",
      "E-commerce",
      "Digital storefronts",
    ],
    indexCtaLabel: "Discuss a website",
    indexTheme: "light",
    image: "/assets/otherkind/services/service-websites.webp",
    imageAlt:
      "A desktop screen showing a black and white website in a calm studio",
    bandHeadline: "A website should do more than exist.",
    problemLead:
      "For many customers, your website is the first real meeting with your business. Too often it's slow, vague or a few years behind the company it represents.",
    problemBody:
      "A site that looks fine but doesn't answer questions, build trust or lead anywhere is quietly costing you conversations.",
    whyMatters:
      "A good website works while you're doing something else. It explains, reassures and sells, and it gives every other effort, from a referral to a campaign, somewhere worth landing.",
    capabilities: [
      "Business websites",
      "Personal brand websites",
      "Portfolios",
      "Custom website development",
      "E-commerce",
      "Digital storefronts",
    ],
    outcomes: [
      {
        title: "Structure before style",
        description:
          "Pages and journeys planned around what your visitors need to know and do.",
      },
      {
        title: "Design made for you",
        description:
          "A considered look that belongs to your brand, on phones as much as on desktops.",
      },
      {
        title: "Solid foundations",
        description:
          "Fast pages, sound accessibility and search basics, and content your team can keep up to date.",
      },
    ],
    approach: [
      {
        number: "01",
        title: "Think",
        description:
          "We clarify what the site must achieve, who it's for and what they need to see.",
      },
      {
        number: "02",
        title: "Create",
        description:
          "We design and build together, so ideas are tested in the browser and not just in a mock-up.",
      },
      {
        number: "03",
        title: "Deliver",
        description:
          "We check it across devices, launch with care and leave you able to run it.",
      },
    ],
    relatedHeading: "Related work",
    relatedWork: [
      WORK_PROJECTS["pristine-fashion-closet"],
      WORK_PROJECTS["breed-perfumes"],
      WORK_PROJECTS["griggs-specialist-hospital"],
      WORK_PROJECTS["the-bold-reviews"],
    ],
    nextServiceSlug: "software-product-development",
    nextServiceTitle: "Software & Product Development",
  },
  {
    slug: "software-product-development",
    number: "04",
    eyebrow: "Engineering",
    title: "Software & Product Development",
    metaDescription:
      "Web and mobile applications, SaaS products, custom software and business platforms, from first scope to dependable release.",
    heroSummary:
      "Web apps, mobile apps and business platforms, built around the way your organisation really works.",
    indexDescription:
      "Web applications, mobile applications, SaaS products, custom software and business platforms engineered for reliability.",
    indexTags: [],
    indexCtaLabel: "Start a software brief",
    indexTheme: "light",
    image: "/assets/otherkind/services/service-software.webp",
    imageAlt:
      "A wall of framed glass panels, each one part of a larger grid",
    bandHeadline:
      "Software shaped around the work, not the other way round.",
    problemLead:
      "Businesses outgrow their tools. Spreadsheets multiply, information lives in three places, and people build workarounds for software that was never meant for them.",
    problemBody:
      "New product ideas face a different trap: months of building before anyone finds out whether the idea holds.",
    whyMatters:
      "The right software removes friction every single day. The right first version of a product tells you what to build next.",
    capabilities: [
      "Web applications",
      "Mobile applications",
      "SaaS products",
      "Custom software",
      "Business platforms",
    ],
    outcomes: [
      {
        title: "A scope you can trust",
        description:
          "What we'll build first, what can wait, and the reasoning behind both.",
      },
      {
        title: "Working software, early",
        description:
          "Regular releases you can use and respond to, instead of one reveal at the end.",
      },
      {
        title: "Room to grow",
        description:
          "Clear structure and documentation, so the product can change as your business does.",
      },
    ],
    approach: [
      {
        number: "01",
        title: "Think",
        description:
          "We study how things work now, define the problem and agree what a successful first release looks like.",
      },
      {
        number: "02",
        title: "Create",
        description:
          "We design and engineer in short cycles, with something real to review in each one.",
      },
      {
        number: "03",
        title: "Deliver",
        description:
          "We test, release and support the product, then plan the next step from what we've learned.",
      },
    ],
    relatedHeading: "Related work",
    relatedWork: [
      WORK_PROJECTS["evently-ai"],
      WORK_PROJECTS["breed-perfumes"],
    ],
    nextServiceSlug: "ai-automation-intelligent-systems",
    nextServiceTitle: "AI Automation & Intelligent Systems",
  },
  {
    slug: "ai-automation-intelligent-systems",
    number: "05",
    eyebrow: "Intelligent Systems",
    title: "AI Automation & Intelligent Systems",
    metaDescription:
      "AI-powered workflows, process automation, assistants and agents, and system integrations that take repetitive work off your team.",
    heroSummary:
      "Take repetitive work off people's desks and connect the tools you already use, with people still in charge.",
    indexDescription:
      "AI-powered business workflows, business process automation, AI assistants and agents, system integrations and intelligent operational tools.",
    indexTags: [],
    indexCtaLabel: "Discuss an automation",
    indexTheme: "pine",
    image: "/assets/otherkind/services/service-ai.webp",
    imageAlt: "A faceted green crystal scattering light across a dark table",
    bandHeadline: "Let systems handle the routine. Keep people on the rest.",
    problemLead:
      "Good people lose hours to copying, chasing, sorting and re-typing. The work matters, but it doesn't need their judgement.",
    problemBody:
      "Meanwhile, AI is everywhere and hard to place. It's easy to buy a tool and much harder to know where it helps.",
    whyMatters:
      "Used with care, automation gives time back and makes everyday work more consistent. The value comes from choosing the right task, not the newest technology.",
    capabilities: [
      "AI-powered business workflows",
      "Process automation",
      "AI assistants and agents",
      "System integrations",
      "Connected tools",
      "Intelligent operational systems",
    ],
    outcomes: [
      {
        title: "An honest starting point",
        description:
          "A view of where automation would help, and where it wouldn't be worth it.",
      },
      {
        title: "Tools that talk to each other",
        description:
          "Connections between the systems you already rely on, so information moves on its own.",
      },
      {
        title: "People in control",
        description:
          "Clear limits, sensible checks and a person to step in where judgement counts.",
      },
    ],
    approach: [
      {
        number: "01",
        title: "Think",
        description:
          "We follow the work as it happens today and pick the steps most worth improving.",
      },
      {
        number: "02",
        title: "Create",
        description:
          "We build a small, useful version first and test it on real tasks with the people who do them.",
      },
      {
        number: "03",
        title: "Deliver",
        description:
          "We put it into daily use, watch how it performs and extend it once it has earned its place.",
      },
    ],
    relatedHeading: "Where we've put it to work",
    relatedWork: [
      {
        ...WORK_PROJECTS["evently-ai"],
        wideOnSingle: true,
      },
    ],
    nextServiceSlug: "digital-consulting-quality-assurance",
    nextServiceTitle: "Digital Consulting & Quality Assurance",
  },
  {
    slug: "digital-consulting-quality-assurance",
    number: "06",
    eyebrow: "Advice & Assurance",
    title: "Digital Consulting & Quality Assurance",
    metaDescription:
      "Technology consulting, product advisory, technical planning, software testing and quality assurance for confident digital decisions.",
    heroSummary:
      "A clear second opinion before you commit, and careful testing before your customers find the problems.",
    indexDescription:
      "Technology consulting, product advisory, technical planning, software testing, quality assurance and digital transformation guidance.",
    indexTags: [],
    indexCtaLabel: "Book an advisory call",
    indexTheme: "light",
    image: "/assets/otherkind/services/service-consulting.webp",
    imageAlt:
      "Two people working through printed plans together at a wooden table",
    bandHeadline: "Better decisions before. Fewer surprises after.",
    problemLead:
      "Technology decisions are expensive to reverse. They're often made under pressure, with advice from someone who also happens to be selling the answer.",
    problemBody:
      "At the other end, products go live with faults that could have been caught, and customers become the testers.",
    whyMatters:
      "A little independent thinking at the right moment protects the budget, the timeline and your reputation.",
    capabilities: [
      "Technology consulting",
      "Product advisory",
      "Technical planning",
      "Software testing",
      "Quality assurance",
      "Digital transformation guidance",
    ],
    outcomes: [
      {
        title: "Plain-language advice",
        description:
          "Options, trade-offs and a recommendation you can explain to the rest of the business.",
      },
      {
        title: "A plan that survives contact",
        description:
          "Technical scope and a roadmap in an order that makes sense.",
      },
      {
        title: "Testing with intent",
        description:
          "Structured checks across devices and journeys, with findings your team can act on.",
      },
    ],
    approach: [
      {
        number: "01",
        title: "Think",
        description:
          "We review where you are, what you want to change and what might get in the way.",
      },
      {
        number: "02",
        title: "Create",
        description:
          "We set out the plan: priorities, scope, risks and how quality will be measured.",
      },
      {
        number: "03",
        title: "Deliver",
        description:
          "We guide the work or test it, report clearly and stay until the open questions are closed.",
      },
    ],
    relatedHeading: "Related work",
    relatedWork: [],
    nextServiceSlug: "brand-strategy-creative",
    nextServiceTitle: "Brand Strategy & Creative",
  },
];

export function getServiceBySlug(slug: string): ServiceDiscipline | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
