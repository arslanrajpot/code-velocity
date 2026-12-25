/**
 * The four service divisions. Everything on the division pages, the home page
 * cards, the navigation and the contact form presets comes from here.
 *
 * Wording rules (see docs/positioning-update.md):
 * - We are a consultancy, not a certification body or an audit firm. Never say
 *   Code Velocity is "certified", "compliant with" or "accredited" under any
 *   standard. Say readiness, implementation support, gap assessment, control
 *   mapping, governance advisory, documentation and audit preparation.
 * - AI security is assessment, design review and remediation guidance. It is not
 *   independent red teaming or advanced penetration testing.
 */

export type DivisionSlug =
  | "cybersecurity-compliance"
  | "ai-security"
  | "ai-solutions"
  | "custom-software-development";

export type Division = {
  slug: DivisionSlug;
  index: string;
  /** Short name for navigation and cards. */
  shortTitle: string;
  title: string;
  /** Used in "How ___ works." headings, with the correct article. */
  engagementPhrase: string;
  /** One line for cards. */
  tagline: string;
  /** Home page card: the business problem, in one sentence. */
  solves: string;
  /** Home page card: what Code Velocity delivers, in one sentence. */
  delivers: string;
  /** Opening paragraph(s) on the division page. */
  intro: string[];
  metaTitle: string;
  metaDescription: string;
  /** Problems a buyer would describe in their own words. */
  problems: string[];
  offerings: { title: string; body: string }[];
  deliverables: string[];
  /** Cybersecurity & Compliance: framework pages to link to. */
  frameworkSlugs?: string[];
  /** AI Security: outside resources we work from. */
  references?: { name: string; body: string }[];
  technologies?: string[];
  /** One sentence per step: understand, assess, plan, implement, improve. */
  approach: [string, string, string, string, string];
  /** What we do not do. Shown on the page so nobody has to ask. */
  boundary: { title: string; body: string };
  /** Value of the matching option in the contact form. */
  contactService: string;
  ctaLabel: string;
  relatedProjects: string[];
  showDemonstrations: boolean;
};

export const APPROACH_STEPS = ["Understand", "Assess", "Plan", "Implement", "Improve"] as const;

