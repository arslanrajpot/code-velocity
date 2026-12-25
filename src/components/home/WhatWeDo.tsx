import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { divisions } from "@/content/divisions";

/** The four divisions at a glance. Each links to its own page. */
export function WhatWeDo() {
  return (
    <section aria-labelledby="what-we-do" className="surface-dark bg-charcoal py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className="mb-6 text-mute">What we do</Eyebrow>
            <h2 id="what-we-do" className="type-h2 text-balance">
              Security, compliance, AI and software, from one team.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-paper/70">
              Four service divisions that work together. Most clients start with one and add others as
              their needs grow.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {divisions.map((division, i) => (
            <Reveal as="li" key={division.slug} delay={(i % 2) * 70} className="flex">
              <Link
                href={`/services/${division.slug}`}
                className="group flex w-full flex-col rounded-2xl border border-white/10 bg-ink/60 p-7 transition-colors hover:border-lime/50 sm:p-8"
              >
                <span className="font-mono text-sm text-lime">{division.index}</span>
                <h3 className="type-h3 mt-6">{division.title}</h3>
                <p className="mt-3 text-pretty leading-relaxed text-paper/65">{division.tagline}</p>
                <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-[0.9375rem] leading-relaxed">
                  <div>
                    <dt className="eyebrow mb-1 text-mute">The problem</dt>
                    <dd className="text-pretty text-paper/75">{division.solves}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow mb-1 text-lime">What we deliver</dt>
                    <dd className="text-pretty text-paper/90">{division.delivers}</dd>
                  </div>
                </dl>
                <span className="mt-auto inline-flex items-center gap-2 pt-7 font-medium text-paper">
                  <span className="link-underline pb-0.5">Explore {division.shortTitle}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-lime"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
