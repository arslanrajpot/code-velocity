import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { articles } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Insights: AI Security and Compliance Guides",
  description:
    "Practical guides on AI security risks, compliance readiness and the difference between readiness and certification, for technical and non-technical readers.",
  path: "/insights",
});

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function InsightsPage() {
  return (
    <>
      <PageHero
        label="Insights"
        title="Practical guides on AI security and compliance."
        intro={
          <p>
            Written for decision-makers first, with the technical detail alongside. No scare tactics and
            no invented statistics.
          </p>
        }
      />
      <section aria-label="Articles" className="surface-light py-20 sm:py-24">
        <div className="container-site">
          <ul className="border-t border-charcoal/15">
            {articles.map((article, i) => (
              <Reveal as="li" key={article.slug} delay={i * 60} className="border-b border-charcoal/15">
                <Link
                  href={`/insights/${article.slug}`}
                  className="group grid gap-4 py-9 md:grid-cols-12 md:gap-10"
                >
                  <div className="font-mono text-xs uppercase tracking-[0.1em] text-mute-ink md:col-span-3">
                    <p>{article.category}</p>
                    <p className="mt-1">
                      {formatDate(article.published)} · {article.readTime}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h2 className="type-h3 text-balance">{article.title}</h2>
                    <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-mute-ink">{article.description}</p>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden size-5 justify-self-end transition-transform duration-500 group-hover:translate-x-1 md:block"
                  />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <CtaSection />
      <JsonLd data={breadcrumbJsonLd([{ name: "Insights", path: "/insights" }])} />
    </>
  );
}
