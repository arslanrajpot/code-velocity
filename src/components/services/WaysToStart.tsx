import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";

/**
 * Engagement shapes with honest price ranges: answers "how do we start, and
 * what will it cost?" without a sales call. Keep in step with BUDGET_OPTIONS
 * in src/lib/inquiry.ts.
 */
const WAYS = [
  {
    title: "Find your security and compliance gaps",
    price: "Quoted after a short call",
    time: "Depends on scope",
    body: "A gap assessment against the framework you need, such as ISO 27001, SOC 2, PDPL or SAMA CSF. You get a ranked list of gaps and a roadmap. Effort depends on your size and current controls, so we price it once we understand both.",
    good: "Organizations facing a customer, tender or regulator request.",
    service: "compliance",
  },
  {
    title: "Review what you already have",
    price: "$1,000 – $3,000",
    time: "1–2 weeks",
    body: "A close look at your AI features or a slow app. For AI, this is an AI security assessment. You get a written list of what's risky or broken, ranked by what to fix first.",
    good: "Businesses already running AI or software that worries them.",
    service: "ai-security",
  },
  {
    title: "Fix one costly task",
    price: "$2,000 – $8,000",
    time: "2–5 weeks",
    body: "Pick the job that eats the most of your team's week. We build one focused assistant or automation for it, then check the time it actually saves.",
    good: "Teams who want a quick, measurable win before committing to more.",
    service: "ai-automation",
  },
  {
    title: "Build a first version",
    price: "$8,000 – $25,000",
    time: "6–12 weeks",
    body: "A working first release of your product, portal or internal tool. Only what you need to launch and learn, built so it can grow afterwards.",
    good: "New products and ideas you want in front of real customers.",
    service: "web-saas",
  },
] as const;

export function WaysToStart() {
  return (
    <section aria-labelledby="ways-to-start" className="surface-light bg-paper-art border-t border-charcoal/10 py-24 sm:py-32">
      <div className="container-site">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-6 text-mute-ink">Ways to start</Eyebrow>
            <h2 id="ways-to-start" className="type-h2 text-balance">
              Start small. Grow it if it works.
            </h2>
          </div>
          <p className="text-pretty text-lg leading-relaxed text-mute-ink lg:col-span-5">
            Most first software and AI projects land between $2,000 and $25,000. Security and compliance
            work is scoped after a short call. Whichever you choose, the price and timeline are agreed
            with you before any work starts.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {WAYS.map((way, i) => (
            <Reveal
              as="li"
              key={way.title}
              delay={i * 70}
              className="flex flex-col rounded-2xl border border-charcoal/10 bg-white/75 p-7 shadow-[0_20px_40px_-28px_rgb(13_23_41/0.35)] backdrop-blur-sm sm:p-8"
            >
              <span className="font-mono text-sm text-mute-ink">Option {i + 1}</span>
              <h3 className="type-h3 mt-6">{way.title}</h3>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-2xl font-medium tracking-[-0.02em]">{way.price}</span>
                <span className="text-sm text-mute-ink">{way.time}</span>
              </p>
              <p className="mt-4 text-pretty leading-relaxed text-mute-ink">{way.body}</p>
              <p className="mt-6 border-t border-charcoal/10 pt-5 text-sm leading-relaxed">
                <span className="font-medium">Good for: </span>
                <span className="text-mute-ink">{way.good}</span>
              </p>
              <Link
                href={`/contact?service=${way.service}`}
                className="group mt-auto inline-flex items-center gap-2 pt-7 font-medium"
              >
                <span className="link-underline pb-0.5">Start with this</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          ))}
        </ol>

        <div className="mt-8 grid gap-4 text-sm leading-relaxed text-mute-ink md:grid-cols-2">
          <p>
            <span className="font-medium text-charcoal">Bigger platforms</span> with several
            connected systems, billing and customer accounts usually start from $25,000. We&apos;ll
            break them into stages you can approve one at a time.
          </p>
          <p>
            <span className="font-medium text-charcoal">Running costs</span> for AI and hosting
            are separate, usually tens of dollars a month for a small business. You&apos;ll see the
            estimate before anything is built.
          </p>
        </div>
      </div>
    </section>
  );
}
