/** Project types and labels — safe to import from client components. */

export const CATEGORIES = [
  "AI & Generative AI",
  "AI Automation",
  "Backend & Software Engineering",
] as const;
export type Category = (typeof CATEGORIES)[number];

export type AttributionType = "founder-experience" | "independent" | "client";

export const ATTRIBUTION_LABELS: Record<AttributionType, string> = {
  "founder-experience": "Founder Experience",
  independent: "Independent Project",
  client: "Client Engagement",
};

export type SystemStep = { title: string; detail: string };

export type SystemView = {
  id: string;
  label: string;
  title: string;
  summary: string;
  steps: SystemStep[];
  decisions: string[];
};

export type Outcome = { value: string; label: string };

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

/** The project explained for a non-technical reader, e.g. a business owner. */
export type PlainSummary = {
  /** Who the product is for. */
  audience: string;
  /** The business problem, in everyday words. */
  problem: string;
  /** What was built, without jargon. */
  built: string;
  /** What changed as a result. Verified facts only. */
  result: string;
};

export type Project = {
  slug: string;
  /**
   * Why this project is hidden, if it is. Unpublished projects stay in the
   * source but are excluded from every page, list, route and the sitemap.
   */
  unpublished?: string;
  name: string;
  plain: PlainSummary;
  /** A public, working version people can open. */
  live?: {
    href: string;
    label: string;
    note?: string;
    /**
     * Health endpoint of a free-hosted backend that sleeps when idle. When set,
     * the "live" button opens /work/[slug]/live first, which wakes the server
     * and shows progress before redirecting, instead of a blank loading tab.
     */
    wakeUrl?: string;
  };
  /** The single category used for the card label. */
  category: Category;
  /** All categories the project can be filtered by. */
  categories: Category[];
  attribution: { type: AttributionType; context: string };
  period: string;
  tagline: string;
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  approach: string[];
  stack: string[];
  /** Reported outcomes, as published by the founder. */
  outcomes: Outcome[];
  outcomeSummary: string;
  systems: SystemView[];
  /** The big figure shown on the project preview. */
  signal: Outcome;
  repo?: string;
  repoTree?: string;
  /**
   * How we would review this system's security today. A retrospective lens, not
   * a record of a completed assessment. Keep items grounded in what the project
   * actually does, and never state that a control exists unless it is in the
   * source material.
   */
  securityLens?: { area: string; check: string }[];
  /** Real screenshots or recordings. Leave empty rather than using mock-ups. */
  gallery: GalleryImage[];
  sources: { label: string; href: string }[];
};

/**
 * The slice of a project that cards and previews need. Passed to the client
 * project grid instead of the full Project, which keeps page payloads small.
 */
export type ProjectCardData = Pick<
  Project,
  "slug" | "name" | "plain" | "live" | "category" | "categories" | "attribution" | "period" | "stack" | "signal"
> & {
  gallery: GalleryImage[];
  systems: Array<{ steps: Array<Pick<SystemStep, "title">> }>;
};

export function toCardData(project: Project): ProjectCardData {
  return {
    slug: project.slug,
    name: project.name,
    plain: project.plain,
    live: project.live,
    category: project.category,
    categories: project.categories,
    attribution: project.attribution,
    period: project.period,
    stack: project.stack.slice(0, 7),
    signal: project.signal,
    gallery: project.gallery.slice(0, 1),
    systems: project.systems.slice(0, 1).map((system) => ({
      steps: system.steps.map((step) => ({ title: step.title })),
    })),
  };
}
