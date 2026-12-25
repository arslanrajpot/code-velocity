import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { APPROACH_STEPS } from "@/content/divisions";
import { cn } from "@/lib/cn";

export const GENERAL_APPROACH: readonly [string, string, string, string, string] = [
  "Learn about your business, requirements and risks.",
  "Identify gaps, challenges and opportunities.",
  "Develop a practical roadmap you can act on.",
  "Deliver the agreed security, compliance, AI or software work.",
  "Support ongoing improvement and optimization.",
];

/**
 * Understand, Assess, Plan, Implement, Improve. The home page shows the
 * general version, each division page its own wording.
 */
export function Approach({
  steps = GENERAL_APPROACH,
  tone = "light",
  id = "approach",
  title = "A straightforward way of working.",
  intro = "Five steps, each ending in something you can see and approve. We adapt the detail to the kind of work.",
}: {
  steps?: readonly [string, string, string, string, string];
  tone?: "light" | "dark";
  id?: string;
  title?: string;
  intro?: string;
}) {
  const light = tone === "light";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "scroll-mt-16 py-24 sm:py-32",
        light ? "surface-light border-t border-charcoal/10" : "surface-dark bg-charcoal",
      )}
    >
      <div className="container-site">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Our approach</Eyebrow>
            <h2 id={`${id}-title`} className="type-h2 text-balance">
              {title}
            </h2>
          </div>
          <p className={cn("text-pretty text-lg leading-relaxed lg:col-span-5", light ? "text-mute-ink" : "text-paper/70")}>
            {intro}
          </p>
        </Reveal>

        <ol
          className={cn(
            "mt-14 grid gap-px overflow-hidden rounded-2xl border md:grid-cols-2 lg:grid-cols-5",
            light ? "border-charcoal/10 bg-charcoal/10" : "border-white/10 bg-white/10",
          )}
        >
          {APPROACH_STEPS.map((step, i) => (
            <Reveal
              as="li"
              key={step}
              delay={i * 60}
              className={cn("flex flex-col p-7", light ? "bg-paper" : "bg-charcoal")}
            >
              <span className={cn("font-mono text-sm", light ? "text-mute-ink" : "text-lime")}>0{i + 1}</span>
              <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.025em]">{step}</h3>
              <p className={cn("mt-3 text-pretty leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
                {steps[i]}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
