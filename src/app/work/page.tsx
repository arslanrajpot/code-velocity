import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { toCardData } from "@/content/project-types";
import { ATTRIBUTION_LABELS, getActiveCategories, projects } from "@/content/projects";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: AI and Software Engineering Case Studies",
  description:
    "Case studies of AI assistants, RAG systems, automation and business platforms: the problem, what was built and the result, with honest attribution on every project.",
  path: "/work",
});

const LEGEND = [
  {
    label: ATTRIBUTION_LABELS["founder-experience"],
    body: "Systems our founder built while working at other companies. Shown so you can judge the experience. They aren't Code Velocity client work.",
    marker: "bg-lime",
  },
  {
    label: ATTRIBUTION_LABELS.independent,
    body: "Products our founder designed and built independently, with source code you can inspect.",
    marker: "ring-1 ring-paper/70",
  },
  {
    label: ATTRIBUTION_LABELS.client,
    body: "Work for Code Velocity clients. Each one goes up once it is finished and the client has agreed to it being shown.",
    marker: "bg-paper/70",
  },
];

export default function WorkPage() {
  return (
    <>
      <PageHero
        label="Our Work"
        title="AI and software engineering that solved real problems."
        intro={
          <p>
            AI research tools, document assistants, subscription products and business platforms.
            Each one tells you who it was for, what was wrong and what changed. Every project is
            labelled with exactly where it came from. Looking for security material? See our{" "}
            <Link href="/demonstrations" className="link-underline text-paper">
              demonstrations and sample deliverables
            </Link>
            , which are labelled as illustrations, not client work.
          </p>
        }
      >
        <dl className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
          {LEGEND.map((item) => (
            <div key={item.label} className="bg-ink p-6">
              <dt className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.1em] text-paper">
                <span aria-hidden="true" className={`size-1.5 ${item.marker}`} />
                {item.label}
              </dt>
              <dd className="mt-3 text-pretty text-sm leading-relaxed text-paper/60">{item.body}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section aria-label="Projects" className="surface-dark bg-charcoal py-20 sm:py-28">
        <div className="container-site">
          <ProjectGrid projects={projects.map(toCardData)} categories={getActiveCategories()} headingLevel="h2" />
        </div>
      </section>

      <CtaSection />
      <JsonLd data={breadcrumbJsonLd([{ name: "Our Work", path: "/work" }])} />
    </>
  );
}
