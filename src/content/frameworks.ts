/**
 * Frameworks and regulations we support. Each entry drives a page under
 * /frameworks/[slug], the home page overview and the sitemap.
 *
 * Accuracy rules:
 * - Describe what the framework is and who publishes it. Do not claim Code
 *   Velocity is certified, accredited or "compliant with" anything.
 * - Say who performs the formal assurance step (certification body, CPA firm,
 *   assessor, regulator). We prepare you for it. We never perform it.
 * - Regulations change. Keep wording general where a detail may move, and
 *   have the compliance specialist review this file before editing figures.
 */

export type FrameworkCategory = "security" | "privacy" | "assurance" | "saudi";

export const FRAMEWORK_CATEGORIES: Record<
  FrameworkCategory,
  { title: string; summary: string }
> = {
  security: {
    title: "Information security & resilience",
    summary: "Management-system standards for securing information, keeping the business running and securing the cloud.",
  },
  privacy: {
    title: "Privacy & data protection",
    summary: "Laws and standards on how personal and health data is collected, used, shared and protected.",
  },
  assurance: {
    title: "Assurance reports & payments",
    summary: "Independent reports and standards that customers and card networks ask suppliers to show.",
  },
  saudi: {
    title: "Saudi regulatory frameworks",
    summary: "Requirements set by Saudi regulators for financial institutions, critical sectors and licensed lenders.",
  },
};

export type Framework = {
  slug: string;
  /** Short label, as written on the site. */
  name: string;
  fullName: string;
  category: FrameworkCategory;
  /** Who publishes or enforces it. */
  issuer: string;
  /** One or two sentences for cards and meta descriptions. */
  summary: string;
  what: string[];
  appliesTo: string[];
  controlAreas: { title: string; body: string }[];
  support: string[];
  deliverables: string[];
  /** Who performs the formal step, and that it is not us. */
  formalStep: string;
  /** Slugs of related framework pages. */
  related: string[];
  metaTitle: string;
  metaDescription: string;
  /** Page label above the title, e.g. "Framework" or "Regulation". */
  kind: string;
};

