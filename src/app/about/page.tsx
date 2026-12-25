import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { TeamExpertise } from "@/components/home/TeamExpertise";
import { CredentialsExplained } from "@/components/ui/CredentialsExplained";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { engineeringPrinciples, founderBackground } from "@/content/company";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Code Velocity is an AI security, cybersecurity and technology consultancy. Meet the founder and the cybersecurity and compliance specialist behind it.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Code Velocity"
        title="A technology consultancy built on two kinds of expertise."
        intro={
          <p>
            Code Velocity is new. The people behind it bring professional experience in two areas:
            AI and software engineering, led by our founder, and cybersecurity and compliance, led by
            our security team lead.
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
              Help organizations adopt technology securely and confidently. Build software that works,
              use AI where it actually helps, and say so when it doesn&apos;t.
            </h2>
            <div className="mt-10 grid gap-8 text-pretty text-lg leading-relaxed text-mute-ink md:grid-cols-2">
              <p>
                Security and compliance advice that never reaches the code doesn&apos;t protect anyone,
                and software built without security in mind creates the problems audits find later.
                Having both skills in one team is how we avoid both.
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

      <TeamExpertise tone="dark" />
      <CredentialsExplained tone="light" />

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
                Code Velocity is deliberately small. You work directly with the founder on AI and
                software engineering, and with our compliance specialist on security and regulatory
                work. When a project needs skills beyond ours, such as an independent penetration test
                or a formal audit, we&apos;ll say so and help you find the right firm.
              </p>
            </div>
            <dl className="mt-10 grid max-w-2xl gap-6 border-y border-charcoal/10 py-6 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-mute-ink">Experience</dt>
                <dd className="mt-2">About {founderBackground.yearsExperience} years of professional software engineering</dd>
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
