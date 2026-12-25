/**
 * Illustrative sample deliverables for /demonstrations and the service pages.
 *
 * Everything here is fictional. "Example Co" is not a real organization and no
 * row describes a real engagement. The pages that show this data label it as
 * illustrative. Do not replace it with real client details.
 */

export type SampleTableData = {
  id: string;
  title: string;
  /** Pill text shown above the title. */
  label: string;
  intro: string;
  columns: string[];
  rows: string[][];
  note?: string;
};

export const SAMPLE_ORG = "Example Co";

export const sampleDeliverables: SampleTableData[] = [
  {
    id: "gap-assessment",
    title: "ISO 27001 gap assessment: sample format",
    label: "Sample report. Fictional organization.",
    intro:
      "An excerpt of the kind of table a gap assessment contains, for a fictional company called Example Co. A real report covers every requirement of the chosen standard and cites the evidence reviewed.",
    columns: ["Control area", "Current state", "Gap", "Recommended action", "Priority"],
    rows: [
      ["Supplier security", "No assessment of cloud and SaaS suppliers", "High", "Supplier register and a short security questionnaire", "1"],
      ["Backups", "Taken daily, restoration never tested", "High", "Scheduled restore test with results kept", "1"],
      ["Access reviews", "Done ad hoc, not recorded", "Medium", "Quarterly review with a signed record", "2"],
      ["Incident response", "Plan exists, never tested", "Medium", "Tabletop exercise and plan update", "2"],
      ["Security policies", "Written, not approved by management", "Low", "Review, approve and communicate", "3"],
    ],
  },
  {
    id: "soc2-mapping",
    title: "SOC 2 control mapping: sample format",
    label: "Sample report. Fictional organization.",
    intro:
      "Control mapping connects what a company already does to what the Trust Services Criteria ask for, and shows what evidence an auditor will want. The criteria references below are for illustration.",
    columns: ["Criteria area", "Existing control at Example Co", "Evidence an auditor may ask for", "Status"],
    rows: [
      ["CC6.1 Logical access", "Single sign-on for staff; admin access by request", "Access list, approval tickets, access review record", "Partly in place"],
      ["CC7.2 Monitoring", "Cloud alerts sent to one engineer", "Alert rules, on-call schedule, sample incident tickets", "Gap"],
      ["CC8.1 Change management", "Pull requests reviewed before release", "Pull request history, release approvals", "In place"],
      ["A1.2 Availability and recovery", "Daily backups, no restore test", "Backup logs, restore test results", "Partly in place"],
      ["C1.1 Confidential information", "No data classification", "Classification policy, data inventory", "Gap"],
    ],
    note: "Whether a report is issued, and its opinion, is decided by an independent CPA firm. We prepare you for that audit.",
  },
  {
    id: "sama-csf-checklist",
    title: "SAMA CSF readiness checklist: sample format",
    label: "Sample checklist. Fictional organization.",
    intro:
      "An excerpt of a readiness checklist organized by the four main domains of the SAMA Cyber Security Framework, for a fictional lender. Actual items and requirements come from the current published framework.",
    columns: ["Domain", "Readiness question", "Example Co answer", "Next step"],
    rows: [
      ["Leadership and governance", "Is there an approved cybersecurity strategy and named owner?", "Owner named, no approved strategy", "Draft strategy for board approval"],
      ["Risk management and compliance", "Is there a maintained cybersecurity risk register?", "Spreadsheet, last updated a year ago", "Re-run risk assessment, set review cycle"],
      ["Operations and technology", "Are security events logged and reviewed?", "Logs collected, not reviewed", "Define review routine and owners"],
      ["Third-party security", "Are suppliers assessed before they handle data?", "Only for the largest suppliers", "Extend assessment to all data-handling suppliers"],
    ],
    note: "Regulators decide whether an organization meets their requirements. This checklist supports preparation only.",
  },
  {
    id: "risk-register",
    title: "Security risk register: sample format",
    label: "Sample register. Fictional organization.",
    intro:
      "A risk register records what could go wrong, how likely and serious it is, who owns it and what will be done. Ratings below are illustrative.",
    columns: ["Risk", "Likelihood", "Impact", "Rating", "Owner (role)", "Treatment"],
    rows: [
      ["Former staff keep access to systems", "Medium", "High", "High", "IT lead", "Offboarding checklist and monthly access review"],
      ["Customer data restored from an untested backup fails", "Low", "High", "Medium", "Engineering lead", "Scheduled restore test"],
      ["Phishing leads to a stolen login", "High", "Medium", "High", "Security lead", "Multi-factor sign-in and staff awareness training"],
      ["Supplier outage stops a key service", "Medium", "Medium", "Medium", "Operations lead", "Supplier register and fallback plan"],
    ],
  },
  {
    id: "remediation-roadmap",
    title: "Compliance remediation roadmap: sample format",
    label: "Sample roadmap. Fictional organization.",
    intro:
      "A roadmap turns findings into an ordered plan. Phases are shown without dates because real timing depends on your team's capacity and is agreed after discovery.",
    columns: ["Phase", "Focus", "Example actions", "Owner (role)"],
    rows: [
      ["1. Quick wins", "Close the highest risks cheaply", "Enable multi-factor sign-in, approve existing policies, record access reviews", "IT lead"],
      ["2. Build the foundation", "Put missing controls in place", "Supplier register, incident response test, restore test, risk assessment", "Security lead"],
      ["3. Evidence", "Show the controls work", "Collect evidence, run an internal review, fix what it finds", "Compliance owner"],
      ["4. Audit preparation", "Be ready for the independent audit", "Walk through the audit process, brief staff, prepare the evidence pack", "Compliance owner"],
    ],
  },
];