export const frameworks: Framework[] = [
  {
    slug: "iso-27001",
    name: "ISO 27001",
    fullName: "ISO/IEC 27001: Information Security Management Systems",
    category: "security",
    kind: "Framework",
    issuer: "International Organization for Standardization (ISO) and IEC",
    summary:
      "The international standard for running an information security management system (ISMS): a managed, documented way to find security risks and keep them under control.",
    what: [
      "ISO 27001 does not hand you a fixed list of tools to buy. It asks you to set up a management system: understand your context, assess your information security risks, choose controls to treat them, and review the whole thing regularly.",
      "The current edition, ISO/IEC 27001:2022, has management-system clauses on context, leadership, planning, support, operation, performance evaluation and improvement, plus an Annex A reference set of 93 controls in four themes: organizational, people, physical and technological.",
    ],
    appliesTo: [
      "SaaS and technology companies answering customer security questionnaires",
      "Service providers who handle other companies' data",
      "Organizations whose tenders or contracts ask for ISO 27001",
      "Any business that wants a structured, auditable security program",
    ],
    controlAreas: [
      { title: "Scope and context", body: "Which parts of the business, systems and locations the ISMS covers, and who has an interest in it." },
      { title: "Risk assessment and treatment", body: "A repeatable method to identify risks, decide how to treat each one and record the decision." },
      { title: "Statement of Applicability", body: "A document listing which Annex A controls apply, which do not and why." },
      { title: "Policies and operational controls", body: "Access control, supplier management, secure development, logging, incident response and more." },
      { title: "Internal audit and management review", body: "The system checks itself and leadership reviews the results on a schedule." },
    ],
    support: [
      "Define the ISMS scope and a workable risk method",
      "Run the risk assessment and draft the risk treatment plan",
      "Write policies and procedures that match how you work",
      "Draft the Statement of Applicability",
      "Help your engineers put technical controls in place",
      "Prepare for the internal audit, management review and external audit",
    ],
    deliverables: [
      "Gap assessment against ISO 27001",
      "Risk register and treatment plan",
      "Draft Statement of Applicability",
      "Policy and procedure set",
      "Implementation roadmap and audit readiness summary",
    ],
    formalStep:
      "Certification is awarded to your organization by an accredited certification body after a two-stage audit, with surveillance audits in later years. Code Velocity is not a certification body and cannot certify you. We help you prepare.",
    related: ["iso-27701", "iso-27017", "iso-22301", "soc-2"],
    metaTitle: "ISO 27001 Consulting and Readiness Support",
    metaDescription:
      "ISO 27001 consulting: gap assessment, risk assessment, policies, Statement of Applicability and audit preparation. We prepare you for certification by an accredited body.",
  },
  {
    slug: "iso-22301",
    name: "ISO 22301",
    fullName: "ISO 22301: Business Continuity Management Systems",
    category: "security",
    kind: "Framework",
    issuer: "International Organization for Standardization (ISO)",
    summary:
      "The international standard for business continuity: planning so critical services keep running, or recover quickly, when something disrupts them.",
    what: [
      "ISO 22301 sets out how to build a business continuity management system (BCMS). You work out which activities matter most, how long you can be without them, what could interrupt them and how you would carry on or recover.",
      "Disruptions can be a cyber attack, a supplier failure, a power or cloud outage, or loss of key staff. The standard treats them all the same way: plan, test, learn and improve.",
    ],
    appliesTo: [
      "Financial services, payments and fintech",
      "SaaS providers with uptime commitments to customers",
      "Healthcare and other organizations where downtime causes harm",
      "Companies whose regulators or customers ask for continuity plans",
    ],
    controlAreas: [
      { title: "Business impact analysis", body: "Which services are critical, and how much downtime and data loss each can tolerate." },
      { title: "Risk assessment", body: "The threats that could interrupt those services and how likely they are." },
      { title: "Continuity strategies and plans", body: "Documented plans for incident response, continuity and recovery, with named owners." },
      { title: "Exercising and testing", body: "Regular drills, so plans work when they are needed and not just on paper." },
      { title: "Evaluation and improvement", body: "Reviews and corrective action after tests and real incidents." },
    ],
    support: [
      "Run a business impact analysis with your team",
      "Define recovery time and recovery point targets",
      "Write continuity and recovery plans",
      "Design and run a tabletop exercise",
      "Align continuity work with your ISO 27001 or regulator requirements",
    ],
    deliverables: [
      "Business impact analysis report",
      "Continuity and recovery plans",
      "Exercise plan and results summary",
      "Improvement roadmap",
    ],
    formalStep:
      "Certification to ISO 22301 is carried out by an accredited certification body. We prepare your documentation, plans and testing, but we do not certify.",
    related: ["iso-27001", "sama-csf", "nca-ecc"],
    metaTitle: "ISO 22301 Business Continuity Consulting",
    metaDescription:
      "ISO 22301 business continuity support: business impact analysis, continuity and recovery plans, exercises and audit preparation.",
  },
  {
    slug: "iso-27701",
    name: "ISO 27701",
    fullName: "ISO/IEC 27701: Privacy Information Management",
    category: "privacy",
    kind: "Framework",
    issuer: "International Organization for Standardization (ISO) and IEC",
    summary:
      "A privacy extension to information security management: it adds requirements and controls for organizations that handle personal data, whether as controller or processor.",
    what: [
      "ISO 27701 builds on ISO 27001 and 27002 and adds privacy-specific requirements: how personal data is collected, used, retained, shared and deleted, and how people's rights are handled.",
      "It gives a structured way to show you manage privacy, and helps organise the evidence behind laws such as the GDPR and the Saudi PDPL. Following the standard does not by itself mean you comply with any law.",
    ],
    appliesTo: [
      "Companies that process personal data for customers, as processors",
      "Organizations that decide why and how personal data is used, as controllers",
      "Businesses with an ISO 27001 system who want to extend it to privacy",
    ],
    controlAreas: [
      { title: "Privacy governance", body: "Roles, accountability and a record of what personal data you process and why." },
      { title: "Controller obligations", body: "Purpose, lawful basis, consent, privacy notices and handling of people's requests." },
      { title: "Processor obligations", body: "Acting only on documented instructions, supplier controls and breach notification to customers." },
      { title: "Security of personal data", body: "Controls from your information security system applied to personal data specifically." },
    ],
    support: [
      "Map the personal data you hold and where it flows",
      "Extend your ISMS documents with privacy requirements",
      "Prepare privacy notices, records of processing and request handling procedures",
      "Map the standard to GDPR, PDPL or other laws you must meet",
    ],
    deliverables: [
      "Personal data inventory and flow map",
      "Privacy gap assessment",
      "Privacy policy and procedure set",
      "Mapping to applicable privacy laws",
    ],
    formalStep:
      "Certification is awarded by an accredited certification body. We help you prepare and do not issue certificates. Legal advice on whether you meet a specific law should come from qualified counsel.",
    related: ["iso-27001", "gdpr", "pdpl", "iso-27018"],
    metaTitle: "ISO 27701 Privacy Information Management Consulting",
    metaDescription:
      "ISO 27701 consulting: extend ISO 27001 with privacy controls, map to GDPR and Saudi PDPL, and prepare for audit.",
  },
  {
    slug: "iso-27017",
    name: "ISO 27017",
    fullName: "ISO/IEC 27017: Cloud Security Controls",
    category: "security",
    kind: "Framework",
    issuer: "International Organization for Standardization (ISO) and IEC",
    summary:
      "A code of practice adding cloud-specific security guidance to ISO 27002, for both cloud providers and the customers who use them.",
    what: [
      "ISO 27017 recognises that cloud security is a shared job. It gives guidance for cloud service providers and cloud service customers, covering who is responsible for what.",
      "It is usually used alongside ISO 27001, by companies that either sell cloud services or build their products on a public cloud.",
    ],
    appliesTo: [
      "SaaS, PaaS and IaaS providers",
      "Companies running customer workloads on public cloud",
      "Customers who must show they use cloud services securely",
    ],
    controlAreas: [
      { title: "Shared responsibility", body: "A clear split of security duties between provider and customer, written down." },
      { title: "Tenant separation", body: "Keeping each customer's data and workloads apart in shared environments." },
      { title: "Virtual environment hardening", body: "Secure configuration of virtual machines, containers and storage." },
      { title: "Administrator operations", body: "Controlled and logged privileged access to cloud management." },
      { title: "Customer monitoring and data removal", body: "Customers can see relevant activity, and data is removed correctly on exit." },
    ],
    support: [
      "Review your cloud setup against the cloud-specific guidance",
      "Document the shared responsibility split with your cloud provider",
      "Check tenant isolation and administrator access in your own platform",
      "Fold the controls into your ISO 27001 documentation",
    ],
    deliverables: [
      "Cloud security gap assessment",
      "Shared responsibility matrix",
      "Control implementation notes for your engineers",
    ],
    formalStep:
      "ISO 27017 controls are normally assessed as part of an ISO 27001 certification audit by an accredited certification body. We prepare the work and do not certify.",
    related: ["iso-27001", "iso-27018", "csa-star", "soc-2"],
    metaTitle: "ISO 27017 Cloud Security Controls Support",
    metaDescription:
      "ISO 27017 cloud security support: shared responsibility, tenant separation, cloud hardening and readiness alongside ISO 27001.",
  },
  {
    slug: "iso-27018",
    name: "ISO 27018",
    fullName: "ISO/IEC 27018: Protecting Personal Data in the Cloud",
    category: "privacy",
    kind: "Framework",
    issuer: "International Organization for Standardization (ISO) and IEC",
    summary:
      "A code of practice for protecting personally identifiable information in public cloud services, for providers acting as processors of that data.",
    what: [
      "ISO 27018 gives guidance for cloud providers who process personal data on behalf of customers. It adds privacy controls on top of the ISO 27002 security controls.",
      "Its themes include acting only on the customer's instructions, being open about where data is and who handles it, and returning or deleting data properly.",
    ],
    appliesTo: [
      "SaaS and cloud providers that store or process customers' personal data",
      "Companies whose customers ask for evidence of privacy controls in the cloud",
    ],
    controlAreas: [
      { title: "Customer instructions and purpose", body: "Personal data is used only for the purposes the customer has set." },
      { title: "Transparency", body: "Customers can learn where data is stored and which subprocessors are involved." },
      { title: "Disclosure and notification", body: "Handling of legal requests for data, and telling customers about breaches." },
      { title: "Return, transfer and deletion", body: "Data can be returned or securely deleted when the contract ends." },
    ],
    support: [
      "Map where personal data sits in your cloud service",
      "Review customer terms and processor commitments",
      "Prepare subprocessor and deletion procedures",
      "Align the controls with your ISO 27001 or ISO 27701 work",
    ],
    deliverables: [
      "Personal data in the cloud: gap assessment",
      "Processor procedures and templates",
      "Evidence checklist",
    ],
    formalStep:
      "ISO 27018 is typically assessed with an ISO 27001 audit by an accredited certification body. We prepare, we do not certify.",
    related: ["iso-27017", "iso-27701", "gdpr", "pdpl"],
    metaTitle: "ISO 27018 Cloud Privacy Controls Support",
    metaDescription:
      "ISO 27018 support for cloud providers: personal data in the cloud, processor controls, subprocessors, deletion and audit preparation.",
  },
  {
    slug: "soc-2",
    name: "SOC 2",
    fullName: "SOC 2: Trust Services Criteria Report",
    category: "assurance",
    kind: "Assurance report",
    issuer: "American Institute of CPAs (AICPA)",
    summary:
      "An independent report, written by a licensed CPA firm, on how well a service organization's controls meet the AICPA Trust Services Criteria.",
    what: [
      "SOC 2 is not a certificate. It is an attestation report. An independent CPA firm tests your controls and gives its opinion in a report that you can share with customers under NDA.",
      "Security is always included. You may add availability, processing integrity, confidentiality and privacy. A Type 1 report looks at whether controls are designed properly at a point in time. A Type 2 report looks at whether they worked over a period, often several months.",
    ],
    appliesTo: [
      "SaaS and cloud companies selling to US and international enterprises",
      "Data processors and managed service providers",
      "Companies whose customers' security teams ask for a SOC 2 report",
    ],
    controlAreas: [
      { title: "Security (common criteria)", body: "Access control, change management, risk assessment, monitoring, incident response and vendor management." },
      { title: "Availability", body: "Capacity, backup, recovery and uptime commitments, when in scope." },
      { title: "Confidentiality", body: "Protecting information marked confidential through its life, when in scope." },
      { title: "Processing integrity", body: "Processing is complete, accurate and authorised, when in scope." },
      { title: "Privacy", body: "How personal information is collected, used, kept and disposed of, when in scope." },
    ],
    support: [
      "Decide which criteria and report type fit your customers",
      "Run a readiness assessment against the criteria",
      "Write policies and design controls that suit your size",
      "Set up evidence collection so the audit period runs smoothly",
      "Prepare your team for the auditor's questions",
    ],
    deliverables: [
      "SOC 2 scoping memo",
      "Readiness gap assessment",
      "Control matrix and policy set",
      "Evidence calendar and checklist",
      "Remediation roadmap before the audit window opens",
    ],
    formalStep:
      "Only a licensed CPA firm can issue a SOC 2 report. Code Velocity is not a CPA firm and cannot issue SOC 2 reports, attestations or opinions. We prepare you and work alongside the auditor you choose.",
    related: ["iso-27001", "soc-1", "csa-star", "iso-27017"],
    metaTitle: "SOC 2 Readiness and Implementation Support",
    metaDescription:
      "SOC 2 readiness consulting: scoping, gap assessment, controls, policies and evidence collection ahead of your CPA firm's audit.",
  },
  {
    slug: "soc-1",
    name: "SOC 1",
    fullName: "SOC 1: Controls Relevant to Financial Reporting",
    category: "assurance",
    kind: "Assurance report",
    issuer: "American Institute of CPAs (AICPA)",
    summary:
      "An independent report on a service organization's controls that matter to its customers' financial reporting.",
    what: [
      "SOC 1 is for service providers whose work can affect their customers' financial statements, such as payroll, billing, payment processing or outsourced finance operations.",
      "Unlike SOC 2, which uses fixed criteria, a SOC 1 report is built around control objectives that management defines for the specific service. Like SOC 2, it comes as Type 1 or Type 2 and is issued by a CPA firm.",
    ],
    appliesTo: [
      "Payroll, billing and payment service providers",
      "Outsourced finance and accounting services",
      "Platforms that process transactions for their customers",
    ],
    controlAreas: [
      { title: "Control objectives", body: "Written objectives that describe what the service must achieve for customers' financial reporting." },
      { title: "Transaction processing controls", body: "Accuracy, completeness and authorisation of the transactions you handle." },
      { title: "IT general controls", body: "Access, change management and operations for the systems that process the data." },
      { title: "Complementary user entity controls", body: "What customers must do on their side for your controls to work." },
    ],
    support: [
      "Work out whether SOC 1, SOC 2 or both are what customers need",
      "Draft control objectives and the system description",
      "Assess IT general controls and transaction controls",
      "Prepare evidence and brief your team for the audit",
    ],
    deliverables: [
      "SOC 1 scoping memo",
      "Draft control objectives and control matrix",
      "Readiness gap assessment and roadmap",
    ],
    formalStep:
      "SOC 1 reports are issued only by licensed CPA firms. Code Velocity does not issue SOC reports or opinions. We help you get ready.",
    related: ["soc-2", "iso-27001", "pci-dss"],
    metaTitle: "SOC 1 Readiness Support for Service Organizations",
    metaDescription:
      "SOC 1 readiness support: control objectives, IT general controls and evidence preparation before your CPA firm's examination.",
  },
  {
    slug: "pci-dss",
    name: "PCI DSS",
    fullName: "PCI DSS: Payment Card Industry Data Security Standard",
    category: "assurance",
    kind: "Standard",
    issuer: "PCI Security Standards Council",
    summary:
      "The security standard that applies to any organization that stores, processes or transmits payment card data, or can affect its security.",
    what: [
      "PCI DSS is set by the PCI Security Standards Council and enforced through contracts with card brands and acquiring banks. It sets technical and operational requirements for protecting cardholder data.",
      "The current version, 4.0.1, is organised into twelve principal requirements. How you prove compliance depends on how many transactions you handle and what your acquirer requires: a self-assessment questionnaire or a formal assessment by a Qualified Security Assessor.",
    ],
    appliesTo: [
      "Merchants taking card payments online or in person",
      "Payment service providers and fintechs",
      "SaaS platforms that handle card data or can affect its security",
    ],
    controlAreas: [
      { title: "Network and system security", body: "Firewalls, secure configuration and segmentation of the cardholder data environment." },
      { title: "Protect account data", body: "Minimising what you store and encrypting what you must keep." },
      { title: "Vulnerability management", body: "Patching, anti-malware and secure development practices." },
      { title: "Access control", body: "Need-to-know access, strong authentication and physical security." },
      { title: "Monitoring and testing", body: "Logging, regular scanning and testing of security controls." },
      { title: "Policies and risk management", body: "Documented policies, awareness training and incident response." },
    ],
    support: [
      "Establish which PCI scope and validation route apply to you",
      "Reduce scope, for example with hosted payment pages and tokenization",
      "Run a gap assessment against the requirements",
      "Help your engineers build and configure compliant systems",
      "Prepare evidence for the self-assessment or the assessor",
    ],
    deliverables: [
      "Scope and data-flow review",
      "PCI DSS gap assessment",
      "Remediation roadmap",
      "Policy and procedure set",
      "Evidence checklist for your validation route",
    ],
    formalStep:
      "Validation is done by you through a self-assessment questionnaire, or by a Qualified Security Assessor for larger scopes. Code Velocity is not a QSA and does not issue a Report on Compliance or Attestation of Compliance. We help you prepare.",
    related: ["iso-27001", "soc-1", "soc-2"],
    metaTitle: "PCI DSS Readiness and Scope Reduction Support",
    metaDescription:
      "PCI DSS readiness support: scope review, gap assessment, scope reduction and evidence preparation before self-assessment or QSA review.",
  },
  {
    slug: "csa-star",
    name: "CSA STAR",
    fullName: "CSA STAR: Security, Trust, Assurance and Risk Registry",
    category: "assurance",
    kind: "Program",
    issuer: "Cloud Security Alliance (CSA)",
    summary:
      "A cloud assurance program built on the Cloud Controls Matrix, where providers publish how they meet cloud security controls.",
    what: [
      "The CSA STAR registry lets cloud providers publish their security posture so customers can compare them. It is based on the Cloud Controls Matrix (CCM), a set of cloud-specific security controls, and the Consensus Assessments Initiative Questionnaire (CAIQ).",
      "Level 1 is a self-assessment that the provider publishes. Level 2 adds a third-party audit, either as an attestation based on SOC 2 or a certification based on ISO 27001.",
    ],
    appliesTo: [
      "SaaS, PaaS and IaaS providers",
      "Cloud companies answering many customer security questionnaires",
    ],
    controlAreas: [
      { title: "Cloud Controls Matrix domains", body: "Governance, identity and access, data security, application security, logging, supply chain and more." },
      { title: "CAIQ self-assessment", body: "A standard questionnaire that answers common customer due-diligence questions once." },
      { title: "Mapping to other standards", body: "CCM maps to ISO 27001, SOC 2 and other frameworks, so work can be reused." },
    ],
    support: [
      "Complete and review the CAIQ self-assessment",
      "Map your controls to the CCM and to your other frameworks",
      "Prepare for a Level 2 audit if customers ask for it",
    ],
    deliverables: [
      "Completed CAIQ draft for your review",
      "CCM control mapping",
      "Gap list and roadmap",
    ],
    formalStep:
      "Level 2 assessments are performed by qualified third-party auditors, not by Code Velocity. Level 1 is a self-assessment published by you. We help you prepare accurate answers.",
    related: ["iso-27017", "iso-27001", "soc-2"],
    metaTitle: "CSA STAR and Cloud Controls Matrix Support",
    metaDescription:
      "CSA STAR support for cloud providers: CAIQ self-assessment, Cloud Controls Matrix mapping and preparation for third-party assessment.",
  },
  {
    slug: "gdpr",
    name: "GDPR",
    fullName: "General Data Protection Regulation (EU) 2016/679",
    category: "privacy",
    kind: "Regulation",
    issuer: "European Union",
    summary:
      "The EU law on processing personal data. It applies to organizations anywhere that offer goods or services to people in the EU or monitor their behavior.",
    what: [
      "The GDPR sets rules for collecting and using personal data: you need a lawful basis, you must be open about what you do, you must protect the data and you must respect people's rights over it.",
      "It applies by location of the people, not of the company. A business based outside Europe can be covered if it serves or monitors people in the EU. The UK has its own version, the UK GDPR, with similar requirements.",
    ],
    appliesTo: [
      "Any organization offering goods or services to people in the EU or EEA",
      "Companies monitoring the behavior of people in the EU, such as through analytics",
      "Processors handling personal data for EU customers",
    ],
    controlAreas: [
      { title: "Lawful basis and transparency", body: "A valid reason for each use of personal data and clear privacy notices." },
      { title: "Records of processing", body: "A written record of what personal data you hold, why and where it goes." },
      { title: "Data subject rights", body: "Handling requests for access, correction, deletion and objection within the deadlines." },
      { title: "Data protection impact assessments", body: "Assessing high-risk processing, which can include some uses of AI, before it starts." },
      { title: "Security and breach notification", body: "Appropriate technical and organizational measures, and reporting qualifying breaches to the authority within 72 hours." },
      { title: "Processors and international transfers", body: "Contracts with suppliers and a valid mechanism when data leaves the EU." },
    ],
    support: [
      "Map the personal data you collect and where it flows",
      "Run a GDPR gap assessment",
      "Prepare records of processing, privacy notices and request procedures",
      "Review processor contracts and data transfer arrangements",
      "Support impact assessments for new products and AI features",
    ],
    deliverables: [
      "Data inventory and flow map",
      "GDPR gap assessment",
      "Record of processing activities draft",
      "Privacy notice and procedure drafts",
      "Remediation roadmap",
    ],
    formalStep:
      "There is no GDPR certificate that proves you comply, and supervisory authorities decide on enforcement. Code Velocity provides readiness and implementation support, not legal advice. Questions on legal interpretation should go to qualified counsel.",
    related: ["pdpl", "iso-27701", "iso-27018", "hipaa"],
    metaTitle: "GDPR Compliance Consulting and Readiness Support",
    metaDescription:
      "GDPR compliance consulting: data mapping, gap assessment, records of processing, privacy notices, DPIAs and processor reviews.",
  },
  {
    slug: "hipaa",
    name: "HIPAA",
    fullName: "Health Insurance Portability and Accountability Act",
    category: "privacy",
    kind: "Regulation",
    issuer: "US Department of Health and Human Services (HHS)",
    summary:
      "The US law that protects health information held by healthcare providers, health plans and the companies that work for them.",
    what: [
      "HIPAA's Privacy Rule, Security Rule and Breach Notification Rule protect protected health information (PHI). The Security Rule requires administrative, physical and technical safeguards for electronic PHI, and a documented risk analysis sits at its center.",
      "The law applies to covered entities (providers, health plans and clearinghouses) and to business associates, which includes software and cloud vendors who handle PHI for them. Business associates sign a Business Associate Agreement.",
    ],
    appliesTo: [
      "Healthcare providers and clinics",
      "Health plans and healthcare clearinghouses",
      "Software, cloud and AI vendors handling PHI for covered entities",
    ],
    controlAreas: [
      { title: "Risk analysis and management", body: "A documented, enterprise-wide assessment of risks to electronic PHI, and a plan to reduce them." },
      { title: "Administrative safeguards", body: "Policies, workforce training, access management and incident procedures." },
      { title: "Physical safeguards", body: "Facility and device protection." },
      { title: "Technical safeguards", body: "Unique user IDs, access control, audit logs, integrity controls and transmission security." },
      { title: "Business associate agreements", body: "Contracts that bind vendors to protect PHI." },
      { title: "Breach notification", body: "Notifying affected people and regulators when unsecured PHI is breached." },
    ],
    support: [
      "Run a HIPAA security risk analysis with your team",
      "Identify gaps against the Privacy and Security Rules",
      "Prepare policies, training material and incident procedures",
      "Review how PHI flows through your software, including AI features",
      "Build access control and audit logging into your applications",
    ],
    deliverables: [
      "HIPAA security risk analysis",
      "Gap assessment and remediation roadmap",
      "Policy and procedure set",
      "PHI data-flow map",
      "Vendor and BAA checklist",
    ],
    formalStep:
      "HHS does not certify organizations as HIPAA compliant, and there is no official HIPAA certification. Anyone claiming otherwise is selling something else. Code Velocity provides readiness and implementation support and does not give legal advice.",
    related: ["gdpr", "iso-27001", "soc-2"],
    metaTitle: "HIPAA Compliance Consulting and Readiness Support",
    metaDescription:
      "HIPAA compliance consulting: security risk analysis, gap assessment, policies and secure software for healthcare organizations and their vendors.",
  },
  {
    slug: "pdpl",
    name: "PDPL",
    fullName: "Saudi Personal Data Protection Law (PDPL)",
    category: "privacy",
    kind: "Regulation",
    issuer: "Saudi Data and Artificial Intelligence Authority (SDAIA)",
    summary:
      "Saudi Arabia's personal data protection law, which sets rules for collecting, using, sharing and transferring personal data about people in the Kingdom.",
    what: [
      "The PDPL governs how personal data is processed. It covers lawful grounds for processing, people's rights over their data, security, breach notification and conditions for sending data outside the Kingdom. SDAIA is the competent authority and the law is supported by implementing regulations.",
      "It applies to processing in Saudi Arabia and can also reach organizations outside it that process personal data of people in the Kingdom. Its approach has similarities to the GDPR, but details differ, so mapping one to the other needs care.",
    ],
    appliesTo: [
      "Organizations in Saudi Arabia that collect or use personal data",
      "Foreign companies serving customers in the Kingdom",
      "Processors and cloud providers handling such data",
      "Healthcare, financial and technology businesses with large personal datasets",
    ],
    controlAreas: [
      { title: "Lawful grounds and consent", body: "A valid basis for each use of personal data, and consent handled correctly where it is needed." },
      { title: "Privacy notices", body: "Telling people what you collect, why and who receives it." },
      { title: "Data subject rights", body: "Procedures for requests to access, correct or delete personal data." },
      { title: "Retention and minimisation", body: "Collecting only what you need and keeping it only as long as necessary." },
      { title: "Security and breach notification", body: "Technical and organizational protection, and notifying the authority and people when required." },
      { title: "Cross-border transfers", body: "Meeting the conditions for transferring personal data outside the Kingdom." },
    ],
    support: [
      "Map the personal data you process and who can access it",
      "Run a PDPL gap assessment",
      "Prepare privacy notices, request handling and retention procedures",
      "Review supplier and cross-border transfer arrangements",
      "Build privacy controls into your applications and AI features",
    ],
    deliverables: [
      "Personal data inventory",
      "PDPL gap assessment",
      "Privacy policy and procedure drafts",
      "Transfer and supplier review notes",
      "Remediation roadmap",
    ],
    formalStep:
      "Compliance with the PDPL is determined by SDAIA, not by a certificate. Code Velocity provides readiness and implementation support, not legal advice. Confirm current legal requirements and interpretations with qualified Saudi counsel.",
    related: ["gdpr", "iso-27701", "sama-csf", "nca-ecc"],
    metaTitle: "Saudi PDPL Compliance Consulting and Readiness",
    metaDescription:
      "Saudi PDPL compliance consulting: personal data mapping, gap assessment, privacy notices, data subject rights and cross-border transfer review.",
  },
  {
    slug: "sama-csf",
    name: "SAMA CSF",
    fullName: "SAMA Cyber Security Framework",
    category: "saudi",
    kind: "Regulatory framework",
    issuer: "Saudi Central Bank (SAMA)",
    summary:
      "The cybersecurity framework that the Saudi Central Bank requires of the financial institutions it regulates.",
    what: [
      "SAMA's Cyber Security Framework sets the minimum cybersecurity controls for SAMA-regulated financial institutions. It is organised into four main domains: cybersecurity leadership and governance, cybersecurity risk management and compliance, cybersecurity operations and technology, and third-party cybersecurity.",
      "Organizations assess themselves against the framework's controls and maturity levels, and SAMA reviews the results. The aim is to show not only that controls exist, but that they are defined, applied and improved over time.",
    ],
    appliesTo: [
      "Banks and other SAMA-regulated financial institutions",
      "Insurance and finance companies under SAMA oversight",
      "Payment and fintech firms operating under SAMA licences",
      "Technology suppliers who serve these institutions and are asked to meet its requirements",
    ],
    controlAreas: [
      { title: "Cybersecurity leadership and governance", body: "Strategy, policies, roles, awareness and the program's oversight by management." },
      { title: "Risk management and compliance", body: "Risk assessment, regulatory compliance tracking, audit and review." },
      { title: "Operations and technology", body: "Asset and access management, secure configuration, logging, vulnerability management and incident handling." },
      { title: "Third-party cybersecurity", body: "Supplier due diligence, contracts and ongoing oversight, including cloud and outsourcing." },
    ],
    support: [
      "Assess your current controls against the framework and its maturity levels",
      "Prepare policies, standards and procedures",
      "Map SAMA CSF requirements to ISO 27001 and your existing controls",
      "Create a remediation roadmap aimed at the maturity level you need",
      "Prepare evidence for self-assessment and SAMA review",
    ],
    deliverables: [
      "SAMA CSF gap assessment with maturity scoring",
      "Control mapping to ISO 27001 and other frameworks",
      "Policy and procedure set",
      "Remediation roadmap and evidence checklist",
    ],
    formalStep:
      "SAMA sets the framework and reviews compliance. Code Velocity is not affiliated with SAMA, is not a SAMA-approved assessor and cannot provide a compliance opinion on SAMA's behalf. We provide readiness support. Confirm the current framework version and your obligations with SAMA.",
    related: ["nca-ecc", "iso-27001", "pdpl", "sama-microfinance-licensing"],
    metaTitle: "SAMA CSF Compliance Readiness and Gap Assessment",
    metaDescription:
      "SAMA Cyber Security Framework consulting: gap assessment, maturity scoring, control mapping to ISO 27001 and remediation roadmaps for Saudi financial institutions.",
  },
  {
    slug: "nca-ecc",
    name: "NCA ECC",
    fullName: "NCA Essential Cybersecurity Controls (ECC)",
    category: "saudi",
    kind: "Regulatory framework",
    issuer: "Saudi National Cybersecurity Authority (NCA)",
    summary:
      "The baseline set of cybersecurity controls from Saudi Arabia's National Cybersecurity Authority for government bodies and organizations in critical sectors.",
    what: [
      "The Essential Cybersecurity Controls (ECC) set the minimum cybersecurity requirements for organizations in Saudi Arabia, particularly government bodies and operators of critical national infrastructure. The framework is organised into five main domains: cybersecurity governance, cybersecurity defense, cybersecurity resilience, third-party and cloud computing cybersecurity, and industrial control systems cybersecurity.",
      "NCA publishes related controls for specific needs, such as cloud and critical systems. Which apply to you depends on your sector and the services you provide.",
    ],
    appliesTo: [
      "Government entities and their suppliers",
      "Organizations that own or operate critical national infrastructure",
      "Private sector companies in regulated or critical sectors",
      "Suppliers asked to show ECC alignment in tenders",
    ],
    controlAreas: [
      { title: "Cybersecurity governance", body: "Strategy, policies, roles, risk management and awareness." },
      { title: "Cybersecurity defense", body: "Asset and identity management, network and email protection, vulnerability management, logging and incident handling." },
      { title: "Cybersecurity resilience", body: "Continuity and recovery aspects of cybersecurity." },
      { title: "Third-party and cloud", body: "Requirements on suppliers, outsourcing and cloud hosting." },
      { title: "Industrial control systems", body: "Protection of operational technology where it applies." },
    ],
    support: [
      "Assess where you stand against the controls that apply to you",
      "Write policies, standards and procedures aligned to the framework",
      "Plan and track remediation across the domains",
      "Prepare evidence for NCA assessment or customer review",
      "Help engineers implement technical controls in your applications and cloud setup",
    ],
    deliverables: [
      "ECC gap assessment",
      "Policy, standard and procedure set",
      "Control mapping to ISO 27001 and related frameworks",
      "Remediation roadmap and evidence checklist",
    ],
    formalStep:
      "NCA defines the controls and evaluates organizations. Code Velocity is not affiliated with NCA and is not an NCA-accredited assessor. We provide readiness support only. Confirm the current version and scope with NCA.",
    related: ["sama-csf", "iso-27001", "pdpl", "iso-22301"],
    metaTitle: "NCA ECC Compliance Readiness Support",
    metaDescription:
      "NCA Essential Cybersecurity Controls consulting: gap assessment, policy development, control mapping and remediation planning for Saudi organizations and suppliers.",
  },
  {
    slug: "sama-microfinance-licensing",
    name: "SAMA Microfinance Licensing",
    fullName: "SAMA Microfinance Licensing: Regulatory Advisory",
    category: "saudi",
    kind: "Regulatory advisory",
    issuer: "Saudi Central Bank (SAMA)",
    summary:
      "Advisory support for organizations preparing to apply for, or maintain, a microfinance licence from the Saudi Central Bank.",
    what: [
      "Operating a microfinance business in Saudi Arabia requires authorization from the Saudi Central Bank. Applications are reviewed against SAMA's published rules, and applicants need to show sound governance, risk management, technology and cybersecurity arrangements.",
      "Our role is regulatory advisory and preparation. We help you organise the information, policies and technology controls that an application and later supervision are likely to ask about, so you go in prepared.",
    ],
    appliesTo: [
      "Founders and companies planning to apply for a microfinance licence",
      "Licensed microfinance providers preparing for supervision",
      "Fintech teams building lending platforms for Saudi microfinance",
    ],
    controlAreas: [
      { title: "Governance and risk", body: "Board and management structure, roles, policies and risk management." },
      { title: "Cybersecurity and technology", body: "Security controls and IT arrangements, aligned with SAMA's cybersecurity expectations." },
      { title: "Data protection", body: "Handling customer data in line with the PDPL." },
      { title: "Operational resilience", body: "Business continuity, outsourcing and supplier arrangements." },
      { title: "Application documentation", body: "Organising the plans and evidence the authority asks for." },
    ],
    support: [
      "Review your application readiness from a cybersecurity, technology and data protection perspective",
      "Prepare policies and procedures for those areas",
      "Map controls to SAMA CSF and the PDPL where they apply",
      "Build or review the technology platform with security and privacy in mind",
    ],
    deliverables: [
      "Readiness review for the technology and cybersecurity sections",
      "Policy and procedure set",
      "Control mapping and remediation roadmap",
      "Checklist of information to prepare for the application",
    ],
    formalStep:
      "Licensing decisions are made by SAMA alone. Code Velocity is not affiliated with SAMA, cannot guarantee approval and does not give legal advice. Licensing requirements change, so we confirm current rules with SAMA and your legal counsel before you rely on any advice.",
    related: ["sama-csf", "pdpl", "nca-ecc", "iso-27001"],
    metaTitle: "SAMA Microfinance Licensing Regulatory Advisory",
    metaDescription:
      "Regulatory advisory for SAMA microfinance licensing: readiness review, cybersecurity and data protection policies, control mapping and application preparation.",
  },
];

export function getFramework(slug: string) {
  return frameworks.find((framework) => framework.slug === slug);
}

export function frameworksInCategory(category: FrameworkCategory) {
  return frameworks.filter((framework) => framework.category === category);
}

export const FRAMEWORK_CATEGORY_ORDER: FrameworkCategory[] = ["security", "privacy", "assurance", "saudi"];
