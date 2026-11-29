import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { problems } from "@/content/problems";

/** The home page's plain-language pitch: a familiar problem, what we'd build, and proof. */
export function ProblemsWeSolve() {
  return (
    <section aria-labelledby="problems" className="surface-light bg-paper-art relative py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className="mb-6 text-mute-ink">
              Sound familiar?
            </Eyebrow>
            <h2 id="problems" className="type-h2 text-balance">
              You describe the problem. We build what fixes it.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-mute-ink">
              You don&apos;t need to know the technology. Tell us where time, money or customers are
              slipping away. Here is what that usually turns into, with results from work we can
              show you.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {problems.map((item, i) => (
            <Reveal
              as="li"
              key={item.problem}
              delay={(i % 2) * 80}
              className={`${i === problems.length - 1 && i % 2 === 0 ? "md:col-span-2 " : ""}group relative flex flex-col rounded-2xl border border-charcoal/10 bg-white/70 p-7 shadow-[0_1px_0_rgb(16_20_24/0.04),0_20px_40px_-28px_rgb(16_20_24/0.35)] backdrop-blur-sm transition-shadow duration-500 hover:shadow-[0_1px_0_rgb(16_20_24/0.04),0_30px_60px_-28px_rgb(16_20_24/0.45)] sm:p-9`}
            >
              <Quote aria-hidden="true" className="size-6 text-lime-deep" strokeWidth={1.5} />
              <p className="mt-5 font-display text-[1.6rem] font-medium leading-[1.15] tracking-[-0.025em] text-balance">
                {item.problem}
              </p>
              <p className="mt-5 text-pretty leading-relaxed text-mute-ink">
                <span className="font-medium text-charcoal">What we build: </span>
                {item.answer}
              </p>
              <Link
                href={item.proof.href}
                className="mt-8 flex items-center justify-between gap-4 rounded-xl bg-charcoal px-5 py-4 text-paper transition-colors hover:bg-ink"
              >
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-display text-xl font-medium tracking-[-0.02em] text-lime">
                    {item.proof.value}
                  </span>
                  <span className="text-sm text-paper/70">{item.proof.label}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm">
                  See how
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 text-lime transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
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
