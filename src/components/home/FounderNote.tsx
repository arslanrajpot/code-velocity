import Image from "next/image";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { founderBackground } from "@/content/company";
import { site } from "@/content/site";

/**
 * The founder, in his own voice. For a founder-led studio this is the sales
 * pitch: who you'll deal with, and how he works.
 */
export function FounderNote() {

  return (
    <section aria-labelledby="founder-note" className="surface-dark grain relative overflow-hidden bg-ink py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgb(56_214_196/0.12),transparent_55%)]"
      />
      <div className="container-site relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <Eyebrow className="mb-6 text-mute">Who you&apos;ll work with</Eyebrow>
          <h2 id="founder-note" className="type-h2 text-balance">
            Hi, I&apos;m Arslan.
          </h2>
          <div className="mt-8 max-w-2xl space-y-5 text-pretty text-lg leading-relaxed text-paper/75">
            <p>
              I started Code Velocity after six years of building software for other companies. That
              included the system behind an athlete training app, an AI research tool that cut a
              four-hour report down to ten minutes, and subscription products with payments and
              customer accounts.
            </p>
            <p>
              When you get in touch, you talk to me, and you&apos;ll hear back{" "}
              {site.contact.replyTime}. Not from an account manager or a sales team. I&apos;ll
              ask about the problem first, then tell you what I&apos;d build, what I&apos;d leave out and
              what it will cost. And if a simple fix will do the job better than AI, I&apos;ll say so.
            </p>
          </div>
          <div className="mt-10">
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={site.booking.url} external size="lg">
                {site.booking.label}
              </ButtonLink>
              <ButtonLink href="/contact" size="lg" variant="secondary">
                Start a Project
              </ButtonLink>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <ArrowLink href={site.founder.linkedin} external className="text-paper">
                LinkedIn
              </ArrowLink>
              <ArrowLink href={site.founder.github} external className="text-paper">
                GitHub
              </ArrowLink>
              <ArrowLink href="/about" className="text-paper">
                Full background
              </ArrowLink>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-charcoal/70 backdrop-blur-sm">
            <Image
              src="/team/arslan-arshad.webp"
              alt="Arslan Arshad, founder of Code Velocity"
              width={800}
              height={1000}
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="aspect-[4/4.2] w-full object-cover object-top"
            />
            <div className="p-7">
              <div>
                <p className="font-display text-xl tracking-[-0.02em]">{site.founder.name}</p>
                <p className="text-sm text-paper/60">Founder, Code Velocity</p>
              </div>
              <dl className="mt-7 space-y-5 border-t border-white/10 pt-6">
                {founderBackground.facts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline gap-4">
                    <dt className="order-2 text-pretty text-sm leading-snug text-paper/65">{fact.label}</dt>
                    <dd className="order-1 w-12 shrink-0 font-display text-3xl font-medium tracking-[-0.03em] text-lime">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-paper/55">
                Experience at {founderBackground.roles.map((role) => role.org).join(", ")}.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
