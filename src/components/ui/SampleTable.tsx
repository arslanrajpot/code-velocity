import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import type { SampleTableData } from "@/content/samples";
import { cn } from "@/lib/cn";

export function SampleLabel({ tone, text }: { tone: "light" | "dark"; text: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.1em]",
        tone === "light" ? "border-charcoal/25 text-mute-ink" : "border-white/20 text-paper/70",
      )}
    >
      <span aria-hidden="true" className="size-1.5 bg-lime" />
      {text}
    </p>
  );
}

/** One labelled, fictional sample deliverable as a table. */
export function SampleTable({
  sample,
  tone,
  eyebrow,
}: {
  sample: SampleTableData;
  tone: "light" | "dark";
  eyebrow: string;
}) {
  const light = tone === "light";
  return (
    <section
      id={sample.id}
      aria-labelledby={`${sample.id}-title`}
      className={cn("scroll-mt-28 py-20 sm:py-24", light ? "surface-light" : "surface-dark bg-charcoal")}
    >
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <SampleLabel tone={tone} text={sample.label} />
          <Eyebrow className={cn("mb-6 mt-6", light ? "text-mute-ink" : "text-mute")}>{eyebrow}</Eyebrow>
          <h2 id={`${sample.id}-title`} className="type-h2 text-balance">
            {sample.title}
          </h2>
          <p className={cn("mt-6 text-pretty text-lg leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
            {sample.intro}
          </p>
        </Reveal>
        <Reveal className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-left text-[0.9375rem]">
            <caption className="sr-only">{sample.title}. Fictional example.</caption>
            <thead>
              <tr className={cn("border-b", light ? "border-charcoal/25 text-mute-ink" : "border-white/20 text-paper/60")}>
                {sample.columns.map((column) => (
                  <th key={column} scope="col" className="px-3 py-3 font-mono text-xs font-normal uppercase tracking-[0.1em]">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sample.rows.map((row) => (
                <tr key={row[0]} className={cn("border-b align-top", light ? "border-charcoal/10" : "border-white/10")}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="px-3 py-4 font-medium">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className={cn("px-3 py-4", i === 1 || i === row.length - 1 ? (light ? "text-mute-ink" : "text-paper/70") : "")}>
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        {sample.note && (
          <p className={cn("mt-6 max-w-3xl text-sm leading-relaxed", light ? "text-mute-ink" : "text-paper/60")}>
            {sample.note}
          </p>
        )}
      </div>
    </section>
  );
}
