import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ArtBackground } from "@/components/ui/ArtBackground";
import { SolutionVisual } from "@/components/solutions/SolutionVisual";
import { site } from "@/content/site";

const HEADLINE = ["Cut manual work.", "Connect your systems.", "Build what's missing."];

/** Verified results from published case studies, each with its attribution. */
const RESULTS = [
  {
    value: "10 min",
    label: "per research report, down from 4 hours",
    href: "/work/ai-market-research-platform",
    source: "Founder experience",
  },
  {
    value: "27%",
    label: "of job postings filtered out by simple rules, before any AI cost",
    href: "/work/candor",
    source: "Independent project",
  },
  {
    value: "30 sec",
    label: "to find an answer in a long video, not 45 minutes",
    href: "/work/youtube-talker",
    source: "Independent project",
  },
];

export function Hero() {

  return (
    <section aria-labelledby="hero-title" className="surface-dark grain relative isolate overflow-hidden bg-ink">
      <ArtBackground art="hero" priority position="70% 50%" />
      {/* Keeps the headline side calm and legible over the artwork. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(8_16_31/0.92)_0%,rgb(8_16_31/0.55)_45%,rgb(8_16_31/0.1)_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="container-site relative pb-16 pt-14 sm:pt-20 lg:pb-24 lg:pt-24">
        <p className="eyebrow fade-up mb-8 flex items-center gap-3 text-paper/60 sm:mb-10">
          <span aria-hidden="true" className="size-1.5 bg-lime" />
          AI &amp; software development company
        </p>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <h1 id="hero-title" className="type-h1 max-w-[21ch] text-[clamp(2.4rem,7.4vw,4rem)] text-paper lg:text-[clamp(3rem,4.5vw,4.75rem)]">
              {HEADLINE.map((line, i) => (
                <span key={line} className="line-mask" style={{ "--line": i } as React.CSSProperties}>
                  <span className={i === HEADLINE.length - 1 ? "text-gradient-lime" : undefined}>{line}</span>
                </span>
              ))}
            </h1>

            <div className="fade-up" style={{ "--delay": "350ms" } as React.CSSProperties}>
              <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-paper/80 sm:text-xl">
                We help businesses reduce manual work, connect their systems, and build AI and custom
                software that solves real operational problems.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={site.cta.href} size="lg">
                  {site.cta.label}
                </ButtonLink>
                <ButtonLink
                  href="/work"
                  size="lg"
                  variant="secondary"
                  className="bg-ink/30 backdrop-blur-sm"
                >
                  Explore Our Work
                </ButtonLink>
              </div>
              <p className="mt-7 flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-paper/75">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-lime" />
                No technical knowledge required. Just tell us what you want to achieve.
              </p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-paper/50">
                Founded by Arslan Arshad, a senior engineer with six years of building software
                businesses run on. Every message gets a reply {site.contact.replyTime}.
              </p>
            </div>
          </div>

          {/* What we build (illustrative), then verified results from real projects. */}
          <div className="fade-up relative min-w-0 lg:col-span-6" style={{ "--delay": "500ms" } as React.CSSProperties}>
            <figure className="rounded-2xl border border-white/10 bg-charcoal/70 p-3 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] backdrop-blur-md">
              <figcaption className="flex items-center justify-between gap-4 px-2 pb-3 pt-1 text-xs text-paper/60">
                <span>Examples of what we build</span>
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-paper/55">Illustration</span>
              </figcaption>
              <div className="grid gap-3 sm:grid-cols-2">
                <SolutionVisual kind="chat" label={false} size="compact" />
                <div className="hidden sm:block">
                  <SolutionVisual kind="knowledge" label={false} size="compact" />
                </div>
                <div className="hidden sm:col-span-2 sm:block">
                  <SolutionVisual kind="workflow" label={false} size="strip" />
                </div>
              </div>
            </figure>

            <ul aria-label="Results from our work" className="mt-4 grid gap-3 sm:grid-cols-3">
              {RESULTS.map((result) => (
                <li key={result.href}>
                  <Link
                    href={result.href}
                    className="group flex h-full items-center gap-4 rounded-xl border border-white/10 bg-ink/80 p-4 backdrop-blur-md transition-colors hover:border-lime/50 sm:flex-col sm:items-start sm:gap-0"
                  >
                    <span className="min-w-[4.5rem] shrink-0 whitespace-nowrap font-display text-2xl font-medium tracking-[-0.03em] text-lime sm:w-auto">
                      {result.value}
                    </span>
                    <span className="flex flex-col sm:mt-1.5 sm:flex-1">
                      <span className="text-pretty text-[0.8125rem] leading-snug text-paper/70">{result.label}</span>
                      <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-paper/55 transition-colors group-hover:text-paper sm:mt-auto sm:pt-3">
                        {result.source} <ArrowUpRight aria-hidden="true" className="size-3" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </section>
  );
}
