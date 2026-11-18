/**
 * Services, written for business owners first. Each says what it does, which
 * problems it solves, typical uses and what the client can expect. Technology
 * names live only in `stack`, shown as a note for technical readers.
 * `relatedProjects` must point at published case studies; leave it empty
 * rather than stretch one to fit.
 */
export type ServiceGroup = "ai" | "products" | "engineering";

export const SERVICE_GROUPS: Record<ServiceGroup, { title: string; summary: string }> = {
  ai: {
    title: "AI & automation",
    summary: "Take repetitive work off your team and put your own information to work.",
  },
  products: {
    title: "Software products",
    summary: "Web apps, SaaS products and industry software built around how you work.",
  },
  engineering: {
    title: "Engineering & integration",
    summary: "The systems underneath: APIs, data and the connections between your tools.",
  },
};

export type Service = {
  id: string;
  group: ServiceGroup;
  title: string;
  /** What it does, in one or two plain sentences. */
  summary: string;
  /** Business problems it solves, as a client would describe them. */
  problems: string[];
  useCases: string[];
  /** What the client can expect from working with us on it. */
  expect: string[];
  /** Shown instead of related work when there's no published case study. */
  note?: string;
  stack: string[];
  relatedProjects: string[];
};

export const services: Service[] = [
  {
    id: "ai-automation",
    group: "ai",
    title: "AI Development & Automation",
    summary:
      "We find the repetitive work in your business and hand the routine part to software and AI, while people keep the decisions that matter.",
    problems: [
      "Staff lose hours to research, data entry or sorting requests.",
      "Work arrives faster than the team can process it.",
      "You've tried AI tools, but they don't fit how you work.",
    ],
    useCases: ["Sorting and routing incoming requests", "Reports that build themselves", "AI added to tools you already use"],
    expect: [
      "An honest view of what's worth automating, and what isn't.",
      "A working version early, checked against the time it actually saves.",
    ],
    stack: ["Python", "OpenAI", "Google Gemini", "LangChain", "FastAPI"],
    relatedProjects: ["candor", "ai-market-research-platform"],
  },
  {
    id: "generative-ai",
    group: "ai",
    title: "Generative AI & LLM Applications",
    summary:
      "Applications built on large language models, the technology behind ChatGPT, Claude and Gemini, that draft, summarise and answer using your own data and rules.",
    problems: [
      "Your team rewrites the same documents and replies by hand.",
      "Generic chatbots don't know your business.",
      "You're not sure which AI model fits your budget and privacy needs.",
    ],
    useCases: ["Drafting proposals, replies and reports", "Summarising long documents and recordings", "Pulling data out of emails and PDFs"],
    expect: [
      "Model choices explained in terms of cost, quality and privacy.",
      "Usage limits, so AI costs stay predictable.",
    ],
    stack: ["OpenAI", "Anthropic Claude", "Google Gemini", "LLaMA", "LangChain"],
    relatedProjects: ["candor", "interview-question-predictor", "youtube-talker"],
  },
  {
    id: "rag-systems",
    group: "ai",
    title: "RAG Knowledge Systems",
    summary:
      "AI assistants that look up your documents first and answer from what they find, with the source shown. RAG stands for retrieval-augmented generation.",
    problems: [
      "Answers are buried in policies, manuals and old emails.",
      "New staff ask the same questions again and again.",
      "You can't risk an AI making answers up.",
    ],
    useCases: ["Internal knowledge assistants", "Policy and compliance questions", "Search across PDFs, recordings and records"],
    expect: [
      "Answers that point to the document they came from.",
      "A confidence check, so unsure answers go to a person.",
    ],
    stack: ["RAG", "Vector Search", "LangGraph", "Pinecone", "FAISS", "FastAPI"],
    relatedProjects: ["insightrag", "youtube-talker", "reviewpulse"],
  },
  {
    id: "ai-agents",
    group: "ai",
    title: "AI Agents & Workflow Automation",
    summary:
      "Multi-step workflows where AI carries out a sequence of tasks (research, check, decide, draft) and hands over to a person at the points you choose.",
    problems: [
      "A process has many small steps spread across several tools.",
      "People spend their day moving information from one place to another.",
      "The work needs judgement, so simple automation isn't enough.",
    ],
    useCases: ["Research and report pipelines", "Screening leads, listings or applications", "Daily digests and follow-ups"],
    expect: [
      "Clear checkpoints where a person approves before anything goes out.",
      "A record of what the agent did and why.",
    ],
    stack: ["LangGraph", "LangChain", "OpenAI", "Python", "Celery"],
    relatedProjects: ["ai-market-research-platform", "candor"],
  },
  {
    id: "ai-security",
    group: "ai",
    title: "AI Security & Safe AI",
    summary:
      "AI features designed so customer data stays private, answers stay honest and costs stay under control. We also review AI features you already run.",
    problems: [
      "You're adding a chatbot that will touch customer data.",
      "You've launched AI features and aren't sure what could go wrong.",
      "AI usage and costs are hard to predict.",
    ],
    useCases: ["A review of existing AI features", "Limits on what AI can see and do", "Usage caps and abuse protection"],
    expect: [
      "A written list of risks, ranked by what to fix first.",
      "Fixes that keep each customer's data separate and keys encrypted.",
    ],
    stack: ["AES-256-GCM", "OAuth 2.0", "JWT", "RBAC", "Rate limiting", "Prompt-injection defence"],
    relatedProjects: ["candor", "insightrag", "reviewpulse"],
  },
  {
    id: "custom-software",
    group: "products",
    title: "Custom Web Application Development",
    summary:
      "Web applications built around how your business works: internal tools, dashboards, CRMs and customer portals.",
    problems: [
      "The business runs on spreadsheets and tools that don't talk to each other.",
      "Off-the-shelf software doesn't fit your process.",
      "Nobody has a single, up-to-date view of what's going on.",
    ],
    useCases: ["CRMs and admin dashboards", "Internal operations tools", "Customer and partner portals"],
    expect: [
      "Screens you can try as they're built.",
      "The right access for each person: staff, managers and customers.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Django", "FastAPI", "PostgreSQL"],
    relatedProjects: ["candor", "reviewpulse"],
  },
  {
    id: "web-saas",
    group: "products",
    title: "SaaS Development",
    summary:
      "Subscription software that customers sign up for, pay for and use, from a first version (MVP) to a product that grows with you.",
    problems: [
      "You have a product idea and need it built properly.",
      "You want to charge monthly, and billing has to just work.",
      "Each customer needs their own private account and data.",
    ],
    useCases: ["Startup MVPs", "Plans, billing and usage limits", "Customer accounts with Google sign-in"],
    expect: [
      "A focused first version, launched early so you can learn from real customers.",
      "Billing that stays correct when customers upgrade, miss a payment or cancel.",
    ],
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "PostgreSQL", "Stripe"],
    relatedProjects: ["reviewpulse", "candor"],
  },
  {
    id: "healthcare",
    group: "products",
    title: "Healthcare Software Development",
    summary:
      "Software for clinics and health businesses, such as patient intake, scheduling, internal tools and staff assistants, with privacy planned in from the first day.",
    problems: [
      "Intake and scheduling still run on paper or spreadsheets.",
      "Clinical staff lose time to admin.",
      "Patient information is spread across several systems.",
    ],
    useCases: ["Patient intake and appointment tools", "Dashboards for clinic operations", "AI assistants for staff, limited to approved documents"],
    expect: [
      "Access controls and activity logs planned from the start.",
      "We work alongside your compliance advisor. We don't hold healthcare certifications, such as HIPAA, ourselves.",
    ],
    note: "We haven't published a healthcare case study yet. Ask about relevant experience on a call.",
    stack: ["Django", "FastAPI", "PostgreSQL", "React", "RBAC"],
    relatedProjects: [],
  },
  {
    id: "backend-apis",
    group: "engineering",
    title: "Backend & API Development",
    summary:
      "The behind-the-scenes systems your apps run on: APIs, databases, background jobs, and keeping them fast as you grow.",
    problems: [
      "Your app slows down as more people use it.",
      "Updating one part of the system keeps breaking another.",
      "Your mobile or web app needs a reliable API behind it.",
    ],
    useCases: ["APIs for web and mobile apps", "Background jobs and scheduled tasks", "Speed fixes and modernising older systems"],
    expect: [
      "A clear explanation of what's slow and why, before anything is rebuilt.",
      "Documented APIs another developer can pick up.",
    ],
    stack: ["Python", "Django REST Framework", "FastAPI", "GraphQL", "PostgreSQL", "Redis", "Docker"],
    relatedProjects: ["insightrag", "reviewpulse"],
  },
  {
    id: "integrations",
    group: "engineering",
    title: "System Integrations",
    summary:
      "Connecting the tools you already use, such as payments, CRM, email, SMS and spreadsheets, so data moves between them without copying by hand.",
    problems: [
      "Staff copy the same information between systems.",
      "Data in one tool is out of date in another.",
      "You need payments or messaging inside your own software.",
    ],
    useCases: ["Payments with Stripe", "CRM, email and SMS tools", "Keeping data in sync between systems"],
    expect: [
      "Integrations that retry and alert when something fails, instead of failing silently.",
      "A list of every third-party service involved and what it costs.",
    ],
    stack: ["Stripe", "Twilio", "Plaid", "OAuth 2.0", "FastAPI", "Celery"],
    relatedProjects: ["reviewpulse", "candor"],
  },
];

export function servicesInGroup(group: ServiceGroup) {
  return services.filter((service) => service.group === group);
}
