import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { aiRisks } from "@/content/insights";
import { cn } from "@/lib/cn";

/**
 * The security risks of LLMs, RAG and agents, in plain language with the
 * technical version one click away. Used on the home page and the AI
 * Security page.
 */
export function AiSecurityRisks({
  tone = "dark",
  compact = false,
}: {
  tone?: "light" | "dark";
  /** Home page: show only the plain-language line. */
  compact?: boolean;
}) {
  const light = tone === "light";
  return (
    <section
      aria-labelledby="ai-risks"
      className={cn("py-24 sm:py-32", light ? "surface-light" : "surface-dark grain bg-ink")}
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Why AI security matters</Eyebrow>
            <h2 id="ai-risks" className="type-h2 text-balance">
              AI systems fail in ways ordinary software doesn&apos;t.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className={cn("text-pretty text-lg leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
              Language models read untrusted text, retrieve your documents and increasingly act on your
              behalf. These are the risks we look for, using the OWASP Top 10 for LLM Applications, the NIST
              AI Risk Management Framework and MITRE ATLAS.
            </p>
          </Reveal>
        </div>

        <ol className={cn("mt-14 border-t", light ? "border-charcoal/15" : "border-white/10")}>
          {aiRisks.map((risk, i) => (
            <Reveal
              as="li"
              key={risk.id}
              delay={(i % 3) * 50}
              className={cn("grid gap-4 border-b py-7 md:grid-cols-12 md:gap-10", light ? "border-charcoal/15" : "border-white/10")}
            >
              <h3 className="flex items-baseline gap-4 md:col-span-4">
                <span className={cn("font-mono text-sm", light ? "text-mute-ink" : "text-lime")}>0{i + 1}</span>
                <span className="font-display text-xl font-medium tracking-[-0.02em] text-balance">{risk.title}</span>
              </h3>
              <div className="md:col-span-8">
                <p className={cn("text-pretty leading-relaxed", light ? "text-charcoal" : "text-paper/85")}>{risk.plain}</p>
                {!compact && (
                  <>
                    <p className={cn("mt-3 text-pretty text-[0.9375rem] leading-relaxed", light ? "text-mute-ink" : "text-paper/60")}>
                      <span className="font-medium">For engineers: </span>
                      {risk.technical}
                    </p>
                    <ul className={cn("mt-4 grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2", light ? "text-mute-ink" : "text-paper/65")}>
                      {risk.controls.map((control) => (
                        <li key={control} className="flex gap-3">
                          <span aria-hidden="true" className={cn("mt-2 size-1 shrink-0", light ? "bg-lime-deep" : "bg-lime")} />
                          {control}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <ButtonLink href="/contact?service=ai-security" variant={light ? "dark" : "primary"}>
            Request an AI security assessment
          </ButtonLink>
          <ArrowLink href="/insights/ai-security-risks-llm-rag-agents" className={light ? "text-charcoal" : "text-paper"}>
            Read the full guide
          </ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
