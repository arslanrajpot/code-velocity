import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/project-types";
import { cn } from "@/lib/cn";
import { AttributionBadge } from "./AttributionBadge";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectCard({
  project,
  variant = "default",
  headingLevel: Heading = "h3",
  className,
}: {
  project: Project;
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
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-paper/70">{project.plain.built}</p>

          <dl className="mt-6 grid max-w-xl gap-3 border-l-2 border-lime/60 pl-4 text-sm leading-relaxed">
            <div>
              <dt className="inline font-medium text-paper">Who it&apos;s for: </dt>
              <dd className="inline text-paper/65">{project.plain.audience}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-paper">Result: </dt>
              <dd className="inline text-paper/65">{project.plain.result}</dd>
            </div>
          </dl>


          <ul aria-label="Built with" className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-paper/40">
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
