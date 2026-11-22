import Link from "next/link";
import { founderBackground } from "@/content/company";
import { projects } from "@/content/projects";

/**
 * Proof at a glance, straight after the hero. Every figure is computed from or
 * stated in verified site content — nothing here is an estimate.
 */
export function TrustBar() {
  const liveCount = projects.filter((project) => project.live).length;
  const openSource = projects.filter((project) => project.repo).length;
  const stats = [
    { value: founderBackground.yearsExperience, label: "Years building production software" },
    { value: String(projects.length), label: "Published case studies, sources linked" },
    { value: String(liveCount), label: "Live demos you can open today" },
    { value: String(openSource), label: "Projects with source code you can inspect" },
  ];
  // Sectors the projects on this site were built for. Not a client list.
  const industries = [
    { label: "Restaurants & hospitality", href: "/work/reviewpulse" },
    { label: "Market research & consulting", href: "/work/ai-market-research-platform" },
    { label: "Job seekers & hiring teams", href: "/work/interview-question-predictor" },
    { label: "Compliance & legal documents", href: "/work/insightrag" },
    { label: "Training & education", href: "/work/youtube-talker" },
  ];

  return (
    <section aria-label="Track record" className="surface-dark relative border-b border-white/10 bg-ink">
      <div className="container-site py-12 sm:py-14">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse border-l border-white/10 pl-5">
              <dt className="mt-2 max-w-[22ch] text-pretty text-sm leading-snug text-paper/60">{stat.label}</dt>
              <dd className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.04em] text-paper">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-start sm:gap-10">
          <p className="eyebrow shrink-0 pt-2 text-paper/55 sm:w-56">Sectors our projects serve</p>
          <ul className="flex flex-wrap gap-2">
            {industries.map((industry) => (
              <li key={industry.label}>
                <Link
                  href={industry.href}
                  className="inline-flex rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-paper/75 transition-colors hover:border-lime/60 hover:text-paper"
                >
                  {industry.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
