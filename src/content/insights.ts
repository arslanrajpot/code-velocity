/**
 * AI security risks and the Insights articles. The risk list feeds the home
 * page, the AI Security page and the first article, so wording stays in step.
 *
 * Only publish statements that are generally true of these systems. No client
 * incidents, no invented statistics.
 */

export type AiRisk = {
  id: string;
  title: string;
  /** For a non-technical decision-maker. */
  plain: string;
  /** For the engineer. */
  technical: string;
  controls: string[];
};

export const aiRisks: AiRisk[] = [
  {
    id: "prompt-injection",
    title: "Prompt injection",
    plain:
      "Someone hides instructions in text the AI reads, such as an email, a web page or a document, and the AI follows them instead of yours.",
    technical:
      "Instructions in untrusted input, or in retrieved content, are treated as if they came from the system prompt. Direct injection comes from the user. Indirect injection arrives through documents, emails, web pages and tool outputs.",
    controls: [
      "Treat all retrieved and user-supplied text as untrusted data",
      "Keep high-privilege actions out of the model's reach, or behind approval",
      "Filter and validate model output before it is used",
      "Test with known injection patterns before and after every change",
    ],
  },
  {
    id: "sensitive-data-exposure",
    title: "Sensitive data exposure",
    plain:
      "The AI reveals information it should not, such as customer details, internal documents or its own hidden instructions.",
    technical:
      "Personal or confidential data enters prompts, logs, caches, vector stores or third-party providers, and can be surfaced in responses, system-prompt leakage or telemetry.",
    controls: [
      "Decide what data may reach the model, and strip the rest first",
      "Keep secrets out of prompts and out of logs",
      "Check what each model provider stores and for how long",
      "Redact personal data in logs and analytics",
    ],
  },
  {
    id: "insecure-retrieval",
    title: "Insecure retrieval and authorization",
    plain:
      "An assistant that searches company documents finds and shows something the person asking was never allowed to see.",
    technical:
      "The retrieval layer indexes everything into one store and relies on the model to hold back content, instead of enforcing document-level permissions at query time.",
    controls: [
      "Enforce each user's permissions in the retrieval query, not in the prompt",
      "Carry document access rules into the index as metadata",
      "Re-check permissions when documents or roles change",
      "Log what was retrieved for whom",
    ],
  },
  {
    id: "cross-tenant-leakage",
    title: "Cross-tenant data leakage",
    plain:
      "In a product used by many customers, one customer's data shows up in another customer's answers.",
    technical:
      "Shared indexes, caches, fine-tuning data or conversation memory lack a strict tenant boundary, so identifiers or embeddings from one tenant can be retrieved for another.",
    controls: [
      "Isolate tenants at the data layer, using separate indexes or enforced filters",
      "Scope caches and memory to a tenant and a user",
      "Include cross-tenant tests in your release checks",
      "Keep each customer's keys and credentials separate and encrypted",
    ],
  },
  {
    id: "excessive-agency",
    title: "Excessive AI agent permissions",
    plain:
      "An AI agent is given more access than its job needs, so one wrong or manipulated decision can do real harm.",
    technical:
      "Agents run with broad credentials, wide tool sets or unrestricted autonomy, so a prompt injection or a plain model error can trigger destructive or irreversible actions.",
    controls: [
      "Give each agent the least access its task needs",
      "Require human approval before irreversible actions",
      "Set limits on spend, volume and frequency",
      "Keep a log of what the agent did and why",
    ],
  },
  {
    id: "insecure-tool-integrations",
    title: "Insecure tool integrations",
    plain:
      "The connections between the AI and your other systems, such as email, databases or payment tools, are not properly protected.",
    technical:
      "Tools accept model-generated arguments without validation, share over-privileged API keys, or expose internal systems to injected input, leading to injection, request forgery or data exfiltration through the tool layer.",
    controls: [
      "Validate every tool argument as untrusted input",
      "Use narrowly scoped credentials per tool",
      "Allow only the actions and destinations you expect",
      "Review third-party plugins and connectors before enabling them",
    ],
  },
  {
    id: "governance",
    title: "AI governance and risk management",
    plain:
      "Nobody owns AI risk. Staff use tools nobody approved, and leadership can't say where AI is used or what could go wrong.",
    technical:
      "There is no inventory of AI systems, no risk assessment before deployment, no approval route for new use cases and no supplier review for model providers.",
    controls: [
      "Keep an inventory of AI systems and the data they use",
      "Assess risk before deployment and again after major changes",
      "Name an owner for each AI system",
      "Write an acceptable-use policy and review model suppliers",
    ],
  },
];

export type ArticleSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  metaTitle: string;
  /** ISO date. */
  published: string;
  readTime: string;
  category: string;
  intro: string;
  sections: ArticleSection[];
  /** Contact form service value for the closing call to action. */
  contactService: string;
  related: { label: string; href: string }[];
};

