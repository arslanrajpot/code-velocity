import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { Expertise } from "@/components/home/Expertise";
import { FrameworksOverview } from "@/components/home/FrameworksOverview";
import { JsonLd } from "@/components/seo/JsonLd";
import { Approach } from "@/components/services/Approach";
import { WaysToStart } from "@/components/services/WaysToStart";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { divisions } from "@/content/divisions";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Cybersecurity, AI Security, AI & Software Services",
  description:
    "Four service divisions: cybersecurity and compliance readiness, AI security and governance, AI solutions and automation, and custom software development.",
  path: "/services",
});

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: divisions.map((division, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: division.title,
      description: division.metaDescription,
      url: `${site.url}/services/${division.slug}`,
      provider: { "@type": "Organization", name: site.name, url: site.url },
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Four divisions. One team that does both security and engineering."
        intro={
          <p>
            You don&apos;t need to know which service you need. Tell us the problem or the requirement
            you face, and we&apos;ll work out the right mix with you. Many projects combine more than one
            division.
          </p>
        }
      >
        <nav aria-label="Service divisions" className="grid gap-8 border-t border-white/10 pt-8 md:grid-cols-4">
          {divisions.map((division) => (
            <div key={division.slug}>
              <Link href={`/services/${division.slug}`} className="eyebrow text-lime">
                {division.index} {division.shortTitle}
              </Link>
              <p className="mt-3 text-pretty text-[0.9375rem] leading-relaxed text-paper/70">
                {division.tagline}
              </p>
            </div>
          ))}
        </nav>
      </PageHero>

      {divisions.map((division, i) => {
        const light = i % 2 === 0;
        return (
          <section
            key={division.slug}
            id={division.slug}
            aria-labelledby={`${division.slug}-title`}
            className={cn("scroll-mt-16 py-24 sm:py-28", light ? "surface-light" : "surface-dark bg-charcoal")}
          >
            <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-5">
                <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>
                  Division {division.index}
                </Eyebrow>
                <h2 id={`${division.slug}-title`} className="type-h2 text-balance">
                  {division.title}
                </h2>
                <p className={cn("mt-5 text-pretty text-lg leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
                  {division.intro[0]}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={`/services/${division.slug}`} variant={light ? "dark" : "primary"}>
                    Explore {division.shortTitle}
                  </ButtonLink>
                </div>
              </Reveal>
              <Reveal delay={80} className="lg:col-span-7">
                <ul className={cn("border-t", light ? "border-charcoal/15" : "border-white/10")}>
                  {division.offerings.map((offering) => (
                    <li key={offering.title} className={cn("border-b", light ? "border-charcoal/15" : "border-white/10")}>
                      <Link
                        href={`/services/${division.slug}#services`}
                        className="group flex items-center justify-between gap-4 py-3.5 text-[0.9375rem]"
                      >
                        {offering.title}
                        <ArrowRight
                          aria-hidden="true"
                          className={cn(
                            "size-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1",
                            light ? "text-mute-ink" : "text-paper/40 group-hover:text-lime",
                          )}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        );
      })}

      <FrameworksOverview tone="light" />
      <Approach tone="dark" />
      <WaysToStart />
      <Expertise />
      <CtaSection
        title={
          <>
            Not sure which service you need? <span className="text-gradient-lime">Describe the problem.</span>
          </>
        }
        description="Tell us what you're trying to fix or which requirement you face. We'll suggest where to start, and tell you if something isn't worth doing."
      />
      <JsonLd data={servicesJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />
    </>
  );
}
