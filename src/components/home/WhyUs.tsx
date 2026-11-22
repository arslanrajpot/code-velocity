import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ClientCommitments } from "@/components/ui/ClientCommitments";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { principles } from "@/content/company";

/** Trust and working principles: how we handle your work, and what you can hold us to. */
export function WhyUs() {
  return (
    <section aria-labelledby="why-us" className="surface-dark bg-charcoal py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className="mb-6 text-mute">Trust &amp; working principles</Eyebrow>
            <h2 id="why-us" className="type-h2 text-balance">
              Clear terms, from the first conversation.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-paper/70">
              How we handle your information, who owns the work, and what you can hold us to while
              we build it.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <ClientCommitments tone="dark" />
        </Reveal>

        <ol className="mt-16 grid gap-x-10 gap-y-10 border-t border-white/10 pt-12 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, i) => (
            <Reveal as="li" key={principle.title} delay={(i % 4) * 60} className="flex flex-col">
              <span className="font-mono text-sm text-lime">0{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-balance">
                {principle.title}
              </h3>
              <p className="mt-2 text-pretty leading-relaxed text-paper/65">{principle.statement}</p>
              {principle.evidenceHref.startsWith("/work") && (
                <Link
                  href={principle.evidenceHref}
                  className="group mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium"
                >
                  <span className="link-underline pb-0.5">See the example</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 text-lime transition-transform duration-500 group-hover:translate-x-1"
                  />
                  <span className="sr-only"> for {principle.title}</span>
                </Link>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
