import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { frameworks, getFramework } from "@/content/frameworks";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  return frameworks.map((framework) => ({ slug: framework.slug }));
}

export async function generateMetadata({ params }: PageProps<"/frameworks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const framework = getFramework(slug);
  if (!framework) return {};
  return pageMetadata({
    title: framework.metaTitle,
    description: framework.metaDescription,
    path: `/frameworks/${framework.slug}`,
    type: "article",
  });
}

function Bullets({ items, light }: { items: string[]; light: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <span aria-hidden="true" className={`mt-2.5 size-1 shrink-0 ${light ? "bg-lime-deep" : "bg-lime"}`} />
          <span className={`text-pretty ${light ? "text-mute-ink" : "text-paper/70"}`}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function FrameworkPage({ params }: PageProps<"/frameworks/[slug]">) {
  const { slug } = await params;
  const framework = getFramework(slug);
  if (!framework) notFound();

  const related = framework.related
    .map((relatedSlug) => getFramework(relatedSlug))
    .filter((item) => item !== undefined);
  const contactHref = "/contact?service=compliance";

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: framework.fullName,
    description: framework.metaDescription,
    url: `${site.url}/frameworks/${framework.slug}`,
    about: framework.fullName,
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <PageHero
        label={`${framework.kind} guide`}
        title={framework.name}
        intro={
          <>
            <p>{framework.summary}</p>
            <p className="mt-4 text-base text-paper/55">
              {framework.fullName}. Published by {framework.issuer}.
            </p>
          </>
        }
      >
        <ButtonLink href={contactHref} size="lg">
          Book a consultation
        </ButtonLink>
      </PageHero>

      {/* What it is, who it applies to */}
      <section aria-labelledby="what-it-is" className="surface-light py-24 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <Eyebrow className="mb-6 text-mute-ink">What it is</Eyebrow>
            <h2 id="what-it-is" className="type-h2 text-balance">
              {framework.name} in plain terms.
            </h2>
            <div className="mt-8 space-y-5 text-pretty text-lg leading-relaxed text-mute-ink">
              {framework.what.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
            <h3 className="eyebrow mb-5 text-mute-ink">Who it applies to</h3>
            <Bullets items={framework.appliesTo} light />
          </Reveal>
        </div>
      </section>

      {/* Control areas */}
      <section aria-labelledby="control-areas" className="surface-dark bg-charcoal py-24 sm:py-28">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <Eyebrow className="mb-6 text-mute">Key requirements</Eyebrow>
            <h2 id="control-areas" className="type-h2 text-balance">
              What it asks for.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {framework.controlAreas.map((area, i) => (
              <Reveal as="li" key={area.title} delay={(i % 3) * 60} className="bg-charcoal p-7">
                <h3 className="font-display text-lg font-medium leading-snug tracking-[-0.02em] text-balance">{area.title}</h3>
                <p className="mt-3 text-pretty text-[0.9375rem] leading-relaxed text-paper/65">{area.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* How we help + deliverables */}
      <section aria-labelledby="how-we-help" className="surface-light bg-paper-art py-24 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <Eyebrow className="mb-6 text-mute-ink">How Code Velocity helps</Eyebrow>
            <h2 id="how-we-help" className="type-h2 text-balance">
              Readiness and implementation support.
            </h2>
            <div className="mt-8">
              <Bullets items={framework.support} light />
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-2xl border border-charcoal/10 bg-white/75 p-7">
              <h3 className="eyebrow mb-5 text-mute-ink">Typical deliverables</h3>
              <Bullets items={framework.deliverables} light />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who does the formal step */}
      <section aria-labelledby="formal-step" className="surface-dark bg-ink py-20 sm:py-24">
        <div className="container-site">
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <Eyebrow className="mb-6 text-mute">Who does what</Eyebrow>
              <h2 id="formal-step" className="type-h3 flex items-start gap-3 text-balance">
                <ShieldAlert aria-hidden="true" className="mt-1 size-6 shrink-0 text-lime" />
                The formal step is not ours.
              </h2>
            </div>
            <p className="text-pretty text-lg leading-relaxed text-paper/75 lg:col-span-7 lg:col-start-6">
              {framework.formalStep}
            </p>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-frameworks" className="surface-light py-20 sm:py-24">
          <div className="container-site">
            <Reveal>
              <h2 id="related-frameworks" className="eyebrow mb-6 text-mute-ink">
                Related frameworks
              </h2>
            </Reveal>
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/frameworks/${item.slug}`}
                    className="group flex h-full items-center justify-between gap-4 border border-charcoal/15 p-5 transition-colors hover:border-charcoal"
                  >
                    <span className="font-display text-lg tracking-[-0.02em]">{item.name}</span>
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <Reveal className="mt-8">
              <ArrowLink href="/services/cybersecurity-compliance" className="text-charcoal">
                Our cybersecurity and compliance services
              </ArrowLink>
            </Reveal>
          </div>
        </section>
      )}

      <CtaSection
        ctaLabel="Book a compliance consultation"
        ctaHref={contactHref}
        title={
          <>
            Preparing for {framework.name}? <span className="text-gradient-lime">Start with a conversation.</span>
          </>
        }
        description="Tell us what is driving the requirement and where you are today. We'll suggest where to start and what it is likely to involve."
      />
      <JsonLd data={pageJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Frameworks", path: "/frameworks" },
          { name: framework.name, path: `/frameworks/${framework.slug}` },
        ])}
      />
    </>
  );
}
