import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { AttributionBadge } from "@/components/work/AttributionBadge";
import { getProject } from "@/content/projects";
import type { Service } from "@/content/services";
import { cn } from "@/lib/cn";

/** The detailed service entries: problems, typical uses, what to expect and related work. */
export function ServiceDetails({
  services,
  tone,
  title = "In more detail.",
}: {
  services: Service[];
  tone: "light" | "dark";
  title?: string;
}) {
  const light = tone === "light";
  const muted = light ? "text-mute-ink" : "text-paper/65";
  const rule = light ? "border-charcoal/15" : "border-white/10";

  return (
    <section
      aria-labelledby="service-details"
      className={cn("py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-charcoal")}
    >
      <div className="container-site">
        <Reveal>
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Service detail</Eyebrow>
          <h2 id="service-details" className="type-h2 max-w-3xl text-balance">
            {title}
          </h2>
        </Reveal>

        <div className={cn("mt-14 border-t", rule)}>
          {services.map((service) => {
            const related = service.relatedProjects
              .map((slug) => getProject(slug))
              .filter((project) => project !== undefined);
            return (
              <article
                key={service.id}
                id={service.id}
                aria-labelledby={`${service.id}-title`}
                className={cn("grid scroll-mt-24 gap-10 border-b py-12 lg:grid-cols-12 lg:gap-10", rule)}
              >
                <Reveal className="lg:col-span-4">
                  <h3 id={`${service.id}-title`} className="type-h3 text-balance">
                    {service.title}
                  </h3>
                  <p className={cn("mt-4 text-pretty leading-relaxed", muted)}>{service.summary}</p>
                  <ArrowLink
                    href={`/contact?service=${service.id}`}
                    className={cn("mt-6", light ? "text-charcoal" : "text-paper")}
                  >
                    Ask about this
                  </ArrowLink>
                </Reveal>

                <Reveal delay={60} className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
                  {(
                    [
                      ["Problems it solves", service.problems],
                      ["Typical uses", service.useCases],
                      ["What you can expect", service.expect],
                    ] as const
                  ).map(([heading, items]) => (
                    <div key={heading}>
                      <h4 className={cn("eyebrow mb-4", light ? "text-mute-ink" : "text-mute")}>{heading}</h4>
                      <ul className="space-y-2.5 text-[0.9375rem] leading-relaxed">
                        {items.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className={cn("mt-2.5 size-1 shrink-0", light ? "bg-lime-deep" : "bg-lime")}
                            />
                            <span className={cn("text-pretty", muted)}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <div className={cn("border-t pt-6 sm:col-span-3", rule)}>
                    {related.length > 0 ? (
                      <p className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                        <span className={light ? "text-mute-ink" : "text-mute"}>Related work:</span>
                        {related.map((project) => (
                          <Link
                            key={project.slug}
                            href={`/work/${project.slug}`}
                            className="group inline-flex items-center gap-2.5"
                          >
                            <span className="link-underline pb-0.5 font-medium">{project.name}</span>
                            <AttributionBadge type={project.attribution.type} tone={light ? "light" : "dark"} />
                            <ArrowRight
                              aria-hidden="true"
                              className="size-3.5 transition-transform duration-500 group-hover:translate-x-1"
                            />
                          </Link>
                        ))}
                      </p>
                    ) : (
                      service.note && <p className={cn("text-sm", muted)}>{service.note}</p>
                    )}
                    <p className={cn("mt-3 font-mono text-xs", light ? "text-mute-ink" : "text-paper/55")}>
                      Typical tools: {service.stack.join(" · ")}
                    </p>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
