import Link from "next/link";
import { FileText } from "lucide-react";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { SampleLabel } from "@/components/ui/SampleTable";
import { ragFindings, ragOutputs, ragReview } from "@/content/samples";
import { cn } from "@/lib/cn";

/** A worked example of one AI security service, in plain language. */
export function RagAssessment({ tone }: { tone: "light" | "dark" }) {
  const light = tone === "light";
  const muted = light ? "text-mute-ink" : "text-paper/70";
  const preview = ragFindings.rows.slice(0, 3);
  return (
    <section
      id="rag-assessment"
      aria-labelledby="rag-assessment-title"
      className={cn("scroll-mt-28 py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-charcoal")}
    >
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Example service</Eyebrow>
          <h2 id="rag-assessment-title" className="type-h2 text-balance">
            What a RAG application security assessment covers.
          </h2>
          <p className={cn("mt-6 text-pretty text-lg leading-relaxed", muted)}>
            A RAG (retrieval-augmented generation) assistant answers questions using your own documents.
            That is useful, and it raises a simple question: can it show someone something they should
            not see? This is how we check.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className={cn("eyebrow mb-5", light ? "text-mute-ink" : "text-mute")}>What we review</h3>
            <ol className={cn("border-t", light ? "border-charcoal/15" : "border-white/10")}>
              {ragReview.map((item, i) => (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={(i % 4) * 40}
                  className={cn("grid gap-1 border-b py-4 sm:grid-cols-[2.5rem_1fr]", light ? "border-charcoal/15" : "border-white/10")}
                >
                  <span className={cn("font-mono text-sm", light ? "text-mute-ink" : "text-lime")}>0{i + 1}</span>
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className={cn("mt-1 text-pretty text-[0.9375rem] leading-relaxed", muted)}>{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h3 className={cn("eyebrow mb-5", light ? "text-mute-ink" : "text-mute")}>What you receive</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {ragOutputs.map((output) => (
                <Reveal
                  as="li"
                  key={output}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border p-4 text-[0.9375rem]",
                    light ? "border-charcoal/10 bg-white/70" : "border-white/10 bg-ink/60",
                  )}
                >
                  <FileText aria-hidden="true" className={cn("size-4 shrink-0", light ? "text-lime-deep" : "text-lime")} />
                  {output}
                </Reveal>
              ))}
            </ul>
            <p className={cn("mt-6 text-pretty text-sm leading-relaxed", muted)}>
              This is a security review of how your system is designed and configured. It is not an
              independent penetration test or red-team exercise. If you need one, we will say so and help
              you find a specialist firm.
            </p>
          </div>
        </div>

        <Reveal className={cn("mt-16 rounded-2xl border p-6 sm:p-8", light ? "border-charcoal/15 bg-white/70" : "border-white/10 bg-ink/60")}>
          <SampleLabel tone={tone} text={ragFindings.label} />
          <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em]">Sample findings, abridged</h3>
          <ul className="mt-6 divide-y divide-current/10">
            {preview.map((row) => (
              <li key={row[0]} className={cn("grid gap-2 py-4 md:grid-cols-12 md:gap-6", light ? "divide-charcoal/10" : "")}>
                <p className="font-mono text-sm md:col-span-1">{row[0]}</p>
                <p className="font-medium md:col-span-5">{row[1]}</p>
                <p className="md:col-span-2">
                  <span className={cn("font-mono text-xs uppercase tracking-[0.1em]", muted)}>Severity </span>
                  {row[2]}
                </p>
                <p className={cn("text-[0.9375rem] md:col-span-4", muted)}>{row[4]}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <ArrowLink href="/demonstrations#rag-findings" className={light ? "text-charcoal" : "text-paper"}>
              See the full sample findings table
            </ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function SamplesTeaser({ tone, items }: { tone: "light" | "dark"; items: { id: string; title: string }[] }) {
  const light = tone === "light";
  return (
    <section
      id="samples"
      aria-labelledby="samples-title"
      className={cn("scroll-mt-28 py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-charcoal")}
    >
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Sample deliverables</Eyebrow>
          <h2 id="samples-title" className="type-h2 text-balance">
            See what a deliverable looks like.
          </h2>
          <p className={cn("mt-6 text-pretty text-lg leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
            These are illustrative formats using a fictional company. They are not client work, and no
            real engagement is shown.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal as="li" key={item.id} delay={(i % 3) * 50}>
              <Link
                href={`/demonstrations#${item.id}`}
                className={cn(
                  "group flex h-full items-start gap-4 rounded-2xl border p-6 transition-colors",
                  light
                    ? "border-charcoal/10 bg-white/70 hover:border-charcoal/40"
                    : "border-white/10 bg-ink/60 hover:border-lime/50",
                )}
              >
                <FileText aria-hidden="true" className={cn("mt-1 size-5 shrink-0", light ? "text-lime-deep" : "text-lime")} />
                <span className="font-display text-lg leading-snug tracking-[-0.02em] text-balance">{item.title}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
