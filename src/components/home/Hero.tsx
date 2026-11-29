import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ArtBackground } from "@/components/ui/ArtBackground";
import { BrowserFrame } from "@/components/work/BrowserFrame";
import { getProject } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";

const HEADLINE = ["Software that", "gives your team", "its hours back."];

/** Verified results from published case studies, in plain words. */
const RESULTS = [
  { value: "10 min", label: "per research report, down from 4 hours", href: "/work/ai-market-research-platform" },
  { value: "27%", label: "of incoming work sorted automatically, at no AI cost", href: "/work/candor" },
  { value: "30 sec", label: "to find an answer in a long video, not 45 minutes", href: "/work/youtube-talker" },
];

export function Hero() {
  const showcase = getProject("candor");
  const shot = showcase?.gallery[0];

  return (
    <section aria-labelledby="hero-title" className="surface-dark grain relative isolate overflow-hidden bg-ink">
      <ArtBackground art="hero" priority position="70% 50%" />
      {/* Keeps the headline side calm and legible over the artwork. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(11_14_17/0.92)_0%,rgb(11_14_17/0.55)_45%,rgb(11_14_17/0.1)_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="container-site relative pb-12 pt-14 sm:pt-20 lg:pb-16 lg:pt-24">
        <p className="eyebrow fade-up mb-8 flex items-center gap-3 text-paper/60 sm:mb-10">
          <span aria-hidden="true" className="size-1.5 bg-lime" />
          AI &amp; Software Development Studio
        </p>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <h1 id="hero-title" className="type-h1 max-w-[15ch] text-paper lg:text-[clamp(3.5rem,5.4vw,5.5rem)]">
              {HEADLINE.map((line, i) => (
                <span key={line} className="line-mask" style={{ "--line": i } as React.CSSProperties}>
                  <span className={i === HEADLINE.length - 1 ? "text-gradient-lime" : undefined}>{line}</span>
                </span>
              ))}
            </h1>

            <div className="fade-up" style={{ "--delay": "350ms" } as React.CSSProperties}>
              <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-paper/80 sm:text-xl">
                We build AI assistants, automation and custom software for businesses tired of doing
                the same work by hand. You deal directly with the engineer who builds it, and you
                agree the price before anything starts.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact" size="lg">
                  Start a Project
                </ButtonLink>
                <ButtonLink
                  href={site.booking.url}
                  external
                  size="lg"
                  variant="secondary"
                  className="bg-ink/30 backdrop-blur-sm"
                >
                  {site.booking.label}
                </ButtonLink>
              </div>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-paper/55">
                Founded by Arslan Arshad, a senior engineer with six years of building software for
                companies in Dubai and Lahore. Every message gets a reply {site.contact.replyTime}.
              </p>
            </div>
          </div>

          {/* Showcase: a real, live product plus verified results. */}
          <div className="fade-up relative min-w-0 lg:col-span-6" style={{ "--delay": "500ms" } as React.CSSProperties}>
            {shot && showcase && (
              <Link href={`/work/${showcase.slug}`} className="group block" aria-label={`${showcase.name} case study`}>
                <BrowserFrame
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  priority
                  className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 lg:rotate-[-1.5deg] lg:group-hover:rotate-0"
                />
                <span className="glass absolute -top-4 left-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-paper sm:left-6">
                  <span aria-hidden="true" className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex size-2 rounded-full bg-lime" />
                  </span>
                  Live product · {showcase.name}
                </span>
              </Link>
            )}

            <ul className="relative z-10 mt-6 grid gap-3 sm:grid-cols-3 lg:-mt-10 lg:ml-8 lg:mr-[-0.5rem]">
              {RESULTS.map((result) => (
                <li key={result.href}>
                  <Link
                    href={result.href}
                    className="group flex h-full flex-col rounded-xl border border-white/10 bg-ink/90 p-4 shadow-[0_20px_40px_-15px_rgb(0_0_0/0.7)] backdrop-blur-md transition-colors hover:border-lime/50"
                  >
                    <span className="font-display text-2xl font-medium tracking-[-0.03em] text-lime">
                      {result.value}
                    </span>
                    <span className="mt-1.5 text-pretty text-[0.8125rem] leading-snug text-paper/70">
                      {result.label}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs text-paper/45 transition-colors group-hover:text-paper">
                      Case study <ArrowUpRight aria-hidden="true" className="size-3" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Capability index: answers "what do you do?" at a glance. */}
      <nav aria-label="Services" className="relative border-t border-white/10 bg-ink/40 backdrop-blur-sm">
        <ul className="container-site grid grid-cols-2 lg:grid-cols-5">
          {services.map((service, i) => (
            <li
              key={service.id}
              className={[
                "border-white/10",
                i % 2 === 1 ? "border-l" : "",
                i >= 2 ? "border-t lg:border-t-0" : "",
                i > 0 ? "lg:border-l" : "",
                i === services.length - 1 && i % 2 === 0 ? "col-span-2 lg:col-span-1" : "",
              ].join(" ")}
            >
              <Link
                href={`/services#${service.id}`}
                className="group flex h-full items-start gap-3 px-1 py-5 transition-colors sm:px-4 lg:py-6"
              >
                <span className="font-mono text-xs text-lime">{service.index}</span>
                <span className="text-sm leading-snug text-paper/70 transition-colors group-hover:text-paper sm:text-[0.9375rem]">
                  {service.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
