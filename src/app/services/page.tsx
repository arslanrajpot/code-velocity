import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaSection } from "@/components/CtaSection";
import { Expertise } from "@/components/home/Expertise";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { HowWeWork } from "@/components/services/HowWeWork";
import { WaysToStart } from "@/components/services/WaysToStart";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { AttributionBadge } from "@/components/work/AttributionBadge";
import { getProject } from "@/content/projects";
import { SERVICE_GROUPS, servicesInGroup, services, type ServiceGroup } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata({
  title: "AI, Software & Backend Development Services",
  description:
    "AI development and automation, generative AI and RAG systems, AI agents, custom web apps, SaaS, healthcare software, backend APIs and integrations, explained in plain English.",
  path: "/services",
});

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map((service, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.summary,
      url: `${site.url}/services#${service.id}`,
      provider: { "@type": "Organization", name: site.name, url: site.url },
    },
  })),
};

const GROUP_ORDER: ServiceGroup[] = ["ai", "products", "engineering"];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Practical software and AI, built around your business."
        intro={
          <p>
            Ten services in three areas. You don&apos;t need to know which one you need: tell us the
            problem, and we&apos;ll work out the right mix with you. Most projects combine more than
            one.
          </p>
        }
      >
        <nav aria-label="Services on this page" className="grid gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
          {GROUP_ORDER.map((group) => (
            <div key={group}>
              <a href={`#${group}`} className="eyebrow text-lime">
                {SERVICE_GROUPS[group].title}
              </a>
              <ul className="mt-4 space-y-2.5">
                {servicesInGroup(group).map((service) => (
                  <li key={service.id}>
                    <a
                      href={`#${service.id}`}
                      className="text-[0.9375rem] text-paper/75 transition-colors hover:text-paper"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </PageHero>

      {GROUP_ORDER.map((group, groupIndex) => {
        const light = groupIndex % 2 === 0;
        const muted = light ? "text-mute-ink" : "text-paper/65";
        const rule = light ? "border-charcoal/15" : "border-white/10";

        return (
          <section
            key={group}
            id={group}
            aria-labelledby={`${group}-title`}
            className={cn("scroll-mt-16 py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-charcoal")}
          >
            <div className="container-site">
              <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>
                    {SERVICE_GROUPS[group].title}
                  </Eyebrow>
                  <h2 id={`${group}-title`} className="type-h2 text-balance">
                    {SERVICE_GROUPS[group].summary}
                  </h2>
                </div>
              </Reveal>

              <div className={cn("mt-14 border-t", rule)}>
                {servicesInGroup(group).map((service) => {
                  const related = service.relatedProjects
                    .map((slug) => getProject(slug))
                    .filter((project) => project !== undefined);

                  return (
                    <article
                      key={service.id}
                      id={service.id}
                      aria-labelledby={`${service.id}-title`}
                      className={cn("grid scroll-mt-24 gap-10 border-b py-12 lg:grid-cols-12 lg:gap-10", rule)}
                    >
                      <Reveal className="lg:col-span-4">
                        <h3 id={`${service.id}-title`} className="type-h3 text-balance">
                          {service.title}
                        </h3>
                        <p className={cn("mt-4 text-pretty leading-relaxed", muted)}>{service.summary}</p>
                        <ArrowLink
                          href={`/contact?service=${service.id}`}
                          className={cn("mt-6", light ? "text-charcoal" : "text-paper")}
                        >
                          Ask about this
                        </ArrowLink>
                      </Reveal>

                      <Reveal delay={60} className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
                        {(
                          [
                            ["Problems it solves", service.problems],
                            ["Typical uses", service.useCases],
                            ["What you can expect", service.expect],
                          ] as const
                        ).map(([heading, items]) => (
                          <div key={heading}>
                            <h4 className={cn("eyebrow mb-4", light ? "text-mute-ink" : "text-mute")}>{heading}</h4>
                            <ul className="space-y-2.5 text-[0.9375rem] leading-relaxed">
                              {items.map((item) => (
                                <li key={item} className="flex gap-3">
                                  <span
                                    aria-hidden="true"
                                    className={cn("mt-2.5 size-1 shrink-0", light ? "bg-lime-deep" : "bg-lime")}
                                  />
                                  <span className={cn("text-pretty", muted)}>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}

                        <div className={cn("border-t pt-6 sm:col-span-3", rule)}>
                          {related.length > 0 ? (
                            <p className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                              <span className={light ? "text-mute-ink" : "text-mute"}>Related work:</span>
                              {related.map((project) => (
                                <Link
                                  key={project.slug}
                                  href={`/work/${project.slug}`}
                                  className="group inline-flex items-center gap-2.5"
                                >
                                  <span className="link-underline pb-0.5 font-medium">{project.name}</span>
                                  <AttributionBadge type={project.attribution.type} tone={light ? "light" : "dark"} />
                                  <ArrowRight
                                    aria-hidden="true"
                                    className="size-3.5 transition-transform duration-500 group-hover:translate-x-1"
                                  />
                                </Link>
                              ))}
                            </p>
                          ) : (
                            service.note && <p className={cn("text-sm", muted)}>{service.note}</p>
                          )}
                          <p className={cn("mt-3 font-mono text-xs", light ? "text-mute-ink" : "text-paper/55")}>
                            Typical tools: {service.stack.join(" · ")}
                          </p>
                        </div>
                      </Reveal>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <HowWeWork />
      <WaysToStart />
      <Expertise />
      <CtaSection
        title={
          <>
            Not sure which service you need? <span className="text-gradient-lime">Describe the problem.</span>
          </>
        }
        description="Tell us what you're trying to fix. We'll suggest what to build first, and tell you if something isn't worth building."
      />
      <JsonLd data={servicesJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />
    </>
  );
}
