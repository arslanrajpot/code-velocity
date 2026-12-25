import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { SolutionVisual } from "@/components/solutions/SolutionVisual";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AttributionBadge } from "@/components/work/AttributionBadge";
import { getProject } from "@/content/projects";
import { serviceHref, services } from "@/content/services";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata({
  title: "Solutions",
  description:
    "Business process automation, AI knowledge assistants, document intelligence, customer support automation, internal tools, SaaS platforms and healthcare software.",
  path: "/solutions",
});

const solutionsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: solutions.map((solution, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: solution.title,
      description: solution.description,
      url: `${site.url}/solutions#${solution.id}`,
      provider: { "@type": "Organization", name: site.name, url: site.url },
    },
  })),
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        label="Solutions"
        title="What we build, and what it does for you."
        intro={
          <p>
            Each solution below is described by the job it does for your business. You don&apos;t
            need to pick one before talking to us. Tell us the problem and we&apos;ll suggest the
            simplest thing that would fix it.
          </p>
        }
      >
        <nav aria-label="Solutions on this page">
          <ul className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, i) => (
              <li
                key={solution.id}
                className="border-b border-white/10 sm:odd:pr-6 lg:odd:pr-0 lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:nth-child(3n+1))]:pl-6 lg:[&:nth-child(3n+1)]:pr-6"
              >
                <a
                  href={`#${solution.id}`}
                  className="group flex items-start justify-between gap-4 py-5 text-paper/75 transition-colors hover:text-paper"
                >
                  <span className="flex gap-3">
                    <span className="font-mono text-xs text-lime">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[0.9375rem] leading-snug">{solution.title}</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 rotate-90 opacity-50 transition-transform group-hover:translate-y-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {solutions.map((solution, i) => {
        const light = i % 2 === 0;
        const proof = solution.proof ? getProject(solution.proof.slug) : undefined;
        const service = services.find((item) => item.id === solution.service);

        return (
          <section
            key={solution.id}
            id={solution.id}
            aria-labelledby={`${solution.id}-title`}
            className={cn("scroll-mt-16 py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-charcoal")}
          >
            <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-5">
                <p className={cn("font-mono text-sm", light ? "text-mute-ink" : "text-lime")}>
                  {String(i + 1).padStart(2, "0")} / {String(solutions.length).padStart(2, "0")}
                </p>
                <h2 id={`${solution.id}-title`} className="type-h2 mt-6 text-balance">
                  {solution.title}
                </h2>
                <p
                  className={cn(
                    "mt-6 text-pretty text-lg leading-relaxed",
                    light ? "text-mute-ink" : "text-paper/70",
                  )}
                >
                  {solution.description}
                </p>
                <p
                  className={cn(
                    "mt-6 border-l-2 pl-4 font-display text-xl leading-snug tracking-[-0.015em] text-pretty",
                    light ? "border-lime-deep text-charcoal" : "border-lime text-paper",
                  )}
                >
                  {solution.benefit}
                </p>
                <ButtonLink
                  href={`/contact?service=${solution.id}`}
                  variant={light ? "dark" : "primary"}
                  className="mt-9"
                >
                  Discuss this solution
                </ButtonLink>
              </Reveal>

              <div className="min-w-0 space-y-12 lg:col-span-6 lg:col-start-7">
                <Reveal delay={60}>
                  <SolutionVisual kind={solution.visual} size="feature" />
                </Reveal>

                <Reveal delay={90}>
                  <h3 className={cn("eyebrow mb-5", light ? "text-mute-ink" : "text-mute")}>
                    What this can look like
                  </h3>
                  <ul className={cn("grid border-t sm:grid-cols-2", light ? "border-charcoal/15" : "border-white/10")}>
                    {solution.examples.map((example) => (
                      <li
                        key={example}
                        className={cn(
                          "flex items-baseline gap-3 border-b py-3.5",
                          light ? "border-charcoal/15" : "border-white/10",
                        )}
                      >
                        <span aria-hidden="true" className="size-1.5 shrink-0 -translate-y-0.5 bg-lime" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={120}>
                {proof && solution.proof ? (
                  <>
                    <h3 className={cn("eyebrow mb-5", light ? "text-mute-ink" : "text-mute")}>
                      Proof from our work
                    </h3>
                    <Link
                      href={`/work/${proof.slug}`}
                      className={cn(
                        "group block rounded-2xl border p-6 transition-colors",
                        light
                          ? "border-charcoal/15 bg-white/70 hover:border-charcoal/40"
                          : "border-white/10 bg-ink/50 hover:border-white/25",
                      )}
                    >
                      <span className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-display text-xl tracking-[-0.02em]">{proof.name}</span>
                        <AttributionBadge type={proof.attribution.type} tone={light ? "light" : "dark"} />
                      </span>
                      <span
                        className={cn(
                          "mt-3 block text-pretty leading-relaxed",
                          light ? "text-mute-ink" : "text-paper/65",
                        )}
                      >
                        {solution.proof.note}
                      </span>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                        <span className="link-underline pb-0.5">Read the case study</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="size-4 transition-transform duration-500 group-hover:translate-x-1"
                        />
                      </span>
                    </Link>
                  </>
                ) : (
                  solution.noProofNote && (
                    <p
                      className={cn(
                        "rounded-2xl border p-6 text-pretty leading-relaxed",
                        light ? "border-charcoal/15 text-mute-ink" : "border-white/10 text-paper/65",
                      )}
                    >
                      {solution.noProofNote}
                    </p>
                  )
                )}
                    {service && (
                      <p className={cn("mt-5 text-sm", light ? "text-mute-ink" : "text-paper/55")}>
                        Part of our{" "}
                        <Link
                          href={serviceHref(service)}
                          className={cn("underline underline-offset-4", light ? "text-charcoal" : "text-paper")}
                        >
                          {service.title}
                        </Link>{" "}
                        service.
                      </p>
                    )}
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <CtaSection
        title={
          <>
            Recognise one of these? <span className="text-gradient-lime">Let&apos;s talk it through.</span>
          </>
        }
        description="Tell us how it works in your business today. You'll get a suggested first step, a price and a timeline before you commit to anything."
      />
      <JsonLd data={solutionsJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Solutions", path: "/solutions" }])} />
    </>
  );
}
