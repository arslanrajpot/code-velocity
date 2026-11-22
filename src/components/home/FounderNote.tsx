import Image from "next/image";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { founderBackground } from "@/content/company";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

/**
 * The founder, in his own voice. For a founder-led studio this is the sales
 * pitch: who you'll deal with, and how he works.
 */
export function FounderNote() {
  return (
    <section aria-labelledby="founder-note" className="surface-light bg-paper-art relative py-24 sm:py-32">
      <div className="container-site relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <Eyebrow className="mb-6 text-mute-ink">Meet the founder</Eyebrow>
          <h2 id="founder-note" className="type-h2 text-balance">
            Hi, I&apos;m Arslan.
          </h2>
          <div className="mt-8 max-w-2xl space-y-5 text-pretty text-lg leading-relaxed text-mute-ink">
            <p className="text-charcoal">{founderBackground.summary}</p>
            <p>
              When you get in touch, you talk to me, and you&apos;ll hear back{" "}
              {site.contact.replyTime}. I&apos;ll ask about the problem first, then tell you what
              I&apos;d build, what it will cost and how long it will take. If a simple fix will do the
              job better than AI, I&apos;ll say so.
            </p>
          </div>
          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4 border-y border-charcoal/10 py-6">
            {[
              { value: founderBackground.yearsExperience, label: "Years building production software" },
              { value: String(projects.length), label: "Published case studies" },
              { value: String(projects.filter((project) => project.live).length), label: "Live demos" },
            ].map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse">
                <dt className="mt-1.5 text-pretty text-sm leading-snug text-mute-ink">{fact.label}</dt>
                <dd className="font-display text-3xl font-medium tracking-[-0.03em]">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={site.cta.href} size="lg" variant="dark">
                {site.cta.label}
              </ButtonLink>
              <ButtonLink href={site.booking.url} external size="lg" variant="secondary-light">
                {site.booking.label}
              </ButtonLink>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <ArrowLink href={site.founder.linkedin} external className="text-charcoal">
                LinkedIn
              </ArrowLink>
              <ArrowLink href={site.founder.github} external className="text-charcoal">
                GitHub
              </ArrowLink>
              <ArrowLink href="/about" className="text-charcoal">
                Full background
              </ArrowLink>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
          <div className="overflow-hidden rounded-2xl border border-charcoal/10 bg-white/80 shadow-[0_20px_40px_-28px_rgb(13_23_41/0.35)]">
            <Image
              src="/team/arslan-arshad.webp"
              alt="Arslan Arshad, founder of Code Velocity"
              width={800}
              height={1000}
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="aspect-[4/4.2] w-full object-cover object-top"
            />
            <div className="p-7">
              <p className="font-display text-xl tracking-[-0.02em]">{site.founder.name}</p>
              <p className="text-sm text-mute-ink">{site.founder.title}</p>
              <p className="mt-5 border-t border-charcoal/10 pt-5 text-sm leading-relaxed text-mute-ink">
                {founderBackground.education}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
