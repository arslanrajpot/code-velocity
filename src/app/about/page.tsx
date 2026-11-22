import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { engineeringPrinciples, founderBackground } from "@/content/company";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Code Velocity is a founder-led AI and software company. Meet Arslan Arshad and the engineering experience behind the studio.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Code Velocity"
        title="A founder-led software company."
        intro={
          <p>
            Code Velocity is new. The experience behind it isn&apos;t: six years of building
            business platforms, AI research tools and AI assistants that real companies use today.
          </p>
        }
      />

      {/* Mission */}
      <section aria-labelledby="mission" className="surface-light py-24 sm:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <Eyebrow className="mb-6 text-mute-ink">
              Our mission
            </Eyebrow>
          </Reveal>
          <Reveal delay={60} className="lg:col-span-8">
            <h2 id="mission" className="type-h2 text-balance">
              Take the slow, repetitive parts of running a business and hand them to software that
              works. Use AI where it actually helps, and say so when it doesn&apos;t.
            </h2>
            <div className="mt-10 grid gap-8 text-pretty text-lg leading-relaxed text-mute-ink md:grid-cols-2">
              <p>
                Plenty of software gets built. Less of it solves the problem it was meant to, keeps
                working as the business grows, and can be changed without fear. That&apos;s the bar
                we hold ourselves to.
              </p>
              <p>
                With AI the bar is higher still. A convincing demo is easy. A system you can trust
                with your customers has to check its sources, be tested properly and know what to
                do when it isn&apos;t sure.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy" className="surface-dark bg-charcoal py-24 sm:py-32">
        <div className="container-site">
          <Reveal className="max-w-4xl">
            <Eyebrow className="mb-6 text-mute">
              Development philosophy
            </Eyebrow>
            <h2 id="philosophy" className="type-h2 text-balance">
              How we build things.
            </h2>
          </Reveal>
          <ol className="mt-16 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
            {engineeringPrinciples.map((principle, i) => (
              <Reveal as="li" key={principle.title} delay={(i % 2) * 80} className="bg-charcoal p-7 sm:p-10">
                <span className="font-mono text-sm text-lime">0{i + 1}</span>
                <h3 className="type-h3 mt-8">{principle.title}</h3>
                <p className="mt-4 max-w-md text-pretty leading-relaxed text-paper/65">{principle.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Founder */}
      <section aria-labelledby="foundation" className="surface-light bg-paper-art py-24 sm:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <Image
              src="/team/arslan-arshad.webp"
              alt="Arslan Arshad, founder of Code Velocity"
              width={800}
              height={1000}
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="aspect-[4/4.4] w-full max-w-sm rounded-2xl border border-charcoal/10 object-cover object-top"
            />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-7 lg:col-start-6">
            <Eyebrow className="mb-6 text-mute-ink">The founder</Eyebrow>
            <h2 id="foundation" className="type-h2 text-balance">
              {site.founder.name}
            </h2>
            <p className="mt-2 text-lg text-mute-ink">{site.founder.title}</p>
            <div className="mt-8 max-w-2xl space-y-5 text-pretty text-lg leading-relaxed text-mute-ink">
              <p className="text-charcoal">&ldquo;{founderBackground.summary}&rdquo;</p>
              <p>
                Code Velocity is deliberately small. You work directly with the engineer who designs
                and builds your system, from the first call to launch. When a project needs skills
                beyond ours, we&apos;ll say so before you commit.
              </p>
            </div>
            <dl className="mt-10 grid max-w-2xl gap-6 border-y border-charcoal/10 py-6 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-mute-ink">Experience</dt>
                <dd className="mt-2">{founderBackground.yearsExperience} years building production software</dd>
              </div>
              <div>
                <dt className="eyebrow text-mute-ink">Education</dt>
                <dd className="mt-2">{founderBackground.education}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              <ArrowLink href={site.founder.linkedin} external className="text-charcoal">
                LinkedIn
              </ArrowLink>
              <ArrowLink href={site.founder.github} external className="text-charcoal">
                GitHub
              </ArrowLink>
              <ArrowLink href="/work" className="text-charcoal">
                See the work
              </ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection />
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
    </>
  );
}
