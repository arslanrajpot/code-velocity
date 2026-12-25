import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, FileCheck2, ShieldAlert } from "lucide-react";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { AiSecurityRisks } from "@/components/home/AiSecurityRisks";
import { FrameworksOverview } from "@/components/home/FrameworksOverview";
import { JsonLd } from "@/components/seo/JsonLd";
import { Approach } from "@/components/services/Approach";
import { Packages } from "@/components/services/Packages";
import { RagAssessment, SamplesTeaser } from "@/components/services/RagAssessment";
import { SectionNav, type SectionNavItem } from "@/components/services/SectionNav";
import { WhoDelivers } from "@/components/services/WhoDelivers";
import { ServiceDetails } from "@/components/services/ServiceDetails";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { TechBadge } from "@/components/ui/TechBadge";
import { AttributionBadge } from "@/components/work/AttributionBadge";
import { divisions, getDivision, type Division } from "@/content/divisions";
import { getProject } from "@/content/projects";
import { packages } from "@/content/packages";
import { sampleDeliverables } from "@/content/samples";
import { servicesInGroup } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  return divisions.map((division) => ({ slug: division.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const division = getDivision(slug);
  if (!division) return {};
  return pageMetadata({
    title: division.metaTitle,
    description: division.metaDescription,
    path: `/services/${division.slug}`,
  });
}

type Tone = "light" | "dark";

function ProblemsSection({ division, tone }: { division: Division; tone: Tone }) {
  const light = tone === "light";
  return (
    <section
      id="overview"
      aria-labelledby="problems-title"
      className={cn("scroll-mt-28 py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-charcoal")}
    >
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Problems we address</Eyebrow>
          <h2 id="problems-title" className="type-h2 text-balance">
            Does any of this sound familiar?
          </h2>
        </Reveal>
        <ul className={cn("border-t lg:col-span-7", light ? "border-charcoal/15" : "border-white/10")}>
          {division.problems.map((problem, i) => (
            <Reveal
              as="li"
              key={problem}
              delay={i * 40}
              className={cn(
                "flex gap-5 border-b py-5 text-lg leading-snug",
                light ? "border-charcoal/15" : "border-white/10",
              )}
            >
              <span className={cn("pt-0.5 font-mono text-sm", light ? "text-mute-ink" : "text-lime")}>0{i + 1}</span>
              <span className="text-pretty">{problem}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function OfferingsSection({ division, tone }: { division: Division; tone: Tone }) {
  const light = tone === "light";
  const muted = light ? "text-mute-ink" : "text-paper/65";
  return (
    <section
      id="services"
      aria-labelledby="offerings-title"
      className={cn("scroll-mt-28 py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-ink grain")}
    >
      <div className="container-site relative">
        <Reveal className="max-w-3xl">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Services</Eyebrow>
          <h2 id="offerings-title" className="type-h2 text-balance">
            What we do.
          </h2>
        </Reveal>

        <ul
          className={cn(
            "mt-14 grid gap-px overflow-hidden rounded-2xl border md:grid-cols-2 lg:grid-cols-3",
            light ? "border-charcoal/10 bg-charcoal/10" : "border-white/10 bg-white/10",
          )}
        >
          {division.offerings.map((offering, i) => (
            <Reveal
              as="li"
              key={offering.title}
              delay={(i % 3) * 60}
              className={cn("flex flex-col p-7", light ? "bg-paper" : "bg-charcoal")}
            >
              <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.02em] text-balance">
                {offering.title}
              </h3>
              <p className={cn("mt-3 text-pretty text-[0.9375rem] leading-relaxed", muted)}>{offering.body}</p>
            </Reveal>
          ))}
        </ul>

      </div>
    </section>
  );
}

function DeliverablesSection({ division, tone }: { division: Division; tone: Tone }) {
  const light = tone === "light";
  const muted = light ? "text-mute-ink" : "text-paper/65";
  return (
    <section
      id="deliverables"
      aria-labelledby="deliverables-title"
      className={cn("scroll-mt-28 py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-ink grain")}
    >
      <div className="container-site relative">
        <Reveal className="max-w-3xl">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>What you receive</Eyebrow>
          <h2 id="deliverables-title" className="type-h2 text-balance">
            Typical deliverables.
          </h2>
          <p className={cn("mt-6 text-pretty text-lg leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
            Documents and working results you can keep, share with auditors or customers, and act on.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {division.deliverables.map((item, i) => (
            <Reveal
              as="li"
              key={item}
              delay={(i % 4) * 50}
              className={cn(
                "flex gap-4 rounded-2xl border p-5",
                light ? "border-charcoal/10 bg-white/70" : "border-white/10 bg-charcoal",
              )}
            >
              <FileCheck2 aria-hidden="true" className={cn("mt-0.5 size-5 shrink-0", light ? "text-lime-deep" : "text-lime")} />
              <span className="text-pretty text-[0.9375rem] leading-snug">{item}</span>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={80} className="mt-10 max-w-3xl">
          <div className={cn("rounded-2xl border p-6", light ? "border-charcoal/15 bg-white/60" : "border-white/10 bg-ink/60")}>
            <p className="flex items-center gap-2.5 font-medium">
              <ShieldAlert aria-hidden="true" className="size-4 text-lime-deep" />
              {division.boundary.title}
            </p>
            <p className={cn("mt-2 text-pretty text-sm leading-relaxed", muted)}>{division.boundary.body}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FrameworkLinks({ division, tone }: { division: Division; tone: Tone }) {
  // Cybersecurity page: the full overview. Other pages don't list frameworks here.
  if (!division.frameworkSlugs) return null;
  return <FrameworksOverview tone={tone} />;
}

function ReferencesSection({ division, tone }: { division: Division; tone: Tone }) {
  if (!division.references) return null;
  const light = tone === "light";
  return (
    <section
      aria-labelledby="references-title"
      className={cn("py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-charcoal")}
    >
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Industry frameworks we work from</Eyebrow>
          <h2 id="references-title" className="type-h2 text-balance">
            Recognised references, not our own invention.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {division.references.map((reference, i) => (
            <Reveal
              as="li"
              key={reference.name}
              delay={i * 60}
              className={cn("rounded-2xl border p-7", light ? "border-charcoal/10 bg-white/70" : "border-white/10 bg-ink/60")}
            >
              <h3 className="font-display text-xl font-medium tracking-[-0.02em]">{reference.name}</h3>
              <p className={cn("mt-3 text-pretty leading-relaxed", light ? "text-mute-ink" : "text-paper/65")}>
                {reference.body}
              </p>
            </Reveal>
          ))}
        </ul>
        <p className={cn("mt-8 max-w-2xl text-sm leading-relaxed", light ? "text-mute-ink" : "text-paper/55")}>
          Referencing these resources does not mean they endorse Code Velocity or that our work is
          certified against them.
        </p>
      </div>
    </section>
  );
}

function TechnologiesSection({ division, tone }: { division: Division; tone: Tone }) {
  if (!division.technologies) return null;
  const light = tone === "light";
  return (
    <section
      aria-labelledby="tech-title"
      className={cn("py-20 sm:py-24", light ? "surface-light" : "surface-dark bg-ink")}
    >
      <div className="container-site grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Technologies</Eyebrow>
          <h2 id="tech-title" className="type-h3 text-balance">
            Tools we use in shipped work.
          </h2>
        </Reveal>
        <Reveal delay={60} className="lg:col-span-8">
          <ul className="flex flex-wrap gap-2">
            {division.technologies.map((name) => (
              <li key={name}>
                <TechBadge name={name} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function WorkSection({ division, tone }: { division: Division; tone: Tone }) {
  const light = tone === "light";
  const projects = division.relatedProjects.map((slug) => getProject(slug)).filter((project) => project !== undefined);
  if (projects.length === 0 && !division.showDemonstrations) return null;
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className={cn("scroll-mt-28 py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-charcoal")}
    >
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Related work &amp; demonstrations</Eyebrow>
          <h2 id="work-title" className="type-h2 text-balance">
            See how we build.
          </h2>
          <p className={cn("mt-6 text-pretty text-lg leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
            Every project is labelled with where it came from. Demonstrations and sample deliverables are
            educational, and are never presented as client engagements.
          </p>
        </Reveal>

        {projects.length > 0 && (
          <ul className={cn("mt-12 border-t", light ? "border-charcoal/15" : "border-white/10")}>
            {projects.map((project) => (
              <li key={project.slug} className={cn("border-b", light ? "border-charcoal/15" : "border-white/10")}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5"
                >
                  <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="font-display text-xl tracking-[-0.02em]">{project.name}</span>
                    <AttributionBadge type={project.attribution.type} tone={light ? "light" : "dark"} />
                  </span>
                  <span className={cn("flex items-center gap-3 text-sm", light ? "text-mute-ink" : "text-paper/60")}>
                    {project.tagline}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {division.showDemonstrations && (
          <Reveal className="mt-10">
            <ArrowLink href="/demonstrations" className={light ? "text-charcoal" : "text-paper"}>
              Security demonstrations and sample deliverables
            </ArrowLink>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export default async function DivisionPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const division = getDivision(slug);
  if (!division) notFound();

  const details = servicesInGroup(division.slug);
  const others = divisions.filter((item) => item.slug !== division.slug);

  // Alternate the tone of each body section after the dark hero.
  let n = 0;
  const next = (): Tone => (n++ % 2 === 0 ? "light" : "dark");
  const sections: React.ReactNode[] = [];
  const add = (node: (tone: Tone) => React.ReactNode) => sections.push(node(next()));

  add((t) => <ProblemsSection key="problems" division={division} tone={t} />);
  add((t) => <OfferingsSection key="offerings" division={division} tone={t} />);
  add((t) => <Packages key="packages" items={packages[division.slug]} tone={t} contactService={division.contactService} />);
  add((t) => <DeliverablesSection key="deliverables" division={division} tone={t} />);
  if (division.slug === "cybersecurity-compliance") {
    add((t) => <WhoDelivers key="team" tone={t} />);
    add((t) => <SamplesTeaser key="samples" tone={t} items={sampleDeliverables.map(({ id, title }) => ({ id, title }))} />);
  }
  if (division.frameworkSlugs) add((t) => <FrameworkLinks key="frameworks" division={division} tone={t} />);
  if (division.slug === "ai-security") {
    add((t) => <RagAssessment key="rag" tone={t} />);
    add((t) => <AiSecurityRisks key="risks" tone={t} />);
  }
  if (division.references) add((t) => <ReferencesSection key="refs" division={division} tone={t} />);
  if (division.technologies) add((t) => <TechnologiesSection key="tech" division={division} tone={t} />);
  if (details.length > 0) add((t) => <ServiceDetails key="details" services={details} tone={t} />);
  add((t) => (
    <Approach
      key="approach"
      steps={division.approach}
      tone={t}
      title={`How ${division.engagementPhrase} works.`}
    />
  ));
  add((t) => <WorkSection key="work" division={division} tone={t} />);

  const nav: SectionNavItem[] = [
    { href: "#overview", label: "Overview" },
    { href: "#services", label: "Services" },
    { href: "#packages", label: "Packages" },
    { href: "#deliverables", label: "Deliverables" },
    ...(division.slug === "cybersecurity-compliance" ? [{ href: "#team", label: "Who delivers" }, { href: "#samples", label: "Examples" }] : []),
    ...(division.slug === "ai-security" ? [{ href: "#rag-assessment", label: "Examples" }] : []),
    ...(division.slug === "ai-solutions" || division.slug === "custom-software-development" ? [{ href: "#work", label: "Examples" }] : []),
    { href: "#approach", label: "Process" },
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: division.title,
    description: division.metaDescription,
    url: `${site.url}/services/${division.slug}`,
    serviceType: division.title,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: ["United States", "United Kingdom", "Europe", "Saudi Arabia", "Middle East"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: division.title,
      itemListElement: division.offerings.map((offering) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: offering.title, description: offering.body },
      })),
    },
  };

  return (
    <>
      <PageHero
        label={`Service ${division.index} of 04`}
        title={division.title}
        intro={
          <>
            {division.intro.map((paragraph) => (
              <p key={paragraph} className="mb-4 last:mb-0">
                {paragraph}
              </p>
            ))}
          </>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/contact?service=${division.contactService}`} size="lg">
            {division.ctaLabel}
          </ButtonLink>
          <ButtonLink href="#services" size="lg" variant="secondary">
            See what we do
          </ButtonLink>
        </div>
      </PageHero>

      <SectionNav items={nav} />

      {sections.map((node, i) => (
        <div key={i}>{node}</div>
      ))}

      <section aria-label="Other services" className="surface-dark border-t border-white/10 bg-ink py-14">
        <div className="container-site">
          <p className="eyebrow mb-6 text-paper/55">Other service divisions</p>
          <ul className="grid gap-3 md:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/services/${other.slug}`}
                  className="group flex items-center justify-between gap-4 border border-white/10 p-5 transition-colors hover:border-lime/50"
                >
                  <span className="font-display text-lg tracking-[-0.02em]">{other.shortTitle}</span>
                  <ArrowRight aria-hidden="true" className="size-4 text-paper/40 transition-transform group-hover:translate-x-1 group-hover:text-lime" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection
        title={
          <>
            Ready to talk about <span className="text-gradient-lime">{division.shortTitle.toLowerCase()}?</span>
          </>
        }
        ctaLabel={division.ctaLabel}
        ctaHref={`/contact?service=${division.contactService}`}
        description={`Tell us where you are and what you need. We'll reply ${site.contact.replyTime} with questions and a suggested next step.`}
      />
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: "/services" },
          { name: division.shortTitle, path: `/services/${division.slug}` },
        ])}
      />
    </>
  );
}
