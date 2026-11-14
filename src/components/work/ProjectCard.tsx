import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectCardData } from "@/content/project-types";
import { cn } from "@/lib/cn";
import { AttributionBadge } from "./AttributionBadge";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectCard({
  project,
  variant = "default",
  headingLevel: Heading = "h3",
  className,
}: {
  project: ProjectCardData;
  variant?: "default" | "feature";
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const feature = variant === "feature";

  return (
    <article className={cn("group relative", className)}>
      <Link
        href={`/work/${project.slug}`}
        className={cn("block", feature && "grid gap-8 md:grid-cols-12 md:gap-10")}
      >
        <ProjectPreview
          project={project}
          size={feature ? "large" : "default"}
          className={feature ? "md:col-span-7" : undefined}
        />

        <div className={cn(feature ? "flex flex-col md:col-span-5 md:py-2" : "mt-7")}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-mute">
              {project.category}
            </span>
            <AttributionBadge type={project.attribution.type} />
            {project.live && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/10 px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-lime">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
                Live
              </span>
            )}
          </div>

          <Heading
            className={cn(
              "mt-5 font-display font-medium tracking-[-0.03em] text-paper text-balance",
              feature ? "text-[clamp(2rem,3.6vw,3.25rem)] leading-[1]" : "text-[1.75rem] leading-[1.1]",
            )}
          >
            {project.name}
          </Heading>
          <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-paper/55">
            For {project.plain.audience.charAt(0).toLowerCase() + project.plain.audience.slice(1)}
          </p>

          <dl className="mt-6 max-w-xl space-y-4 text-[0.9375rem] leading-relaxed">
            {(
              [
                ["Challenge", project.plain.problem],
                ["Solution", project.plain.built],
                ["Result", project.plain.result],
              ] as const
            ).map(([term, detail]) => (
              <div key={term} className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                <dt className={cn("font-mono text-xs uppercase tracking-[0.1em] sm:pt-1", term === "Result" ? "text-lime" : "text-mute")}>
                  {term}
                </dt>
                <dd className={cn("text-pretty", term === "Result" ? "text-paper" : "text-paper/70")}>{detail}</dd>
              </div>
            ))}
          </dl>

          <ul aria-label="Built with" className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-paper/55">
            {project.stack.slice(0, feature ? 7 : 4).map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <span
            className={cn(
              "inline-flex items-center gap-2 font-medium text-paper",
              feature ? "mt-auto pt-10" : "mt-7",
            )}
          >
            <span className="link-underline pb-0.5 [.group:hover_&]:bg-[length:100%_1px]">
              View case study
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 text-lime transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