export const articles: Article[] = [
  {
    slug: "ai-security-risks-llm-rag-agents",
    title: "Seven security risks when you deploy LLMs, RAG and AI agents",
    metaTitle: "AI Security Risks: LLMs, RAG and AI Agents Explained",
    description:
      "Prompt injection, data exposure, insecure retrieval, cross-tenant leakage and over-permissioned agents: what each risk means and how to reduce it.",
    published: "2026-12-26",
    readTime: "8 min read",
    category: "AI security",
    intro:
      "Adding a language model to a product is quick. Making it safe takes more thought, because these systems read text, take it as instructions and increasingly act on your behalf. This guide explains the main risks in plain language first, then in technical terms, so both a business owner and an engineer can use it.",
    sections: [
      {
        heading: "Why AI systems need their own security thinking",
        paragraphs: [
          "Traditional software does what its code says. A language model does what its input and context lead it to do, and that includes text from people you don't control. The boundary between instructions and data is blurred, which is the root of most AI-specific risks.",
          "Three published resources are useful starting points. The OWASP Top 10 for LLM Applications lists the most serious risks in language-model applications. The NIST AI Risk Management Framework organises AI risk work into Govern, Map, Measure and Manage. MITRE ATLAS catalogues attacker techniques against AI systems. We use all three when we assess AI applications.",
        ],
      },
      ...aiRisks.map<ArticleSection>((risk) => ({
        heading: risk.title,
        paragraphs: [`In plain terms: ${risk.plain}`, `Technically: ${risk.technical}`],
        bullets: risk.controls,
      })),
      {
        heading: "Where to start",
        paragraphs: [
          "You don't need to fix everything at once. Begin by listing every place an AI system reads untrusted text, every data source it can reach and every action it can take. That map usually shows the two or three risks that matter most for your business.",
          "A short assessment can do this for you. It produces a written, ranked list of risks and the fixes that reduce them first. Code Velocity's reviews are assessment and remediation guidance, not independent red teaming or penetration testing.",
        ],
      },
    ],
    contactService: "ai-security",
    related: [
      { label: "AI Security & Governance", href: "/services/ai-security" },
      { label: "Demonstrations and sample deliverables", href: "/demonstrations" },
    ],
  },
  {
    slug: "compliance-readiness-vs-certification",
    title: "Compliance readiness vs certification: what you can and can't buy from a consultant",
    metaTitle: "Compliance Readiness vs Certification Explained",
    description:
      "ISO 27001 certification, SOC 2 reports and HIPAA compliance are different things, issued by different people. Here is who does what.",
    published: "2026-12-26",
    readTime: "6 min read",
    category: "Compliance",
    intro:
      "Many buyers ask a consultant for \"ISO certification\" or \"HIPAA compliance\" and expect to get it. In practice, a consultant prepares you. A different party performs the formal assessment. Knowing the split saves money and avoids unpleasant surprises in a tender.",
    sections: [
      {
        heading: "Three different things",
        paragraphs: [
          "Individual certifications show that a person has passed an exam or course, for example as an ISO 27001 lead implementer or lead auditor. They describe the person's knowledge. They say nothing about your organization.",
          "Company capabilities describe what a firm can do, such as gap assessments, policy writing or audit preparation.",
          "Organizational certification or attestation is a formal outcome for your organization, awarded by an independent body after an audit.",
        ],
      },
      {
        heading: "Who issues what",
        bullets: [
          "ISO 27001, ISO 22301, ISO 27701: certificates issued by accredited certification bodies after an audit.",
          "SOC 1 and SOC 2: reports issued by licensed CPA firms. They are attestation reports, not certificates.",
          "PCI DSS: validated by a Qualified Security Assessor or by self-assessment, depending on your size and your acquirer.",
          "HIPAA: no official certification exists. HHS does not certify organizations.",
          "GDPR and Saudi PDPL: laws enforced by authorities, with no certificate that proves compliance.",
          "SAMA CSF and NCA ECC: frameworks set and reviewed by the regulators themselves.",
        ],
      },
      {
        heading: "What a readiness consultant does",
        bullets: [
          "Assesses your gaps against the framework",
          "Maps controls and writes the documentation",
          "Helps put controls in place, including technical ones",
          "Collects evidence and rehearses the audit",
          "Builds a roadmap so you stay ready afterwards",
        ],
      },
      {
        heading: "Questions to ask any provider",
        bullets: [
          "Who performs the formal audit or assessment, and are they independent of you and of us?",
          "Are the people doing the work individually certified, and in what?",
          "What exactly will we have at the end: a report, a certificate, a roadmap?",
          "What do we need to do ourselves?",
        ],
        paragraphs: [
          "Code Velocity is a consultancy. We are not a certification body, an accredited auditor or a CPA firm, and we don't issue certificates, attestations or audit opinions.",
        ],
      },
    ],
    contactService: "compliance",
    related: [
      { label: "Cybersecurity & Compliance", href: "/services/cybersecurity-compliance" },
      { label: "Frameworks we support", href: "/frameworks" },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
