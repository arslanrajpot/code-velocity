/**
 * Industries we serve. Describes what organizations in each sector typically
 * need. This is a statement of focus, not a client list: no client is named
 * and none is implied.
 */
export type Industry = {
  id: string;
  title: string;
  summary: string;
  needs: string[];
  /** Framework page slugs. */
  frameworks: string[];
  /** Division slugs. */
  divisions: string[];
  contactService: string;
};

export const industries: Industry[] = [
  {
    id: "financial-services",
    title: "Financial Services & Fintech",
    summary:
      "Banks, lenders, payment companies and fintech startups answer to regulators and card networks and hold data attackers want.",
    needs: [
      "Readiness for SAMA CSF, NCA ECC and PCI DSS",
      "Licence application support, including microfinance in Saudi Arabia",
      "Secure lending, payments and onboarding software",
      "Security reviews of AI assistants that touch customer data",
    ],
    frameworks: ["sama-csf", "nca-ecc", "pci-dss", "sama-microfinance-licensing", "iso-27001"],
    divisions: ["cybersecurity-compliance", "ai-security", "custom-software-development"],
    contactService: "compliance",
  },
  {
    id: "healthcare",
    title: "Healthcare & Healthtech",
    summary:
      "Clinics, health platforms and their software vendors handle some of the most sensitive data there is.",
    needs: [
      "HIPAA risk analysis and readiness support",
      "Privacy by design for patient-facing and staff-facing software",
      "Governance for AI that reads clinical or administrative documents",
      "Access control and audit logging in healthcare applications",
    ],
    frameworks: ["hipaa", "gdpr", "pdpl", "iso-27001"],
    divisions: ["cybersecurity-compliance", "ai-security", "custom-software-development"],
    contactService: "compliance",
  },
  {
    id: "saas-technology",
    title: "SaaS & Technology",
    summary:
      "Software companies are asked for SOC 2 reports and ISO 27001 certificates by the customers they most want to win.",
    needs: [
      "SOC 2 and ISO 27001 readiness without stalling product work",
      "Security questionnaires answered from one set of controls",
      "Tenant isolation and secure AI features in the product",
      "Cloud security guidance under ISO 27017 and CSA STAR",
    ],
    frameworks: ["soc-2", "iso-27001", "iso-27017", "csa-star", "gdpr"],
    divisions: ["cybersecurity-compliance", "ai-security", "ai-solutions", "custom-software-development"],
    contactService: "compliance",
  },
  {
    id: "enterprise",
    title: "Enterprise Organizations",
    summary:
      "Larger organizations adopting AI need governance, supplier review and a safe way to roll it out across teams.",
    needs: [
      "AI governance, policy and risk management",
      "Security review of internal AI assistants and agents",
      "Control mapping across several frameworks",
      "Integrations and automation across existing systems",
    ],
    frameworks: ["iso-27001", "iso-22301", "iso-27701", "nca-ecc", "gdpr"],
    divisions: ["ai-security", "cybersecurity-compliance", "ai-solutions"],
    contactService: "ai-security",
  },
  {
    id: "startups",
    title: "Startups & Growing Businesses",
    summary:
      "Growing companies need to look trustworthy to larger customers before they have a security team.",
    needs: [
      "A right-sized security baseline and first policies",
      "A clear route to SOC 2 or ISO 27001 when customers ask",
      "A first product version built with security in from the start",
      "AI features that don't create risks you can't explain",
    ],
    frameworks: ["soc-2", "iso-27001", "gdpr"],
    divisions: ["cybersecurity-compliance", "custom-software-development", "ai-solutions"],
    contactService: "cybersecurity",
  },
];
