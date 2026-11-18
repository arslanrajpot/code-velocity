import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { problems } from "@/content/problems";

/** Problems a business owner will recognise, each with how we help. */
export function ProblemsWeSolve() {
  return (
    <section aria-labelledby="problems" className="surface-light bg-paper-art relative py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className="mb-6 text-mute-ink">Problems we solve</Eyebrow>
            <h2 id="problems" className="type-h2 text-balance">
              Technology should solve problems, not create more of them.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-mute-ink">
              You don&apos;t need to know which technology you need. If one of these sounds
              familiar, that&apos;s enough to start a conversation. We&apos;ll work out the right
              fix together.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % 3) * 70}
              className="flex flex-col rounded-2xl border border-charcoal/10 bg-white/75 p-7 shadow-[0_20px_40px_-28px_rgb(13_23_41/0.35)] backdrop-blur-sm sm:p-8"
            >
              <span className="font-mono text-sm text-mute-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-display text-[1.5rem] font-medium leading-[1.15] tracking-[-0.025em] text-balance">
                {item.title}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-mute-ink">{item.pain}</p>
              <p className="mt-5 border-t border-charcoal/10 pt-5 text-pretty leading-relaxed">
                <span className="font-medium">How we help: </span>
                <span className="text-mute-ink">{item.help}</span>
              </p>
              <div className="mt-auto pt-6">
                <Link
                  href={`/solutions#${item.solution}`}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium"
                >
                  <span className="link-underline pb-0.5">See the solution</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-500 group-hover:translate-x-1"
                  />
                  <span className="sr-only"> for {item.title.toLowerCase()}</span>
                </Link>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
