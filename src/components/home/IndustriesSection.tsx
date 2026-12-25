import Link from "next/link";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { industries } from "@/content/industries";

/** Sectors we focus on. A statement of focus, not a client list. */
export function IndustriesSection() {
  return (
    <section aria-labelledby="industries" className="surface-light py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className="mb-6 text-mute-ink">Industries we serve</Eyebrow>
            <h2 id="industries" className="type-h2 text-balance">
              Built for organizations that answer to regulators and customers.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-mute-ink">
              These are the sectors we focus on. They show where our experience is, not a list of past
              clients.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((industry, i) => (
            <Reveal as="li" key={industry.id} delay={(i % 5) * 50} className="bg-paper">
              <Link
                href={`/industries#${industry.id}`}
                className="group flex h-full flex-col p-6 transition-colors hover:bg-white sm:p-7"
              >
                <span className="font-mono text-sm text-mute-ink">0{i + 1}</span>
                <h3 className="mt-5 font-display text-lg font-medium leading-snug tracking-[-0.02em] text-balance">
                  {industry.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-mute-ink">{industry.needs[0]}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10">
          <ArrowLink href="/industries" className="text-charcoal">
            What we do for each industry
          </ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
