/**
 * Suggested engagement packages, shown on the matching service pages.
 *
 * These are starting points, not fixed-price products. Do not add prices,
 * delivery times, guarantees or service-level promises here: scope and timing
 * depend on a discovery conversation, and the page says so.
 */

import type { DivisionSlug } from "./divisions";

export type ServicePackage = {
  name: string;
  /** One sentence on who it suits. */
  suits: string;
  includes: string[];
};

export const packagesNote =
  "These are suggested starting points, not fixed-price products. We confirm scope, effort and timing with you after a short discovery conversation.";

export const packages: Record<DivisionSlug, ServicePackage[]> = {
  "cybersecurity-compliance": [
    {
      name: "Security Gap Assessment",
      suits: "For teams that want to know where they stand before committing to a framework.",
      includes: [
        "Review of your existing security controls",
        "Identification of gaps and risks",
        "Prioritized assessment report",
        "Recommended remediation steps",
      ],
    },
    {
      name: "ISO 27001 Readiness",
      suits: "For organizations preparing for an ISO 27001 certification audit.",
      includes: [
        "Initial gap assessment",
        "Control mapping",
        "Documentation support",
        "Implementation roadmap",
      ],
    },
    {
      name: "SOC 2 Readiness",
      suits: "For SaaS and service companies whose customers ask for a SOC 2 report.",
      includes: [
        "Current-state assessment",
        "Trust Services Criteria mapping",
        "Evidence checklist",
        "Remediation guidance",
      ],
    },
  ],
  "ai-security": [
    {
      name: "AI Application Security Review",
      suits: "For a product or internal tool that already uses a language model.",
      includes: [
        "Architecture review",
        "Data access and isolation review",
        "LLM security risk assessment",
        "Findings and remediation recommendations",
      ],
    },
    {
      name: "RAG Security Assessment",
      suits: "For assistants that answer from your documents or customer data.",
      includes: [
        "Retrieval permissions review",
        "Tenant isolation checks",
        "Data leakage risk review",
        "Prompt injection exposure review",
      ],
    },
  ],
  "ai-solutions": [
    {
      name: "Enterprise AI Assistant",
      suits: "For teams that want staff or customers to get answers from company knowledge.",
      includes: [
        "Requirements discovery",
        "Knowledge base integration",
        "RAG implementation",
        "Access control and security considerations",
        "Deployment and documentation",
      ],
    },
    {
      name: "AI Workflow Automation",
      suits: "For repetitive, rules-heavy work that a person currently does by hand.",
      includes: ["Process discovery", "Automation design", "AI integration", "Testing and handover"],
    },
  ],
  "custom-software-development": [
    {
      name: "Custom Application Development",
      suits: "For a new web product, SaaS platform or internal system.",
      includes: [
        "Requirements and architecture",
        "UI and backend development",
        "API integrations",
        "Testing and deployment",
        "Source code and documentation handover",
      ],
    },
  ],
};
