import Image from "next/image";
import type { ProjectCardData } from "@/content/project-types";
import { cn } from "@/lib/cn";

const ASPECT = {
  default: "aspect-[4/3]",
  large: "aspect-[4/3] md:aspect-[16/11]",
  wide: "aspect-[4/3] md:aspect-[21/9]",
} as const;

/**
 * Project artwork. Projects with real screenshots show the first one in a
 * browser window; the rest get artwork generated from their verified
 * architecture (headline figure + real pipeline steps) — never mock-ups.
 * Hover (via a parent `group`) animates either version. The screenshot is
 * decorative here (alt=""); the case study gallery describes each one.
 */
export function ProjectPreview({
  project,
  className,
  size = "default",
  showSignal = true,
}: {
  project: ProjectCardData;
  className?: string;
  size?: keyof typeof ASPECT;
  /** Off where the headline figure is already shown, e.g. a case study header. */
  showSignal?: boolean;
}) {
  const shot = project.gallery[0];
  const steps = project.systems[0]?.steps ?? [];

  return (
    <div
      className={cn(
        "@container relative isolate overflow-hidden rounded-2xl border border-white/10 bg-charcoal",
        ASPECT[size],
        className,
      )}
    >
      {/* Shared atmosphere: soft lime and teal light over a faint grid. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgb(56_214_196/0.18),transparent_55%),radial-gradient(ellipse_at_10%_100%,rgb(197_242_119/0.14),transparent_55%)] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
      />
      <div aria-hidden="true" className="bg-blueprint absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {shot ? (
        <>
          <div className="absolute inset-x-[7%] top-[12%] overflow-hidden rounded-t-lg border border-b-0 border-white/15 bg-graphite shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] transition-transform duration-[1s] ease-[var(--ease-out-expo)] group-hover:-translate-y-2">
            <div aria-hidden="true" className="flex gap-1.5 border-b border-white/10 bg-charcoal px-3 py-2">
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/15" />
            </div>
            <Image
              src={shot.src}
              alt=""
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 768px) 60vw, 100vw"
              className="h-auto w-full"
            />
          </div>
          {showSignal && (
          <div className="absolute bottom-[5cqi] left-[5cqi] rounded-xl border border-white/10 bg-ink/90 px-[3.5cqi] py-[2.5cqi] shadow-[0_20px_40px_-15px_rgb(0_0_0/0.7)] backdrop-blur-md">
            <p className="font-display text-[clamp(1.5rem,7cqi,3.5rem)] font-medium leading-none tracking-[-0.04em] text-paper">
              {project.signal.value}
            </p>
            <p className="mt-[1.2cqi] max-w-[38cqi] text-[max(0.6875rem,1.9cqi)] leading-snug text-lime">
              {project.signal.label}
            </p>
          </div>
          )}
        </>
      ) : (
        <div className="relative flex h-full flex-col justify-between p-[5cqi]">
          <div className="flex items-start justify-between gap-4 font-mono text-[max(0.625rem,1.9cqi)] uppercase tracking-[0.12em] text-mute">
            <span className="truncate">{project.category}</span>
            <span className="shrink-0">{project.period}</span>
          </div>

          <div>
            <p className="font-display text-[clamp(1.75rem,11cqi,6rem)] font-medium leading-[0.9] tracking-[-0.04em] text-paper">
              {project.signal.value}
            </p>
            <p className="mt-[2cqi] font-mono text-[max(0.6875rem,2.1cqi)] uppercase tracking-[0.1em] text-lime">
              {project.signal.label}
            </p>
          </div>

          {/* Pipeline: the project's real system steps */}
          <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
            <span aria-hidden="true" className="absolute left-0 right-0 top-[5px] h-px bg-white/15" />
            {steps.map((step, i) => (
              <li key={step.title} className="relative pr-2">
                <span
                  aria-hidden="true"
                  className="relative block size-[11px] rounded-full border border-white/40 bg-charcoal transition-colors duration-300 group-hover:border-lime group-hover:bg-lime"
                  style={{ transitionDelay: `${i * 90}ms` }}
                />
                <span className="mt-3 hidden text-[max(0.625rem,1.75cqi)] leading-tight text-paper/60 @md:line-clamp-2">
                  {step.title}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
