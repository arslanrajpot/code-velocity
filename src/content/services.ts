/**
 * Services, written for business owners first: each one leads with the problem
 * it solves, in the client's own words. Technology names live only in `stack`,
 * which is shown as a note for technical readers.
 */
export type Service = {
  id: string;
  index: string;
  title: string;
  /** The problem this service solves, as a client would say it. */
  problem: string;
  /** One-line promise used in lists. */
  short: string;
  intro: string;
  /** What the client gets, in plain language. */
  capabilities: string[];
  /** Situations that signal this service is the right fit. */
  fitWhen: string[];
  stack: string[];
  relatedProjects: string[];
};

export const services: Service[] = [
  {
    id: "ai-automation",
    index: "01",
    title: "AI Assistants & Automation",
    problem: "“My team loses hours every week to research, reading and repetitive questions.”",
    short:
      "AI that takes repetitive research, reading and answering off your team's plate, and tells you when it isn't sure.",
    intro:
      "We build AI that takes actual work off your team: assistants that answer from your own documents, research tools that write first drafts of reports, and automations that sort the daily pile so people only handle what needs judgment. Every system is built to be checked, not just demoed.",
    capabilities: [
      "Assistants that answer questions from your own documents, data or reviews",
      "Research and reporting that turns hours of work into minutes",
      "Automations that sort incoming items and flag only what needs a person",
      "AI added to the software and tools your team already uses",
      "Confidence scores and human review for answers that matter",
    ],
    fitWhen: [
      "Your team spends hours on research, document review or answering the same questions.",
      "You want an assistant that knows your business, not a generic chatbot.",
      "You need to know when an AI answer can be trusted, and when it can't.",
    ],
    stack: ["LangGraph", "LangChain", "OpenAI", "Google Gemini", "Groq", "Pinecone", "FAISS"],
    relatedProjects: ["ai-market-research-platform", "candor", "insightrag", "youtube-talker"],
  },
  {
    id: "ai-security",
    index: "02",
    title: "AI Security & Safe AI",
    problem: "“We want to use AI, but we're worried about leaked data, wrong answers and surprise bills.”",
    short:
      "AI features designed so customer data stays private, answers stay honest, and costs stay under control.",
    intro:
      "AI brings new risks that ordinary software doesn't have: assistants that can be tricked into revealing information or doing things they shouldn't, answers that sound confident but are wrong, customer data and access keys handled carelessly, and usage bills that spike overnight. We build AI with those risks controlled from day one, and we review AI features you already run.",
    capabilities: [
      "A review of your existing AI features for data leaks, manipulation and misuse",
      "AI that can only see and change what you've allowed, and nothing else",
      "Each customer's data kept separate, with keys and secrets encrypted",
      "Usage and rate limits so costs and abuse can't run away",
      "Confidence scores and human review before high-stakes answers go out",
      "Hardened logins, safe redirects and up-to-date dependencies",
    ],
    fitWhen: [
      "You're adding a chatbot or AI assistant that touches customer data.",
      "You've launched AI features and aren't sure what could go wrong.",
      "Your AI costs or usage are hard to predict or control.",
    ],
    stack: ["AES-256-GCM", "OAuth 2.0", "JWT", "RBAC", "Rate limiting", "Prompt-injection defence"],
    relatedProjects: ["candor", "insightrag", "reviewpulse"],
  },
  {
    id: "custom-software",
    index: "03",
    title: "Custom Business Software",
    problem: "“We run the business on spreadsheets and tools that don't talk to each other.”",
    short:
      "Software shaped around how your business actually works, replacing spreadsheets and disconnected tools.",
    intro:
      "When off-the-shelf tools stop fitting the way you work, we build software around the way you actually work. Who sees what, payments and integrations are planned from the start, so it doesn't need rebuilding a year later.",
    capabilities: [
      "Internal tools and business platforms built around your workflow",
      "The right access for each person: staff, managers and customers",
      "Payments, bank verification and SMS or email messaging",
      "Scheduled and background jobs that run without anyone pressing a button",
      "Upgrading or extending a system you already have",
    ],
    fitWhen: [
      "Your operations run on spreadsheets and disconnected tools.",
      "You need software shaped around a specific workflow or industry.",
      "An existing system has become hard to change safely.",
    ],
    stack: ["Python", "Django", "PostgreSQL", "Celery", "Redis", "Stripe", "Twilio", "Plaid"],
    relatedProjects: ["ballogy-platform", "reviewpulse"],
  },
  {
    id: "web-saas",
    index: "04",
    title: "Web Apps & SaaS Products",
    problem: "“I have a product idea, or need a customer portal, and I want it built properly.”",
    short:
      "Customer-facing web apps, dashboards and subscription products, from a first version to a platform that grows.",
    intro:
      "From a first version you can put in front of customers to a full subscription product, we build web apps on solid foundations. The version you launch should be the one you grow, not one you throw away.",
    capabilities: [
      "A focused first version to test your idea with real customers",
      "Subscription products with plans, billing and usage limits",
      "Dashboards and reports that turn your data into decisions",
      "Secure sign-in, including Google login",
      "Separate, private spaces for each of your customers",
    ],
    fitWhen: [
      "You're testing a product idea and need a focused first version.",
      "You want to charge customers monthly and need billing that just works.",
      "Your team needs a dashboard that turns data into decisions.",
    ],
    stack: ["React", "Next.js", "TypeScript", "FastAPI", "Django", "PostgreSQL", "Stripe"],
    relatedProjects: ["reviewpulse", "candor", "ai-market-research-platform", "youtube-talker"],
  },
  {
    id: "backend-apis",
    index: "05",
    title: "Integrations & Scaling",
    problem: "“Our app is slowing down, and our systems don't share data reliably.”",
    short:
      "The behind-the-scenes systems that connect your tools, keep data in sync, and stay fast as you grow.",
    intro:
      "The part of software most people never see decides whether it holds up. We connect your systems so data flows reliably, find and fix what's slowing things down, and restructure platforms so they keep working as more people use them.",
    capabilities: [
      "Connecting your tools and partners so data stays in sync",
      "Finding and fixing what makes your app slow",
      "Splitting a growing platform into parts that can be updated separately",
      "One login shared safely across several systems",
      "Reliable hosting and deployment in the cloud",
    ],
    fitWhen: [
      "Your app gets slower as more people use it.",
      "You need several systems to share data reliably.",
      "Updating one part of your platform keeps breaking another.",
    ],
    stack: ["FastAPI", "Django REST Framework", "GraphQL", "Redis", "Kubernetes", "AWS EKS"],
    relatedProjects: ["ballogy-platform", "insightrag"],
  },
];
