import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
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

      <section aria-labelledby="demos-title" className="surface-light py-24 sm:py-28">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <Eyebrow className="mb-6 text-mute-ink">Demonstrations</Eyebrow>
            <h2 id="demos-title" className="type-h2 text-balance">
              Security and compliance demonstrations.
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-mute-ink">
              We are a new consultancy, so we show our thinking through labelled illustrations. They use
              a fictional company and are not client work.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              {
                title: "AI security demonstrations",
                links: [
                  ["Prompt injection, explained", "/demonstrations#prompt-injection"],
                  ["Secure RAG architecture", "/demonstrations#secure-rag"],
                  ["Tenant isolation", "/demonstrations#tenant-isolation"],
                  ["RAG assessment sample findings", "/demonstrations#rag-findings"],
                ],
              },
              {
                title: "Cybersecurity and compliance demonstrations",
                links: [
                  ["ISO 27001 gap assessment", "/demonstrations#gap-assessment"],
                  ["SOC 2 control mapping", "/demonstrations#soc2-mapping"],
                  ["SAMA CSF readiness checklist", "/demonstrations#sama-csf-checklist"],
                  ["Security risk register", "/demonstrations#risk-register"],
                  ["Compliance remediation roadmap", "/demonstrations#remediation-roadmap"],
                ],
              },
            ].map((group, i) => (
              <Reveal key={group.title} delay={i * 70} className="rounded-2xl border border-charcoal/10 bg-white/70 p-7 sm:p-8">
                <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">{group.title}</h3>
                <ul className="mt-6 divide-y divide-charcoal/10">
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="group flex items-center justify-between gap-4 py-3.5">
                        <span className="link-underline">{label}</span>
                        <ArrowRight aria-hidden="true" className="size-4 text-mute-ink transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
      <JsonLd data={breadcrumbJsonLd([{ name: "Our Work", path: "/work" }])} />
    </>
  );
}
