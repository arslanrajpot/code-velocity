import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { processSteps } from "@/content/company";
import { cn } from "@/lib/cn";

/**
 * What happens after "yes", step by step. Answers "what am I actually signing
 * up for?".
 */
export function HowWeWork({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const light = tone === "light";
  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-title"
      className={cn(
        "relative scroll-mt-16 overflow-hidden py-24 sm:py-32",
        light ? "surface-light border-t border-charcoal/10" : "surface-dark grain bg-ink",
      )}
    >
      <div className="container-site relative">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>How we work</Eyebrow>
            <h2 id="how-we-work-title" className="type-h2 text-balance">
              Working with us is simple.
            </h2>
          </div>
          <p className={cn("text-pretty text-lg leading-relaxed lg:col-span-5", light ? "text-mute-ink" : "text-paper/70")}>
            Six steps, each ending in something you can see and approve. Every decision is explained
            in terms of cost, time and risk.
          </p>
        </Reveal>

        <ol
          className={cn(
            "mt-14 grid gap-px overflow-hidden rounded-2xl border md:grid-cols-2 lg:grid-cols-3",
            light ? "border-charcoal/10 bg-charcoal/10" : "border-white/10 bg-white/10",
          )}
        >
          {processSteps.map((step, i) => (
            <Reveal
              as="li"
              key={step.id}
              delay={(i % 3) * 70}
              className={cn("flex flex-col p-7 sm:p-8", light ? "bg-paper" : "bg-charcoal")}
            >
              <span className={cn("font-mono text-sm", light ? "text-mute-ink" : "text-lime")}>Step {step.index}</span>
              <h3 className="mt-6 font-display text-[1.5rem] font-medium leading-[1.15] tracking-[-0.025em] text-balance">
                {step.title}
              </h3>
              <p className={cn("mt-4 text-pretty leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
                {step.summary}
              </p>
              <ul
                className={cn(
                  "mt-6 space-y-2 border-t pt-5 text-sm leading-relaxed",
                  light ? "border-charcoal/10 text-mute-ink" : "border-white/10 text-paper/60",
                )}
              >
                {step.activities.map((activity) => (
                  <li key={activity} className="flex gap-3">
                    <span aria-hidden="true" className={cn("mt-2 size-1 shrink-0", light ? "bg-lime-deep" : "bg-lime")} />
                    {activity}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-6 text-sm leading-relaxed">
                <span className={cn("font-medium", light ? "text-charcoal" : "text-paper")}>You get: </span>
                <span className={light ? "text-mute-ink" : "text-paper/65"}>{step.output}</span>
              </p>
            </Reveal>
          ))}
        </ol>

      </div>
    </section>
  );
}
