/**
 * Company-wide facts. Everything here is shown publicly — keep it verified.
 *
 * Contact details and profiles below come from the founder's published
 * portfolio (https://arslan-arshad.netlify.app/). Replace them with company
 * accounts (e.g. a company inbox or LinkedIn page) once those exist.
 */
export const site = {
  name: "Code Velocity",
  tagline: "Secure. Intelligent. Engineered.",
  /** What the company is, in one line. */
  positioning: "AI Security, Cybersecurity & Technology Consultancy",
  description:
    "Code Velocity helps organizations strengthen cybersecurity, navigate complex compliance requirements, secure AI systems, and build intelligent software solutions. We combine cybersecurity and compliance expertise with AI and software engineering capabilities to help businesses adopt technology securely and confidently.",
  shortDescription:
    "AI security, cybersecurity and technology consultancy: compliance readiness, secure AI, AI engineering and custom software for organizations in the US, UK, Europe and the Middle East.",
  /** Set NEXT_PUBLIC_SITE_URL in production; used for canonical URLs, sitemap and social previews. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  contact: {
    email: "contact@thecodevelocity.com",
    /** A promise shown across the site. Only change it if you can keep the new one. */
    replyTime: "within one working day",
  },
  /** Where we work from and when we're reachable. From the founder's CV. */
  availability: {
    base: "Based in Pakistan, working remotely",
    hours: "Hours overlap Gulf, Central European and US Eastern time",
  },
  /** The main call to action, used on every page. */
  cta: { label: "Book a Consultation", href: "/contact" },
  /** Calendly page for a free first call with the founder. */
  booking: {
    url: "https://calendly.com/arslanarshad4ever/30min",
    label: "Book a 30-minute call",
  },
  founder: {
    name: "Arslan Arshad",
    title: "Founder, Code Velocity",
    linkedin: "https://www.linkedin.com/in/arslanarshad-dev/",
    github: "https://github.com/arslanrajpot/",
    portfolio: "https://arslan-arshad.netlify.app/",
  },
} as const;

export type NavItem = {
  href: string;
  label: string;
  children?: readonly { href: string; label: string }[];
};

export const mainNav: readonly NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/services/cybersecurity-compliance", label: "Cybersecurity & Compliance" },
      { href: "/services/ai-security", label: "AI Security" },
      { href: "/services/ai-solutions", label: "AI Solutions" },
      { href: "/services/custom-software-development", label: "Custom Software" },
    ],
  },
  { href: "/frameworks", label: "Frameworks" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Our Work" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];
