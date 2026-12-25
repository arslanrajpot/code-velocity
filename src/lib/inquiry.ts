/** Shared inquiry schema and validation — used by the form and the API route. */

/** "What are you looking to build?" Plain-language project types. */
export const SERVICE_OPTIONS = [
  { value: "cybersecurity", label: "Cybersecurity consultation" },
  { value: "compliance", label: "Compliance readiness (ISO 27001, SOC 2, GDPR, PDPL, SAMA, NCA, HIPAA, PCI DSS)" },
  { value: "ai-security", label: "AI security assessment" },
  { value: "ai-assistant", label: "AI chatbot or knowledge assistant" },
  { value: "automation", label: "Business automation or AI agents" },
  { value: "custom-software", label: "Custom business software" },
  { value: "web-app", label: "Website or web application" },
  { value: "saas", label: "SaaS product" },
  { value: "healthcare", label: "Healthcare software" },
  { value: "integration", label: "Backend, API or integration work" },
  { value: "other", label: "Something else / not sure yet" },
] as const;

/**
 * Service and solution ids used in links (/contact?service=…) mapped to the
 * project type they preselect. Old ids are kept so earlier links still work.
 */
const SERVICE_ALIASES: Record<string, string> = {
  // divisions and new service pages
  "cybersecurity-compliance": "compliance",
  "ai-solutions": "ai-assistant",
  "custom-software-development": "custom-software",
  // services
  "ai-automation": "automation",
  "generative-ai": "ai-assistant",
  "rag-systems": "ai-assistant",
  "ai-agents": "automation",
  "web-saas": "saas",
  "backend-apis": "integration",
  integrations: "integration",
  // solutions
  "process-automation": "automation",
  "ai-knowledge-assistants": "ai-assistant",
  "document-intelligence": "automation",
  "ai-customer-support": "ai-assistant",
  "internal-tools": "custom-software",
  "saas-products": "saas",
  "healthcare-software": "healthcare",
  // older links
  "ai-development": "ai-assistant",
  "business-systems": "custom-software",
  "ai-research": "automation",
  "not-sure": "other",
};

/** Resolves a ?service= value to a valid option, or "" when unknown. */
export function resolveServiceParam(value: string) {
  const resolved = SERVICE_ALIASES[value] ?? value;
  return SERVICE_OPTIONS.some((option) => option.value === resolved) ? resolved : "";
}

export const CONTACT_METHOD_OPTIONS = [
  { value: "email", label: "Email" },
  { value: "call", label: "Video call" },
  { value: "phone", label: "Phone or WhatsApp" },
] as const;

/** Matches the price ranges shown under "Ways to start" on the Services page. */
export const BUDGET_OPTIONS = [
  "$1,000 – $3,000",
  "$3,000 – $8,000",
  "$8,000 – $25,000",
  "Over $25,000",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "Flexible / exploring",
] as const;

export type Inquiry = {
  name: string;
  email: string;
  company: string;
  service: string;
  overview: string;
  budget: string;
  timeline: string;
  contactMethod: string;
  phone: string;
};

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = { name: 120, email: 254, company: 160, overview: 5000, phone: 40 } as const;
const PHONE_PATTERN = /^\+?[\d\s().-]{7,}$/;
export const OVERVIEW_MIN = 20;

/** Coerces unknown input (FormData or JSON) into a trimmed Inquiry. */
export function toInquiry(input: Record<string, unknown>): Inquiry {
  const text = (key: string) => (typeof input[key] === "string" ? (input[key] as string).trim() : "");
  return {
    name: text("name"),
    email: text("email"),
    company: text("company"),
    service: text("service"),
    overview: text("overview"),
    budget: text("budget"),
    timeline: text("timeline"),
    contactMethod: text("contactMethod") || "email",
    phone: text("phone"),
  };
}

export function validateInquiry(inquiry: Inquiry): InquiryErrors {
  const errors: InquiryErrors = {};

  if (!inquiry.name) errors.name = "Please tell us your name.";
  else if (inquiry.name.length > LIMITS.name) errors.name = "That name is too long.";

  if (!inquiry.email) errors.email = "Please enter your business email.";
  else if (inquiry.email.length > LIMITS.email || !EMAIL_PATTERN.test(inquiry.email))
    errors.email = "Please enter a valid email address, like name@company.com.";

  if (inquiry.company.length > LIMITS.company) errors.company = "That company name is too long.";

  if (!SERVICE_OPTIONS.some((option) => option.value === inquiry.service))
    errors.service = "Please choose what you're looking to build.";

  if (inquiry.overview.length < OVERVIEW_MIN)
    errors.overview = `Please share a little more about your project (at least ${OVERVIEW_MIN} characters).`;
  else if (inquiry.overview.length > LIMITS.overview)
    errors.overview = `Please keep the overview under ${LIMITS.overview.toLocaleString("en-US")} characters.`;

  if (inquiry.budget && !(BUDGET_OPTIONS as readonly string[]).includes(inquiry.budget))
    errors.budget = "Please choose a budget range from the list.";

  if (inquiry.timeline && !(TIMELINE_OPTIONS as readonly string[]).includes(inquiry.timeline))
    errors.timeline = "Please choose a timeline from the list.";

  if (!CONTACT_METHOD_OPTIONS.some((option) => option.value === inquiry.contactMethod))
    errors.contactMethod = "Please choose how you'd like us to get in touch.";

  if (inquiry.contactMethod === "phone" && !inquiry.phone)
    errors.phone = "Please add a phone or WhatsApp number, including the country code.";
  else if (inquiry.phone && (inquiry.phone.length > LIMITS.phone || !PHONE_PATTERN.test(inquiry.phone)))
    errors.phone = "Please enter a valid number, like +1 555 010 0100.";

  return errors;
}

export function contactMethodLabel(value: string) {
  return CONTACT_METHOD_OPTIONS.find((option) => option.value === value)?.label ?? value;
}

export function serviceLabel(value: string) {
  return SERVICE_OPTIONS.find((option) => option.value === value)?.label ?? value;
}
