/** Process, principles and founder background used across Home and About. */

export const processSteps = [
  {
    id: "discovery",
    index: "01",
    title: "Discovery and requirements",
    summary: "We learn how your business works, what's going wrong and what a good result looks like.",
    activities: ["A call with the people who own the problem", "A look at your current tools, data and process"],
    output: "Written requirements you've agreed.",
  },
  {
    id: "planning",
    index: "02",
    title: "Planning and technical approach",
    summary: "We recommend what to build first, how it will work, and agree scope, price and timeline.",
    activities: ["What to build now, and what can wait", "Technology choices explained in plain terms"],
    output: "A fixed scope, price and timeline.",
  },
  {
    id: "development",
    index: "03",
    title: "Development and regular feedback",
    summary: "We build in small steps and show you working software regularly, so you can steer early.",
    activities: ["Demos you can click through", "Short written updates on progress and decisions"],
    output: "Working software you can review.",
  },
  {
    id: "testing",
    index: "04",
    title: "Testing and quality assurance",
    summary: "We check it against what we agreed, with automated tests and real-world scenarios.",
    activities: ["Automated tests on key features", "Security and access checks"],
    output: "A tested release, ready to go live.",
  },
  {
    id: "deployment",
    index: "05",
    title: "Deployment and handover",
    summary: "We launch it in your accounts and hand over the code, documentation and access.",
    activities: ["Launch in your cloud or hosting accounts", "Documentation your team can actually use"],
    output: "A live system you control.",
  },
  {
    id: "support",
    index: "06",
    title: "Ongoing support, where agreed",
    summary: "If you want it, we stay on for fixes, updates and new features on agreed terms.",
    activities: ["Maintenance and monitoring", "Improvements as your needs change"],
    output: "Support on terms you choose.",
  },
] as const;

/**
 * How we work with clients. These are commitments the founder must be able to
 * honour: review them before publishing, and keep them in step with the
 * project agreement. No certifications are claimed.
 */
export const commitments = [
  {
    id: "confidentiality",
    title: "Confidentiality",
    summary: "What you share with us stays between us.",
    points: [
      "Your information is used only for your project.",
      "We'll sign a mutual NDA before you share anything sensitive, if you'd like one.",
    ],
  },
  {
    id: "ownership",
    title: "Source code ownership",
    summary: "You own the custom work you pay for.",
    points: [
      "Custom code, designs and documentation are yours once paid for, as set out in the project agreement.",
      "Open-source libraries, third-party services and any reusable components we bring keep their own licences. We'll list them.",
    ],
  },
  {
    id: "lock-in",
    title: "No artificial lock-in",
    summary: "Another team should be able to pick up where we left off.",
    points: [
      "Source code access, documentation and a proper handover.",
      "No unnecessary proprietary tools. Any third-party service or hosting you'll depend on is explained up front.",
    ],
  },
  {
    id: "privacy",
    title: "Data privacy",
    summary: "Your data is used for your project and nothing else.",
    points: [
      "We never sell client data or use your confidential data to train public AI models.",
      "We tell you which AI, cloud and third-party providers will process your data, and limit access to the people who need it.",
    ],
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
      "Every project opens with a short discovery stage where we agree what to build first, and the price, in writing.",
    evidenceHref: "/services/custom-software-development#approach",
  },
  {
    title: "You'll see it working early",
    statement: "You get something you can click and try at every stage, not one big reveal at the end.",
    evidence:
      "Each stage of our process ends with something you can review, so you can change direction before it gets expensive.",
    evidenceHref: "/services/custom-software-development#approach",
  },
  {
    title: "We'll tell you when AI is the wrong tool",
    statement: "Sometimes a simple rule does the job better and cheaper. We'll use whichever works best for you.",
    evidence:
      "In Candor, plain rules filtered out 27% of job postings before any AI was used, at no AI cost.",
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
    body: "Who can see and change what, and how customer data is kept apart, gets decided at the start. It's much harder to patch on later, and our compliance specialist reviews the design with the engineers.",
  },
  {
    title: "AI you can check",
    body: "Confidence scores and proper testing, so you know when an AI answer can be trusted. A good demo isn't enough.",
  },
] as const;

/**
 * The founder, without employment history: the site doesn't name employers.
 * Facts must stay verifiable from the projects on this site.
 */
export const founderBackground = {
  summary:
    "I'm a software engineer specialising in AI-powered applications, backend engineering and custom software. I founded Code Velocity to help businesses adopt AI and technology securely, and to solve practical problems through thoughtful engineering.",
  /** Approximately four years of professional software engineering experience. Do not round up. */
  yearsExperience: "4",
  education: "BS Software Engineering, Punjab University College of Information Technology (PUCIT)",
} as const;

/**
 * The two areas of expertise behind Code Velocity. The specialist is shown by
 * role only: add a name, photo and specific certificates here once the person
 * has approved them. Do not invent any of those details.
 */
export const teamExpertise = {
  founder: {
    role: "Founder: AI & Software Engineering",
    experience: "About four years of professional software engineering experience",
    areas: [
      "Python and backend engineering",
      "Django, Flask and FastAPI",
      "React and Next.js",
      "Generative AI and LLM applications",
      "RAG architectures",
      "AI agents and multi-agent systems",
      "Vector databases and retrieval systems",
      "API architecture and microservices",
      "Enterprise AI application development",
    ],
  },
  specialist: {
    /** Our security and compliance team lead. */
    role: "Information Security Consultant & GRC Specialist",
    /** The team lead's own stated experience: "3+ years". Do not round up. */
    yearsExperience: "3+",
    experience: "Leads our cybersecurity and compliance team, with 3+ years of experience",
    summary:
      "Delivers SOC 2 Type II implementation, ISO 27001 compliance programs, PCI DSS readiness assessments and third-party risk management across SaaS, fintech and cloud-native environments. Has built security and compliance programs from the ground up, owned audit readiness end to end and supported enterprise audit cycles.",
    /** Frameworks the team lead has supported audit cycles and programs for. */
    leadExperience: ["SOC 1", "SOC 2", "ISO 27001", "ISO 27017", "ISO 27701", "ISO 22301", "CSA STAR", "GDPR", "CCPA", "PCI DSS"],
    qualifications: "Holds individual professional certifications, listed below.",
    /** Individual certifications, as shown on the holder's public profile. Not company certifications. */
    credentials: [
      { title: "ISO 27001 Lead Auditor (Information Security Certification)", issuer: "Exemplar Global, Inc.", issued: "June 2026" },
      { title: "AWS Partner: Accreditation (Technical)", issuer: "Amazon Web Services (AWS)", issued: "February 2023" },
    ] as { title: string; issuer: string; issued?: string }[],
    /** Name and photo supplied by the owner. CONTENT PLACEHOLDER: add a short biography when ready (leave empty to hide). */
    profile: { name: "Zakariya Shahid", photo: "/team/zakariya-shahid-square.webp", biography: "" },
    /** CONTENT PLACEHOLDER: add more certificates for other team members here once confirmed. */
    areas: [
      "SAMA CSF",
      "NCA ECC",
      "PDPL",
      "GDPR",
      "HIPAA",
      "SAMA Microfinance Licensing",
      "ISO 27001",
      "ISO 22301",
      "ISO 27701",
      "ISO 27018",
      "ISO 27017",
      "SOC 2",
      "SOC 1",
      "PCI DSS",
      "CSA STAR",
    ],
  },
  /** Shown wherever the specialist's expertise is listed. */
  credentialsNote:
    "These are the specialist's individual qualifications and areas of experience. They are not certifications held by Code Velocity, which is a consultancy and not a certification or audit body.",
} as const;
