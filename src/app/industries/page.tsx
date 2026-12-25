import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { getDivision } from "@/content/divisions";
import { getFramework } from "@/content/frameworks";
import { industries } from "@/content/industries";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Industries: Fintech, Healthcare, SaaS, Enterprise & Startups",
  description:
    "Cybersecurity, compliance, AI security and software for financial services and fintech, healthcare, SaaS, enterprise organizations and startups.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="Industries"
        title="Where our expertise is focused."
        intro={
          <p>
            These are the sectors we focus on and what organizations in each typically need. This is a
            statement of focus, not a client list.
          </p>
        }
      />

      {industries.map((industry, i) => {
        const light = i % 2 === 0;
        return (
          <section
            key={industry.id}
            id={industry.id}
            aria-labelledby={`${industry.id}-title`}
            className={cn("scroll-mt-16 py-20 sm:py-24", light ? "surface-light" : "surface-dark bg-charcoal")}
          >
            <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-5">
                <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>0{i + 1}</Eyebrow>
                <h2 id={`${industry.id}-title`} className="type-h2 text-balance">
                  {industry.title}
                </h2>
                <p className={cn("mt-5 text-pretty text-lg leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
                  {industry.summary}
                </p>
                <ArrowLink
                  href={`/contact?service=${industry.contactService}`}
                  className={cn("mt-8", light ? "text-charcoal" : "text-paper")}
                >
                  Discuss your situation
                </ArrowLink>
              </Reveal>
              <Reveal delay={80} className="lg:col-span-7">
                <h3 className={cn("eyebrow mb-4", light ? "text-mute-ink" : "text-mute")}>What organizations here typically need</h3>
                <ul className={cn("border-t", light ? "border-charcoal/15" : "border-white/10")}>
                  {industry.needs.map((need) => (
                    <li key={need} className={cn("flex gap-4 border-b py-4", light ? "border-charcoal/15" : "border-white/10")}>
                      <span aria-hidden="true" className={cn("mt-2.5 size-1 shrink-0", light ? "bg-lime-deep" : "bg-lime")} />
                      <span className="text-pretty">{need}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className={cn("eyebrow mb-3", light ? "text-mute-ink" : "text-mute")}>Frameworks</h3>
                    <ul className="flex flex-wrap gap-2">
                      {industry.frameworks.map((slug) => {
                        const framework = getFramework(slug);
                        return framework ? (
                          <li key={slug}>
                            <Link
                              href={`/frameworks/${slug}`}
                              className={cn(
                                "inline-flex rounded-full border px-3 py-1 text-sm transition-colors",
                                light
                                  ? "border-charcoal/20 hover:border-charcoal hover:bg-charcoal hover:text-paper"
                                  : "border-white/15 text-paper/80 hover:border-lime/60 hover:text-paper",
                              )}
                            >
                              {framework.name}
                            </Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                  <div>
                    <h3 className={cn("eyebrow mb-3", light ? "text-mute-ink" : "text-mute")}>Services</h3>
                    <ul className="space-y-1.5 text-sm">
                      {industry.divisions.map((slug) => {
                        const division = getDivision(slug);
                        return division ? (
                          <li key={slug}>
                            <Link href={`/services/${slug}`} className="link-underline">
                              {division.shortTitle}
                            </Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      <CtaSection />
      <JsonLd data={breadcrumbJsonLd([{ name: "Industries", path: "/industries" }])} />
    </>
  );
}
