import Link from "next/link";
import { founderBackground } from "@/content/company";
import { projects } from "@/content/projects";

/**
 * Proof at a glance, straight after the hero. Every figure is computed from or
 * stated in verified site content — nothing here is an estimate.
 */
export function TrustBar() {
  const liveCount = projects.filter((project) => project.live).length;
  const stats = [
    { value: founderBackground.facts[0].value, label: "Years shipping production software" },
    { value: String(projects.length), label: "Documented case studies, sources linked" },
    { value: String(liveCount), label: "Live products you can open today" },
    { value: "8+", label: "Enterprise clients reached by a platform our founder built" },
  ];
  const employers = founderBackground.roles.map((role) => role.org);
  // Sectors the case studies on this site were built for or with.
  const industries = [
    { label: "Restaurants & hospitality", href: "/work/reviewpulse" },
    { label: "Sports & fitness", href: "/work/ballogy-platform" },
    { label: "Market research & consulting", href: "/work/ai-market-research-platform" },
    { label: "Recruitment & hiring", href: "/work/candor" },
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
          <p className="eyebrow shrink-0 pt-2 text-paper/45 sm:w-56">Industries our work covers</p>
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

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
          <p className="eyebrow shrink-0 text-paper/45 sm:w-56">Engineering experience at</p>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-3">
            {employers.map((org) => (
              <li key={org} className="font-display text-xl font-medium tracking-[-0.02em] text-paper/70">
                {org}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
