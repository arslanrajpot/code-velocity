import { ArrowRight, Check, FileText, Search, Sparkles } from "lucide-react";
import type { SolutionVisual as Kind } from "@/content/solutions";
import { cn } from "@/lib/cn";

/**
 * Small, clearly illustrative interface sketches, one per solution. They show
 * the kind of thing we build, not a client's product, and are labelled so.
 */
/** Box sizes. Set here rather than via className, because cn() doesn't resolve class conflicts. */
const SIZES = {
  card: "h-56 px-5 pb-5 pt-10",
  feature: "h-64 px-5 pb-5 pt-10 sm:h-72 sm:px-8 sm:pb-8 sm:pt-12 sm:text-sm",
  compact: "h-48 p-5",
  strip: "px-5 py-5",
} as const;

export function SolutionVisual({
  kind,
  className,
  size = "card",
  label = true,
}: {
  kind: Kind;
  className?: string;
  size?: keyof typeof SIZES;
  /** Set false when a parent already labels a group of visuals. */
  label?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex flex-col justify-center overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(160deg,#14203a,#0a1324)] text-[0.75rem] leading-snug text-paper/80",
        SIZES[size],
        className,
      )}
    >
      {label && (
        <span className="absolute right-3 top-3 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-paper/30">
          Illustration
        </span>
      )}
      {VISUALS[kind]}
    </div>
  );
}

const bubble = "w-fit max-w-[82%] rounded-2xl px-3.5 py-2";

const VISUALS: Record<Kind, React.ReactNode> = {
  chat: (
    <div className="space-y-2.5">
      <p className={cn(bubble, "ml-auto rounded-br-sm bg-white/10")}>Do you deliver on Sundays?</p>
      <p className={cn(bubble, "rounded-bl-sm bg-lime/90 text-ink")}>
        Yes, between 10am and 4pm. Orders placed by Saturday 8pm arrive the next day.
      </p>
      <p className="flex items-center gap-1.5 pl-1 text-[0.6875rem] text-paper/45">
        <Check className="size-3 text-lime" /> Answered from your delivery FAQ
      </p>
    </div>
  ),
  knowledge: (
    <div className="space-y-3">
      <p className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-paper/70">
        <Search className="size-3.5 shrink-0 text-paper/45" />
        What&apos;s our refund policy on annual plans?
      </p>
      <div className="rounded-lg bg-white/5 p-3">
        <p>Full refund within 30 days, then pro-rated for unused months.</p>
        <div className="mt-2.5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2 py-1 text-[0.6875rem] text-paper/60">
            <FileText className="size-3" /> Refund policy.pdf · p.3
          </span>
          <span className="flex items-center gap-1.5 text-[0.6875rem] text-paper/50">
            <span className="h-1 w-12 overflow-hidden rounded-full bg-white/10">
              <span className="block h-full w-[88%] bg-lime" />
            </span>
            High confidence
          </span>
        </div>
      </div>
    </div>
  ),
  workflow: (
    <ol className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5">
      {["New request", "Sorted", "Approved"].map((step, i) => (
        <li key={step} className="contents">
          <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-3 text-center">
            <Check className="mx-auto mb-1.5 size-3.5 text-lime" />
            {step}
          </span>
          {i < 2 && <ArrowRight className="size-3.5 text-paper/35" />}
        </li>
      ))}
      <li className="col-span-5 mt-2 flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-paper/60">
        <span>Weekly report sent to the team</span>
        <span className="font-mono text-[0.6875rem] text-lime">Automatic</span>
      </li>
    </ol>
  ),
  dashboard: (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        {[
          ["Open deals", "42"],
          ["Due today", "7"],
          ["Won this month", "18"],
        ].map(([label, value]) => (
          <span key={label} className="rounded-lg bg-white/5 px-2.5 py-2">
            <span className="block text-[0.625rem] text-paper/45">{label}</span>
            <span className="font-display text-base text-paper">{value}</span>
          </span>
        ))}
      </div>
      {[
        ["Website enquiry", "Proposal sent", "bg-lime/80"],
        ["Repeat customer", "Follow up", "bg-amber-300/80"],
        ["Referral", "New lead", "bg-sky-300/80"],
      ].map(([name, status, dot]) => (
        <p key={name} className="flex items-center justify-between rounded-md border border-white/5 px-2.5 py-1.5">
          <span>{name}</span>
          <span className="flex items-center gap-1.5 text-paper/55">
            <span className={cn("size-1.5 rounded-full", dot)} />
            {status}
          </span>
        </p>
      ))}
    </div>
  ),
  product: (
    <div className="grid grid-cols-2 gap-2.5">
      {[
        ["Starter", "$29", false],
        ["Pro", "$79", true],
      ].map(([plan, price, featured]) => (
        <div
          key={plan as string}
          className={cn(
            "rounded-xl border p-3",
            featured ? "border-lime/60 bg-lime/10" : "border-white/10 bg-white/5",
          )}
        >
          <p className="text-paper/60">{plan}</p>
          <p className="mt-1 font-display text-xl text-paper">
            {price}
            <span className="text-[0.6875rem] text-paper/45"> /month</span>
          </p>
          <span className="mt-2 block h-1 w-3/4 rounded-full bg-white/10" />
          <span className="mt-1.5 block h-1 w-1/2 rounded-full bg-white/10" />
          <span
            className={cn(
              "mt-3 block rounded-md py-1.5 text-center text-[0.6875rem]",
              featured ? "bg-lime text-ink" : "bg-white/10",
            )}
          >
            Start free trial
          </span>
        </div>
      ))}
    </div>
  ),
  document: (
    <div className="grid grid-cols-[1fr_1.15fr] gap-3">
      <div className="space-y-1.5 rounded-lg bg-white/5 p-3">
        <p className="flex items-center gap-1.5 text-paper">
          <FileText className="size-3 text-paper/60" /> Invoice.pdf
        </p>
        <span className="block h-1 w-full rounded-full bg-white/15" />
        <span className="block h-1 w-5/6 rounded-full bg-lime/50" />
        <span className="block h-1 w-4/6 rounded-full bg-white/10" />
        <span className="block h-1 w-3/4 rounded-full bg-lime/50" />
        <span className="block h-1 w-1/2 rounded-full bg-white/10" />
      </div>
      <dl className="space-y-1.5 rounded-lg border border-white/10 p-3">
        <p className="flex items-center gap-1.5 pb-0.5 text-paper">
          <Sparkles className="size-3 text-lime" /> Extracted
        </p>
        {[
          ["Category", "Office supplies"],
          ["Total", "$4,280.00"],
          ["Due", "14 Mar"],
        ].map(([term, value]) => (
          <div key={term} className="flex justify-between gap-2">
            <dt className="text-paper/50">{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  ),
  health: (
    <div className="space-y-2">
      <p className="flex items-center justify-between text-paper/60">
        <span>Today&apos;s appointments</span>
        <span className="font-mono text-[0.6875rem] text-lime">3 checked in</span>
      </p>
      {[
        ["09:00", "New patient · intake done", "bg-lime/80"],
        ["09:30", "Follow-up visit", "bg-lime/80"],
        ["10:15", "Intake form pending", "bg-amber-300/80"],
      ].map(([time, label, dot]) => (
        <p key={time} className="flex items-center gap-3 rounded-md border border-white/5 px-2.5 py-1.5">
          <span className="font-mono text-paper/50">{time}</span>
          <span className="flex-1">{label}</span>
          <span className={cn("size-1.5 rounded-full", dot)} />
        </p>
      ))}
    </div>
  ),
};