export const ragFindings: SampleTableData = {
  id: "rag-findings",
  title: "RAG application security assessment: sample findings",
  label: "Illustrative example. Fictional system.",
  intro:
    "An excerpt of the findings section of an assessment report for a fictional document assistant. A real report names the exact components reviewed, shows how each issue was confirmed and lists fixes in priority order.",
  columns: ["ID", "Finding", "Severity", "Affected component", "Business impact", "Recommended fix"],
  rows: [
    ["F-01", "Search does not filter documents by the user's permissions", "High", "Retrieval service", "A staff member could be shown another team's confidential documents", "Apply the user's permissions inside the search query itself"],
    ["F-02", "Instructions hidden in uploaded files are followed by the assistant", "High", "Prompt assembly", "A malicious file could change what the assistant says or reveals", "Mark retrieved text as data and add output checks"],
    ["F-03", "The assistant's email tool can send to any address", "Medium", "Agent tools", "Confidential text could be sent outside the company", "Restrict recipients and require approval for external sends"],
    ["F-04", "Prompts containing personal data are stored in plain logs", "Medium", "Logging", "Personal data is kept longer and more widely than needed", "Mask personal data and set a retention period"],
    ["F-05", "No alerts for unusual volumes of document requests", "Low", "Monitoring", "Misuse could go unnoticed", "Add usage alerts and a review routine"],
  ],
  note: "Severity ratings in this example are illustrative. This is a security review, not an independent penetration test.",
};

/** What we review in a RAG assessment, in plain language. */
export const ragReview = [
  { title: "Document storage and retrieval", body: "Where documents are kept, how they are indexed and what can be searched." },
  { title: "User-level access permissions", body: "Whether each person only gets answers from documents they may see." },
  { title: "Cross-tenant data isolation", body: "Whether one customer's data can ever reach another customer." },
  { title: "Prompt injection risks", body: "Whether text hidden in a document or message can steer the assistant." },
  { title: "Sensitive information exposure", body: "Whether personal data or secrets can appear in answers, logs or stored prompts." },
  { title: "AI agent tool permissions", body: "What the assistant is allowed to do on its own, and where a person must approve." },
  { title: "Logging and monitoring", body: "Whether activity is recorded well enough to spot misuse and investigate." },
];

export const ragOutputs = [
  "Security findings",
  "Risk severity",
  "Affected components",
  "Potential business impact",
  "Recommended remediation",
  "Final assessment report",
];
