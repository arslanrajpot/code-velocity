/**
 * Solutions: what we build, described by the job it does for a business rather
 * than by technology. Each links to services and to case studies that show the
 * same kind of work. `proof` must point at a published case study.
 */
export type SolutionVisual = "chat" | "knowledge" | "workflow" | "dashboard" | "product" | "document" | "health";

export type Solution = {
  id: string;
  title: string;
  /** One sentence a business owner would nod at. */
  description: string;
  examples: string[];
  benefit: string;
  /** The most relevant published case study and why it's relevant. Omit when there isn't one. */
  proof?: { slug: string; note: string };
  /** Shown instead of proof when there's no published case study. */
  noProofNote?: string;
  /** The services page section this draws on. */
  service: string;
  visual: SolutionVisual;
};

export const solutions: Solution[] = [
  {
    id: "process-automation",
    title: "Business Process Automation",
    description:
      "Automate repetitive steps and connect your processes, so your team spends its time on work that needs a person.",
    examples: ["Automated reports", "Approval workflows", "Sorting and routing incoming requests", "Multi-step workflows across tools"],
    benefit: "Hours of manual work saved every week, and fewer things slipping through.",
    proof: {
      slug: "candor",
      note: "Closest example: a daily pipeline that collects job postings, filters 27% with simple rules, and scores the rest with AI.",
    },
    service: "ai-agents",
    visual: "workflow",
  },
  {
    id: "ai-knowledge-assistants",
    title: "AI Knowledge Assistants",
    description:
      "Your team asks a question in plain words and gets an answer from your own documents, with the source shown.",
    examples: ["Internal knowledge search", "Company policy assistants", "Answers from PDFs and recordings", "Onboarding help for new staff"],
    benefit: "People find information in seconds instead of digging through folders or asking colleagues.",
    proof: { slug: "insightrag", note: "Answers from your own PDFs, with a confidence score on every answer." },
    service: "rag-systems",
    visual: "knowledge",
  },
  {
    id: "document-intelligence",
    title: "Document Intelligence",
    description:
      "Pull the details you need out of PDFs, forms and long reports automatically, and get a summary you can act on.",
    examples: ["Extracting fields from invoices and forms", "Summarising contracts and reports", "Comparing documents", "Research reports from many sources"],
    benefit: "Less time reading and retyping, and fewer mistakes copying figures by hand.",
    proof: {
      slug: "ai-market-research-platform",
      note: "A research report that took four hours now takes under ten minutes. Built by our founder in a previous full-time role.",
    },
    service: "generative-ai",
    visual: "document",
  },
  {
    id: "ai-customer-support",
    title: "Customer Support Automation",
    description:
      "AI assistants that answer common customer questions around the clock, and pass anything tricky to a person.",
    examples: ["Website chat assistants", "Support inbox triage", "FAQ automation", "Handing tricky questions to a person"],
    benefit: "Less repetitive support work, and faster replies for your customers.",
    proof: {
      slug: "reviewpulse",
      note: "Closest example: an assistant that answers questions from real customer reviews instead of guessing.",
    },
    service: "rag-systems",
    visual: "chat",
  },
  {
    id: "internal-tools",
    title: "Internal Business Tools",
    description:
      "CRMs, dashboards and operations tools shaped around the way your team actually works, replacing spreadsheets and copy-paste.",
    examples: ["CRM and customer records", "Admin dashboards", "Staff and task management", "Operations reporting"],
    benefit: "Your business information and day-to-day operations in one organised place.",
    proof: {
      slug: "candor",
      note: "Closest example: a private dashboard that brings a daily pipeline, a review queue and drafts into one place.",
    },
    service: "custom-software",
    visual: "dashboard",
  },
  {
    id: "saas-products",
    title: "Custom SaaS Platforms",
    description: "Turn your idea into a subscription product that customers can sign up for, pay for and use.",
    examples: ["Startup MVPs", "Subscription platforms", "Customer portals", "Plans, billing and usage limits"],
    benefit: "A product in front of real customers, and a new way to earn revenue.",
    proof: { slug: "reviewpulse", note: "A live subscription product with plans, billing and usage limits." },
    service: "web-saas",
    visual: "product",
  },
  {
    id: "healthcare-software",
    title: "Healthcare Software",
    description:
      "Patient intake, scheduling, clinic dashboards and staff assistants, with access controls and privacy planned from day one.",
    examples: ["Online patient intake", "Appointment scheduling", "Clinic operations dashboards", "Staff assistants over approved documents"],
    benefit: "Less admin for clinical staff, and patient information in one secure place.",
    noProofNote:
      "We haven't published a healthcare case study yet, and we don't hold healthcare certifications such as HIPAA. We work alongside your compliance advisor.",
    service: "healthcare",
    visual: "health",
  },
];