export const divisions: Division[] = [
  {
    slug: "cybersecurity-compliance",
    index: "01",
    shortTitle: "Cybersecurity & Compliance",
    title: "Cybersecurity & Compliance",
    engagementPhrase: "a cybersecurity and compliance engagement",
    tagline: "Find the gaps, map the controls and get ready for the audit or the regulator.",
    solves: "A customer, regulator or tender asks for proof of security and you are not sure where you stand.",
    delivers: "A gap assessment, risk register, control mapping, policies and a remediation roadmap.",
    intro: [
      "Customers, regulators and procurement teams now ask for proof that your security is under control. We help you work out where you stand, close the gaps in a sensible order and prepare the documents and evidence that auditors and assessors ask for.",
      "Our cybersecurity and compliance specialist works with the engineers who build your software, so controls get put into the system itself, not only written into a policy.",
    ],
    metaTitle: "Cybersecurity Consulting & Compliance Readiness",
    metaDescription:
      "Cybersecurity consulting, security gap assessments and compliance readiness for ISO 27001, SOC 2, GDPR, HIPAA, Saudi PDPL, SAMA CSF, NCA ECC and PCI DSS.",
    problems: [
      "A customer or regulator has asked for proof that you are secure, and you don't know where to start.",
      "You want ISO 27001, SOC 2 or a similar report, but don't know how much work it is.",
      "Security lives in a few people's heads, with no written policies or clear owners.",
      "You sell in Saudi Arabia, the EU or the US and face several rules that overlap.",
      "A tender or licence application needs a cybersecurity or privacy section you can't yet fill in.",
    ],
    offerings: [
      {
        title: "Cybersecurity risk assessments",
        body: "A documented look at what you hold, what could go wrong and how serious each risk is, so effort goes where it matters.",
      },
      {
        title: "Security gap assessments",
        body: "Your current controls compared with the framework you are aiming for, with every gap listed and ranked by risk and effort.",
      },
      {
        title: "Information security governance",
        body: "Roles, responsibilities, reporting lines and a review rhythm, so security has an owner and does not depend on goodwill.",
      },
      {
        title: "Security policies and documentation",
        body: "Policies, procedures and records written around how your business really works, not pasted from a template library.",
      },
      {
        title: "Control mapping",
        body: "One set of controls mapped to several frameworks, so the same evidence answers ISO 27001, SOC 2 and local regulator questions.",
      },
      {
        title: "Remediation roadmaps",
        body: "A sequenced plan of fixes with owners, effort and dependencies that your team can follow without us in the room.",
      },
      {
        title: "Audit preparation",
        body: "Evidence collection, internal readiness reviews and walk-throughs before the external audit or regulator review.",
      },
      {
        title: "Implementation support",
        body: "Hands-on help putting controls in place, from access reviews and logging to supplier risk, including inside your software.",
      },
    ],
    deliverables: [
      "Security gap assessment report",
      "Risk register and the method behind it",
      "Compliance control mapping",
      "Evidence requirements checklist",
      "Policies and documentation",
      "Remediation roadmap with owners and priorities",
      "Implementation recommendations",
      "Readiness assessment report",
    ],
    frameworkSlugs: [
      "iso-27001",
      "soc-2",
      "gdpr",
      "hipaa",
      "pdpl",
      "sama-csf",
      "nca-ecc",
      "pci-dss",
      "iso-22301",
      "iso-27701",
      "iso-27017",
      "iso-27018",
      "soc-1",
      "csa-star",
      "sama-microfinance-licensing",
    ],
    approach: [
      "We learn what your business does, which customers and regulators you answer to, and which framework you actually need.",
      "We compare your current controls with the requirements and record every gap, ranked by risk and effort.",
      "We agree a practical roadmap: what to fix first, who owns it, and what it will take.",
      "We write the documents, put the controls in place with your team and collect the evidence.",
      "We review progress, prepare you for the external audit or review, and help you keep controls working afterwards.",
    ],
    boundary: {
      title: "What we don't do",
      body: "Code Velocity is a consultancy. We are not a certification body, an accredited auditor or a licensed CPA firm, and we cannot issue certificates, attestations or audit opinions. The formal audit is carried out by an independent body you choose. Our job is to get you ready for it.",
    },
    contactService: "compliance",
    ctaLabel: "Book a compliance consultation",
    relatedProjects: ["insightrag"],
    showDemonstrations: true,
  },
  {
    slug: "ai-security",
    index: "02",
    shortTitle: "AI Security & Governance",
    title: "AI Security & Governance",
    engagementPhrase: "an AI security and governance engagement",
    tagline: "Adopt AI without leaking data, losing control or creating risks you can't explain.",
    solves: "You are adding AI that touches company or customer data and nobody has checked what could go wrong.",
    delivers: "A security review of your AI application with ranked findings and a clear list of fixes.",
    intro: [
      "Language models, retrieval systems and AI agents fail in ways that ordinary software does not. They can be talked into ignoring instructions, they can retrieve documents the user should never see, and an agent with too many permissions can do real damage on its own.",
      "We review how your AI application is built, show you where it is exposed and help you fix it. We also help you set the policies and governance that let a business use AI with confidence.",
    ],
    metaTitle: "AI Security Consulting & LLM Security Assessment",
    metaDescription:
      "AI security consulting: LLM and RAG security assessments, prompt injection risk reviews, AI agent permission reviews, threat modeling and AI governance.",
    problems: [
      "You are adding a chatbot or assistant that will touch customer or internal data.",
      "You have launched an AI feature and are not sure what could go wrong.",
      "Your assistant retrieves company documents and you can't be sure each person only sees their own.",
      "An AI agent can send emails, change records or call APIs, and nobody has reviewed what it is allowed to do.",
      "Leadership or customers want an AI policy and you don't have one.",
    ],
    offerings: [
      {
        title: "LLM application security assessments",
        body: "A structured review of how your language-model application handles inputs, outputs, secrets and access, using the OWASP Top 10 for LLM Applications.",
      },
      {
        title: "RAG security assessments",
        body: "We check what gets indexed, who can retrieve it and whether permissions and tenant boundaries hold at query time.",
      },
      {
        title: "Prompt injection and jailbreak risk assessments",
        body: "We look at where untrusted text can reach the model, what an attacker could make it do, and which defences are missing.",
      },
      {
        title: "AI data privacy and information leakage assessments",
        body: "Where personal or confidential data enters prompts, logs, vector stores and third-party model providers, and how it could leak back out.",
      },
      {
        title: "AI agent security and tool-permission reviews",
        body: "We review every tool an agent can call, the permissions behind it and where a person must approve before anything irreversible happens.",
      },
      {
        title: "Secure AI architecture design",
        body: "A design for new AI systems with isolation, least privilege, logging and cost limits planned in from the start.",
      },
      {
        title: "AI governance and risk management",
        body: "Ownership, risk registers, approval steps and review cycles for AI use, aligned to the NIST AI Risk Management Framework.",
      },
      {
        title: "AI security policies and controls",
        body: "Acceptable-use rules, data-handling rules, supplier checks for model providers and the controls that back them up.",
      },
      {
        title: "AI application threat modeling",
        body: "A workshop and written model of who might attack your AI system, how, and what would stop them, with attack techniques drawn from MITRE ATLAS.",
      },
      {
        title: "AI security testing and remediation guidance",
        body: "Practical checks of your application against known risk categories, such as injection attempts and authorization bypass, with clear fixes for each finding.",
      },
    ],
    deliverables: [
      "Written risk list, ranked by what to fix first",
      "Threat model for your AI application",
      "Architecture review notes and recommended changes",
      "Permission and data-flow map for every agent, tool and data store",
      "AI usage and governance policy set",
      "Remediation guidance your engineers can act on",
    ],
    references: [
      {
        name: "OWASP Top 10 for LLM Applications",
        body: "A community-maintained list of the most serious risks in language-model applications, from prompt injection to excessive agency.",
      },
      {
        name: "NIST AI Risk Management Framework",
        body: "A voluntary framework from the US National Institute of Standards and Technology that organises AI risk work into Govern, Map, Measure and Manage.",
      },
      {
        name: "MITRE ATLAS",
        body: "A knowledge base of attacker tactics and techniques against AI-enabled systems, used for threat modeling.",
      },
    ],
    approach: [
      "We learn what the AI system does, what data it touches and who uses it.",
      "We map data flows and review the design and implementation against known AI risk categories.",
      "We agree a ranked list of fixes and, where needed, the governance steps that should go with them.",
      "We help your engineers apply the fixes, or build the secure design with you from the start.",
      "We re-check after changes and keep your risk list and policies current as the system grows.",
    ],
    boundary: {
      title: "What we don't do",
      body: "Our AI security work is assessment, design review and remediation guidance by engineers who build these systems. We do not offer independent red-team engagements or advanced penetration testing. If you need those, we will say so and help you brief a specialist firm.",
    },
    contactService: "ai-security",
    ctaLabel: "Request an AI security assessment",
    relatedProjects: ["candor", "insightrag", "reviewpulse"],
    showDemonstrations: true,
  },
  {
    slug: "ai-solutions",
    index: "03",
    shortTitle: "AI Solutions & Automation",
    title: "AI Solutions & Automation",
    engagementPhrase: "an AI solutions and automation engagement",
    tagline: "Assistants, agents and automations that take routine work off your team.",
    solves: "Your team spends hours on repetitive work or searching for answers buried in documents.",
    delivers: "A working assistant, agent or automation, integrated with your systems and handed over with documentation.",
    intro: [
      "We design and build AI systems that work with your own information: assistants that answer from your documents, agents that carry out multi-step tasks and automations that move work through your business without copying data by hand.",
      "Every system is built with access control, usage limits and a person in the loop where it matters, because security is part of how we engineer AI, not an afterthought.",
    ],
    metaTitle: "Enterprise AI Development & AI Automation Services",
    metaDescription:
      "Enterprise AI assistants, RAG systems, AI agents, LLM applications, intelligent document processing and business process automation built with Python and FastAPI.",
    problems: [
      "Staff lose hours to research, data entry or sorting requests.",
      "Answers are buried in policies, manuals and old emails.",
      "You've tried AI tools, but they don't fit how you work or know your business.",
      "A process has many small steps spread across several tools.",
      "You are not sure which AI model fits your budget and privacy needs.",
    ],
    offerings: [
      {
        title: "Enterprise AI assistants",
        body: "Assistants for staff or customers that answer from your approved information and respect who is allowed to see what.",
      },
      {
        title: "Retrieval-Augmented Generation (RAG) systems",
        body: "Search-first AI that finds the right documents, answers from them and shows its sources, with a confidence check for weak answers.",
      },
      {
        title: "AI agents and multi-agent workflows",
        body: "Multi-step workflows that research, check, decide and draft, handing over to a person at the points you choose.",
      },
      {
        title: "LLM application development",
        body: "Applications built on OpenAI, Claude, Gemini or Llama models, with model choice explained in terms of cost, quality and privacy.",
      },
      {
        title: "Intelligent document processing",
        body: "Pulling structured data out of emails, PDFs and forms, and routing it into the systems that need it.",
      },
      {
        title: "Business process automation",
        body: "We find the repetitive work, automate the routine parts and keep people on the decisions that matter.",
      },
      {
        title: "AI-powered knowledge management",
        body: "One place to ask, built on your policies, manuals and records instead of scattered folders.",
      },
      {
        title: "Custom AI integrations",
        body: "AI added to the tools you already use, through APIs, so you don't need to replace anything.",
      },
      {
        title: "AI workflow optimization",
        body: "Reviewing an existing AI workflow for cost, speed and reliability, and tightening it.",
      },
    ],
    deliverables: [
      "A working version early, checked against the time it actually saves",
      "Source-linked answers and confidence checks for knowledge systems",
      "Approval checkpoints and an activity log for agents",
      "Usage limits so AI costs stay predictable",
      "Documentation and handover of the code",
    ],
    technologies: [
      "OpenAI",
      "Anthropic Claude",
      "Google Gemini",
      "LLaMA",
      "LangChain",
      "LangGraph",
      "Vector Search",
      "Pinecone",
      "FAISS",
      "Python",
      "FastAPI",
    ],
    approach: [
      "We learn how the work is done today and what a good result looks like.",
      "We test what is worth automating, and where a simple rule beats AI.",
      "We agree what to build first, which models and data to use, and the price and timeline.",
      "We build in small steps and show working software regularly.",
      "We measure the time saved, watch cost and quality, and extend what works.",
    ],
    boundary: {
      title: "How we keep it honest",
      body: "We will tell you when AI is the wrong tool. We explain which providers will process your data, never use your confidential data to train public models, and keep a person in the loop wherever a mistake would be costly.",
    },
    contactService: "ai-assistant",
    ctaLabel: "Talk about an AI solution",
    relatedProjects: ["candor", "ai-market-research-platform", "insightrag", "youtube-talker"],
    showDemonstrations: false,
  },
  {
    slug: "custom-software-development",
    index: "04",
    shortTitle: "Custom Software Development",
    title: "Custom Software Development",
    engagementPhrase: "a custom software development engagement",
    tagline: "Web apps, SaaS products and backend systems, built around how you work.",
    solves: "Off-the-shelf software does not fit how your business works.",
    delivers: "A web app, SaaS product or backend system with source code and documentation handed over.",
    intro: [
      "Software engineering is where Code Velocity started and it remains a core part of the business. We build web applications, SaaS products, APIs and integrations, and modernise older systems, from a first working version to a platform that grows with you.",
      "Because security and compliance expertise sits in the same team, access control, audit logging and data protection are designed in from the start, not added after an audit.",
    ],
    metaTitle: "Custom Software Development, SaaS & Backend Engineering",
    metaDescription:
      "Custom web application and SaaS development, backend and API engineering, microservices, integrations and healthcare software, built with security in from the start.",
    problems: [
      "The business runs on spreadsheets and tools that don't talk to each other.",
      "Off-the-shelf software doesn't fit your process.",
      "You have a product idea and need it built properly.",
      "Your app slows down as more people use it, or older code is hard to change.",
      "Software for health or finance needs privacy and access control from day one.",
    ],
    offerings: [
      {
        title: "Custom web application development",
        body: "Internal tools, dashboards, CRMs and customer portals built around your process.",
      },
      {
        title: "SaaS platform development",
        body: "Subscription software with accounts, plans, billing and separate data for every customer, from first version onwards.",
      },
      {
        title: "Backend and API development",
        body: "The systems underneath your apps: APIs, databases and background jobs, kept fast as you grow.",
      },
      {
        title: "Microservices architecture",
        body: "Splitting a growing system into parts that can be changed and scaled independently, without splitting it needlessly.",
      },
      {
        title: "Third-party integrations",
        body: "Payments, CRM, email, SMS and spreadsheets connected so data moves without copying by hand.",
      },
      {
        title: "Business applications",
        body: "Operations software shaped around approvals, reporting and the right access for each person.",
      },
      {
        title: "Healthcare software solutions",
        body: "Intake, scheduling and staff tools with access controls and activity logs planned from the start.",
      },
      {
        title: "Application modernization",
        body: "Untangling older systems, fixing what is slow and moving them to a maintainable footing step by step.",
      },
      {
        title: "Full-stack development",
        body: "The same team designs, builds and launches the whole product, so nothing is lost in a hand-off.",
      },
    ],
    deliverables: [
      "Working software you can try at every stage",
      "Documented APIs another developer can pick up",
      "Automated tests on the key features",
      "Launch in your own cloud or hosting accounts",
      "Source code, documentation and a proper handover",
    ],
    technologies: [
      "Python",
      "Django",
      "FastAPI",
      "Flask",
      "React",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Stripe",
    ],
    approach: [
      "We learn how your business works, what is going wrong and what a good result looks like.",
      "We review your current tools, data and process, and the risks of changing them.",
      "We agree what to build first, how it will work, and a fixed scope, price and timeline.",
      "We build in small steps, with working demos, automated tests and security checks.",
      "We stay on for fixes, updates and new features on agreed terms.",
    ],
    boundary: {
      title: "Healthcare and regulated software",
      body: "We build software for clinics and other regulated businesses and design for privacy and access control. Code Velocity itself holds no healthcare or financial certification. We work alongside your compliance advisor and can support readiness through our compliance division.",
    },
    contactService: "custom-software",
    ctaLabel: "Discuss a software project",
    relatedProjects: ["candor", "reviewpulse", "insightrag"],
    showDemonstrations: false,
  },
];

export function getDivision(slug: string) {
  return divisions.find((division) => division.slug === slug);
}

export function divisionHref(slug: DivisionSlug) {
  return `/services/${slug}`;
}
