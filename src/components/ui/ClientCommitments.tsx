import { Cloud, KeyRound, Lock, ShieldCheck, type LucideIcon } from "lucide-react";
import { commitments } from "@/content/company";
import { cn } from "@/lib/cn";

const ICONS: Record<(typeof commitments)[number]["id"], LucideIcon> = {
  confidentiality: Lock,
  ownership: KeyRound,
  "lock-in": Cloud,
  privacy: ShieldCheck,
};

/**
 * How we handle confidentiality, ownership, lock-in and data. `compact` shows
 * only the one-line summaries, for narrow spaces such as beside the form.
 */
export function ClientCommitments({
  tone = "light",
  compact = false,
  className,
}: {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}) {
  const light = tone === "light";
  return (
    <div className={className}>
      <ul
        className={cn(
          "grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2",
          !compact && "lg:grid-cols-4",
          light ? "border-charcoal/10 bg-charcoal/10" : "border-white/10 bg-white/10",
        )}
      >
        {commitments.map((item) => {
          const Icon = ICONS[item.id];
          return (
            <li key={item.id} className={cn("flex flex-col p-5 sm:p-6", light ? "bg-paper" : "bg-charcoal")}>
              <Icon
                aria-hidden="true"
                className={cn("size-5", light ? "text-charcoal" : "text-lime")}
                strokeWidth={1.75}
              />
              <h3 className="mt-4 font-medium">{item.title}</h3>
              <p className={cn("mt-1 text-sm leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
                {item.summary}
              </p>
              {!compact && (
                <ul
                  className={cn(
                    "mt-4 space-y-2 border-t pt-4 text-sm leading-relaxed",
                    light ? "border-charcoal/10 text-mute-ink" : "border-white/10 text-paper/60",
                  )}
                >
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className={cn("mt-2 size-1 shrink-0", light ? "bg-lime-deep" : "bg-lime")}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <p className={cn("mt-4 text-sm", light ? "text-mute-ink" : "text-paper/55")}>
        The exact terms for your project are set out in our agreement with you. Code Velocity is a
        consultancy, not a certification or audit body.
      </p>
    </div>
  );
}
