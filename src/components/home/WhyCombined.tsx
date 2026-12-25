import { Code2, FileCheck2, Handshake, LockKeyhole, ScrollText, ShieldCheck, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";

const REASONS: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Cybersecurity and software engineering under one team",
    body: "The people who assess your risks work with the engineers who fix them, so recommendations arrive as working changes, not just a report.",
    icon: ShieldCheck,
  },
  {
    title: "Practical compliance and governance knowledge",
    body: "Our specialist knows ISO, SOC, privacy law and Saudi regulatory frameworks and turns them into steps your team can follow.",
    icon: ScrollText,
  },
  {
    title: "Secure AI application development",
    body: "We build AI systems and review them for the risks that are specific to language models, retrieval and agents.",
    icon: LockKeyhole,
  },
  {
    title: "Business-focused technology solutions",
    body: "We start from the problem you are trying to solve and the rule you have to meet, not from a tool we want to sell.",
    icon: Handshake,
  },
  {
    title: "Engineering-led implementation",
    body: "Controls are put into systems, access models and pipelines, so they work in practice and not only on paper.",
    icon: Code2,
  },
  {
    title: "Clear documentation and actionable recommendations",
    body: "Plain-language reports, ranked fixes and documents you can hand to an auditor or a regulator.",
    icon: FileCheck2,
  },
];

/** Why one team that does both: a short list, with no statistics we can't back up. */
export function WhyCombined() {
  return (
    <section aria-labelledby="why-combined" className="surface-dark bg-charcoal py-24 sm:py-32">
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <Eyebrow className="mb-6 text-mute">Why Code Velocity</Eyebrow>
          <h2 id="why-combined" className="type-h2 text-balance">
            Security expertise and engineering skill in the same room.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, i) => (
            <Reveal as="li" key={reason.title} delay={(i % 3) * 70} className="flex flex-col bg-charcoal p-7 sm:p-8">
              <reason.icon aria-hidden="true" className="size-6 text-lime" strokeWidth={1.5} />
              <h3 className="mt-6 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-balance">
                {reason.title}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-paper/65">{reason.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
