import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { CredentialsExplained } from "@/components/ui/CredentialsExplained";
import { Eyebrow } from "@/components/ui/SectionIntro";
import {
  FRAMEWORK_CATEGORIES,
  FRAMEWORK_CATEGORY_ORDER,
  frameworks,
  frameworksInCategory,
} from "@/content/frameworks";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Compliance Frameworks: ISO 27001, SOC 2, GDPR, PDPL, SAMA CSF, NCA ECC",
  description:
    "Plain-English guides to ISO 27001, SOC 2, HIPAA, GDPR, Saudi PDPL, SAMA CSF, NCA ECC, PCI DSS and more, and how we support readiness for each.",
  path: "/frameworks",
});

const listJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: frameworks.map((framework, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: framework.fullName,
    url: `${site.url}/frameworks/${framework.slug}`,
  })),
};

export default function FrameworksPage() {
  return (
    <>
      <PageHero
        label="Frameworks"
        title="The standards and regulations we help you prepare for."
        intro={
          <p>
            Each guide explains what the framework is, who it applies to, what it asks for and how we
            support readiness. We prepare you for audits and reviews. Independent bodies and regulators
            carry them out.
          </p>
        }
      />

      {FRAMEWORK_CATEGORY_ORDER.map((category, i) => {
        const light = i % 2 === 0;
        return (
          <section
            key={category}
            aria-labelledby={`${category}-title`}
            className={cn("py-20 sm:py-24", light ? "surface-light" : "surface-dark bg-charcoal")}
          >
            <div className="container-site grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>0{i + 1}</Eyebrow>
                <h2 id={`${category}-title`} className="type-h3 text-balance">
                  {FRAMEWORK_CATEGORIES[category].title}
                </h2>
                <p className={cn("mt-3 text-pretty leading-relaxed", light ? "text-mute-ink" : "text-paper/65")}>
                  {FRAMEWORK_CATEGORIES[category].summary}
                </p>
              </Reveal>
              <ul className={cn("border-t lg:col-span-8", light ? "border-charcoal/15" : "border-white/10")}>
                {frameworksInCategory(category).map((framework) => (
                  <li key={framework.slug} className={cn("border-b", light ? "border-charcoal/15" : "border-white/10")}>
                    <Link
                      href={`/frameworks/${framework.slug}`}
                      className="group grid gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <span className="font-display text-xl font-medium tracking-[-0.02em] sm:col-span-4">
                        {framework.name}
                        <span className={cn("mt-1 block font-sans text-xs font-normal tracking-normal", light ? "text-mute-ink" : "text-paper/55")}>
                          {framework.kind}
                        </span>
                      </span>
                      <span className={cn("text-pretty text-[0.9375rem] leading-relaxed sm:col-span-7", light ? "text-mute-ink" : "text-paper/65")}>
                        {framework.summary}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden size-4 justify-self-end transition-transform duration-500 group-hover:translate-x-1 sm:col-span-1 sm:block"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CredentialsExplained tone="light" />
      <CtaSection
        ctaLabel="Book a compliance consultation"
        ctaHref="/contact?service=compliance"
        description="Tell us which customer, regulator or tender is asking, and we'll help you work out which framework applies and where to start."
      />
      <JsonLd data={listJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Frameworks", path: "/frameworks" }])} />
    </>
  );
}
