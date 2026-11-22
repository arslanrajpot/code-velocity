/**
 * Company-wide facts. Everything here is shown publicly — keep it verified.
 *
 * Contact details and profiles below come from the founder's published
 * portfolio (https://arslan-arshad.netlify.app/). Replace them with company
 * accounts (e.g. a company inbox or LinkedIn page) once those exist.
 */
export const site = {
  name: "Code Velocity",
  tagline: "AI and custom software that make your business run smarter.",
  description:
    "Code Velocity is a founder-led software development company. We help businesses reduce manual work, connect their systems, and build AI and custom software that solves real operational problems.",
  shortDescription:
    "Founder-led AI and software development: automation, RAG and AI agents, custom web apps, SaaS and backend systems built around real business problems.",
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
    hours: "Hours overlap US Eastern and Central European time",
  },
  /** The main call to action, used on every page. */
  cta: { label: "Discuss Your Project", href: "/contact" },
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

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
