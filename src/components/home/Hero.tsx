import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { ArtBackground } from "@/components/ui/ArtBackground";
import { ButtonLink } from "@/components/ui/Button";
import { divisions } from "@/content/divisions";
import { site } from "@/content/site";

const HEADLINE = ["Secure Your Business.", "Build Smarter with AI."];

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
          {site.positioning}
        </p>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <h1
              id="hero-title"
              className="type-h1 max-w-[16ch] text-[clamp(2.4rem,7.4vw,4rem)] text-paper lg:text-[clamp(3rem,4.5vw,4.75rem)]"
            >
              {HEADLINE.map((line, i) => (
                <span key={line} className="line-mask" style={{ "--line": i } as React.CSSProperties}>
                  <span className={i === HEADLINE.length - 1 ? "text-gradient-lime" : undefined}>{line}</span>
                </span>
              ))}
            </h1>

            <div className="fade-up" style={{ "--delay": "350ms" } as React.CSSProperties}>
              <p className="mt-6 font-mono text-sm uppercase tracking-[0.16em] text-lime">{site.tagline}</p>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-paper/80 sm:text-xl">
                Code Velocity helps organizations strengthen cybersecurity, navigate compliance
                requirements, secure AI systems, and build intelligent software solutions tailored to
                their needs.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={site.cta.href} size="lg">
                  {site.cta.label}
                </ButtonLink>
                <ButtonLink
                  href="/services"
                  size="lg"
                  variant="secondary"
                  className="bg-ink/30 backdrop-blur-sm"
                >
                  Explore Our Services
                </ButtonLink>
              </div>
              <p className="mt-7 flex max-w-xl items-start gap-2.5 text-[0.9375rem] leading-relaxed text-paper/75">
                <ShieldCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-lime" />
                One team for cybersecurity, compliance, AI security and software engineering. Every
                message gets a reply {site.contact.replyTime}.
              </p>
            </div>
          </div>

          {/* The four divisions, as the way into the rest of the site. */}
          <div className="fade-up relative min-w-0 lg:col-span-5" style={{ "--delay": "500ms" } as React.CSSProperties}>
            <nav
              aria-label="Our four service divisions"
              className="rounded-2xl border border-white/10 bg-charcoal/70 p-3 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] backdrop-blur-md"
            >
              <p className="px-3 pb-3 pt-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-paper/55">
                Four divisions, one team
              </p>
              <ul>
                {divisions.map((division) => (
                  <li key={division.slug} className="border-t border-white/10 first:border-t-0">
                    <Link
                      href={`/services/${division.slug}`}
                      className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-white/[0.04] sm:p-4"
                    >
                      <span className="pt-1 font-mono text-sm text-lime">{division.index}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg tracking-[-0.02em] text-paper">
                          {division.title}
                        </span>
                        <span className="mt-1 block text-pretty text-sm leading-snug text-paper/60">
                          {division.tagline}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-1.5 size-4 shrink-0 text-paper/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-paper/55">
              Code Velocity is a consultancy. We prepare you for audits and certifications, which are
              carried out by independent bodies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
