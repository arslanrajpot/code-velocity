import { teamExpertise } from "@/content/company";
import { divisions } from "@/content/divisions";
import { frameworks } from "@/content/frameworks";
import { projects } from "@/content/projects";

/**
 * Proof at a glance, straight after the hero. Every figure is computed from or
 * stated in verified site content. Nothing here is an estimate.
 */
export function TrustBar() {
  const liveCount = projects.filter((project) => project.live).length;
  const stats = [
    { value: String(divisions.length), label: "Service divisions under one team" },
    { value: String(frameworks.length), label: "Frameworks and regulations we support" },
    { value: teamExpertise.specialist.yearsExperience, label: "Years of cybersecurity and compliance experience (our security team lead)" },
    { value: String(liveCount), label: "Live engineering demos you can open today" },
  ];

  return (
    <section aria-label="Track record" className="surface-dark relative border-b border-white/10 bg-ink">
      <div className="container-site py-12 sm:py-14">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse border-l border-white/10 pl-5">
              <dt className="mt-2 max-w-[24ch] text-pretty text-sm leading-snug text-paper/60">{stat.label}</dt>
              <dd className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.04em] text-paper">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
