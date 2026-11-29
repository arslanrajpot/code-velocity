/**
 * Company-wide facts. Everything here is shown publicly — keep it verified.
 *
 * Contact details and profiles below come from the founder's published
 * portfolio (https://arslan-arshad.netlify.app/). Replace them with company
 * accounts (e.g. a company inbox or LinkedIn page) once those exist.
 */
export const site = {
  name: "Code Velocity",
  tagline: "Software that gives your team its hours back.",
  description:
    "Code Velocity is an AI and software development studio. We build custom software, AI assistants and automation for businesses that are tired of doing the same work by hand.",
  shortDescription:
    "An AI and software development studio building custom software, AI automation, SaaS platforms, and backend systems.",
  /** Set NEXT_PUBLIC_SITE_URL in production; used for canonical URLs, sitemap and social previews. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  contact: {
    email: "contact@thecodevelocity.com",
    /** A promise shown across the site. Only change it if you can keep the new one. */
    replyTime: "within one working day",
  },
  /** Calendly page for a free first call with the founder. */
  booking: {
    url: "https://calendly.com/arslanarshad4ever/30min",
    label: "Book a 30-minute call",
  },
  founder: {
    name: "Arslan Arshad",
    title: "Founder · Backend & AI Engineering",
    linkedin: "https://www.linkedin.com/in/arslanarshad-dev/",
    github: "https://github.com/arslanrajpot/",
    portfolio: "https://arslan-arshad.netlify.app/",
  },
} as const;

export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
