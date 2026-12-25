import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import {
  FRAMEWORK_CATEGORIES,
  FRAMEWORK_CATEGORY_ORDER,
  frameworksInCategory,
} from "@/content/frameworks";
import { cn } from "@/lib/cn";

/**
 * Frameworks grouped by purpose, as text links. No certification logos, so
 * nothing here can read as organizational certification or endorsement.
 */
export function FrameworksOverview({
  tone = "light",
  showAllLink = true,
  headingLevel = "h2",
}: {
  tone?: "light" | "dark";
  showAllLink?: boolean;
  headingLevel?: "h2";
}) {
  const light = tone === "light";
  const Heading = headingLevel;
  return (
    <section
      aria-labelledby="frameworks-overview"
      className={cn("py-24 sm:py-32", light ? "surface-light bg-paper-art" : "surface-dark bg-ink")}
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>
              Frameworks &amp; compliance expertise
            </Eyebrow>
            <Heading id="frameworks-overview" className="type-h2 text-balance">
              The standards and regulations we help you prepare for.
            </Heading>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className={cn("text-pretty text-lg leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
              We support readiness and implementation. The audit, attestation or certificate comes from
              an independent body, and Code Velocity does not hold or issue any of them.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {FRAMEWORK_CATEGORY_ORDER.map((category, i) => (
            <Reveal
              key={category}
              delay={(i % 2) * 70}
              className={cn(
                "rounded-2xl border p-7 sm:p-8",
                light ? "border-charcoal/10 bg-white/70" : "border-white/10 bg-charcoal",
              )}
            >
              <h3 className="font-display text-xl font-medium tracking-[-0.02em]">
                {FRAMEWORK_CATEGORIES[category].title}
              </h3>
              <p className={cn("mt-2 text-pretty text-[0.9375rem] leading-relaxed", light ? "text-mute-ink" : "text-paper/65")}>
                {FRAMEWORK_CATEGORIES[category].summary}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {frameworksInCategory(category).map((framework) => (
                  <li key={framework.slug}>
                    <Link
                      href={`/frameworks/${framework.slug}`}
                      className={cn(
                        "group inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                        light
                          ? "border-charcoal/20 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-paper"
                          : "border-white/15 text-paper/80 hover:border-lime/60 hover:text-paper",
                      )}
                    >
                      {framework.name}
                      <ArrowRight aria-hidden="true" className="size-3 opacity-50 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {showAllLink && (
          <Reveal className="mt-10">
            <ArrowLink href="/frameworks" className={light ? "text-charcoal" : "text-paper"}>
              See how we support each framework
            </ArrowLink>
          </Reveal>
        )}
      </div>
    </section>
  );
}
