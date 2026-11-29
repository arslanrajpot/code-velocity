/** Process, principles and founder background used across Home and About. */

export const processSteps = [
  {
    id: "discover",
    index: "01",
    title: "Discover",
    summary: "We learn how your business runs, what's going wrong and what a good result looks like.",
    activities: [
      "Conversations with the people who own the problem",
      "Review of existing systems, data and constraints",
      "Agreement on what success looks like",
    ],
    output: "A shared understanding of the problem and a prioritised scope.",
  },
  {
    id: "design",
    index: "02",
    title: "Design",
    summary: "We plan what to build, how it will look and in what order, and agree it with you.",
    activities: [
      "System architecture, data model and integrations",
      "User flows and interface direction",
      "Milestones sequenced to deliver value early",
    ],
    output: "An architecture and plan you can review before code is written.",
  },
  {
    id: "develop",
    index: "03",
    title: "Develop",
    summary: "We build it in small steps, so you can try each piece as it's ready.",
    activities: [
      "Iterative builds you can see and try along the way",
      "Code review and automated checks on every change",
      "Regular updates on progress, risks and decisions",
    ],
    output: "Working software, delivered in reviewable increments.",
  },
  {
    id: "deliver",
    index: "04",
    title: "Deliver",
    summary: "We test it, launch it, write down how it works and stay on hand while it settles in.",
    activities: [
      "Testing against the agreed success criteria",
      "Production deployment and handover",
      "Documentation your team can actually use",
    ],
    output: "A live, documented system, and support while it settles in.",
  },
] as const;

/**
 * Each principle is paired with evidence from verified work, so the claim is
 * grounded in something that actually happened.
 */
export const principles = [
  {
    title: "You'll know the price before we start",
    statement: "Scope, cost and timeline are agreed with you before any work begins.",
    evidence:
      "Every project opens with a short discovery stage where we decide what to build first and, just as important, what to leave out.",
    evidenceHref: "/about#working-together",
  },
  {
    title: "You'll see it working early",
    statement: "You get something you can click and try at every stage, not one big reveal at the end.",
    evidence:
      "Each stage of our process ends with something you can review, so you can change direction before it gets expensive.",
    evidenceHref: "/about#working-together",
  },
  {
    title: "We'll tell you when AI is the wrong tool",
    statement: "Sometimes a simple rule does the job better and cheaper. We'll use whichever works best for you.",
    evidence:
      "In Candor, plain rules sorted out 27% of the incoming work before any AI was used, at no AI cost.",
    evidenceHref: "/work/candor",
  },
  {
    title: "Built to keep working after launch",
    statement: "Logins, payments and customer data are planned properly from day one, so what you launch can grow.",
    evidence:
      "ReviewPulse's billing stays correct when a customer upgrades, misses a payment or cancels.",
    evidenceHref: "/work/reviewpulse",
  },
] as const;

export const engineeringPrinciples = [
  {
    title: "One team, start to finish",
    body: "The same people plan, build and launch your system, so nothing gets lost in a hand-off.",
  },
  {
    title: "Fast for your users, always",
    body: "Heavy behind-the-scenes work is kept apart from what your customers use, so the app stays quick even when it's busy.",
  },
  {
    title: "Security from day one",
    body: "Who can see and change what, and how customer data is kept apart, gets decided at the start. It's much harder to patch on later.",
  },
  {
    title: "AI you can check",
    body: "Confidence scores and proper testing, so you know when an AI answer can be trusted. A good demo isn't enough.",
  },
] as const;

/** The founder's verified background, from the published portfolio. */
export const founderBackground = {
  summary:
    "Code Velocity's engineering foundation comes from its founder, Arslan Arshad, a senior engineer with more than six years of experience building software that real businesses run on, from customer platforms and subscription products to AI research tools and assistants.",
  facts: [
    { value: "6+", label: "Years building software businesses run on" },
    { value: "3", label: "Engineering teams, from contributor to technical lead" },
    { value: "4", label: "Connected systems led on one live sports platform" },
  ],
  roles: [
    {
      period: "Dec 2024 – Present",
      org: "Kinetic Intelligence",
      place: "Remote · Dubai, UAE",
      role: "Senior Software Engineer, Backend & AI Architecture",
      note: "Leads the engineering behind an athlete training platform: four connected systems sharing one login, plus its AI coaching feature.",
    },
    {
      period: "Jan 2023 – Dec 2024",
      org: "Inovaqo",
      place: "Lahore, Pakistan",
      role: "Full-Stack Software Engineer, AI & Data Systems",
      note: "Built an AI market research platform used by enterprise clients, AI assistants that answer from company data, and subscription products with payments, bank verification and messaging.",
    },
    {
      period: "Nov 2019 – Dec 2022",
      org: "CodingCops",
      place: "Lahore, Pakistan",
      role: "Software Engineer",
      note: "Built and shipped web and mobile apps for e-commerce, subscription and marketplace businesses.",
    },
  ],
  education: "BS Software Engineering, Punjab University College of Information Technology (PUCIT)",
} as const;
