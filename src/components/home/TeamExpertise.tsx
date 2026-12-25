import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { founderBackground, teamExpertise } from "@/content/company";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * The two areas of expertise behind Code Velocity. The specialist is
 * presented by role until they approve a name, photo and certificate list.
 */
export function TeamExpertise({ tone = "light" }: { tone?: "light" | "dark" }) {
  const light = tone === "light";
  const { founder, specialist, credentialsNote } = teamExpertise;
  const card = cn(
    "flex flex-col rounded-2xl border p-7 sm:p-9",
    light ? "border-charcoal/10 bg-white/80" : "border-white/10 bg-charcoal",
  );
  const muted = light ? "text-mute-ink" : "text-paper/65";
  const chip = cn(
    "rounded-full border px-3 py-1 text-sm",
    light ? "border-charcoal/15 text-charcoal" : "border-white/15 text-paper/80",
  );

  return (
    <section
      aria-labelledby="team-expertise"
      className={cn("py-24 sm:py-32", light ? "surface-light bg-paper-art" : "surface-dark bg-ink")}
    >
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Team &amp; expertise</Eyebrow>
          <h2 id="team-expertise" className="type-h2 text-balance">
            Two complementary areas of expertise, one team.
          </h2>
          <p className={cn("mt-6 text-pretty text-lg leading-relaxed", muted)}>
            Software engineering and AI on one side, cybersecurity and compliance on the other. Projects
            that need both don&apos;t get handed between firms.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal className={card}>
            <div className="flex items-center gap-5">
              <Image
                src="/team/arslan-arshad-square.webp"
                alt={`${site.founder.name}, founder of Code Velocity`}
                width={160}
                height={160}
                className="size-20 shrink-0 rounded-full border border-white/10 object-cover object-top"
              />
              <div>
                <p className="eyebrow text-lime-deep">{founder.role}</p>
                <p className="mt-1 font-display text-2xl tracking-[-0.02em]">{site.founder.name}</p>
              </div>
            </div>
            <p className={cn("mt-6 text-pretty leading-relaxed", muted)}>
              {founder.experience}. {founderBackground.summary}
            </p>
            <h3 className={cn("eyebrow mb-3 mt-7", light ? "text-mute-ink" : "text-mute")}>Core expertise</h3>
            <ul className="flex flex-wrap gap-2">
              {founder.areas.map((area) => (
                <li key={area} className={chip}>
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className={card}>
            <div className="flex items-center gap-5">
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-20 shrink-0 place-items-center rounded-full border",
                  light ? "border-charcoal/10 bg-charcoal text-lime" : "border-white/10 bg-ink text-lime",
                )}
              >
                <ShieldCheck className="size-9" strokeWidth={1.5} />
              </span>
              <div>
                <p className="eyebrow text-lime-deep">{specialist.role}</p>
                <p className="mt-1 font-display text-2xl tracking-[-0.02em]">Security &amp; compliance team lead</p>
              </div>
            </div>
            <p className={cn("mt-6 text-pretty leading-relaxed", muted)}>
              {specialist.experience}. {specialist.summary}
            </p>
            <h3 className={cn("eyebrow mb-3 mt-7", light ? "text-mute-ink" : "text-mute")}>
              Team knowledge and experience across
            </h3>
            <ul className="flex flex-wrap gap-2">
              {specialist.areas.map((area) => (
                <li key={area} className={chip}>
                  {area}
                </li>
              ))}
            </ul>
            <p className={cn("mt-auto border-t pt-5 text-sm leading-relaxed", light ? "border-charcoal/10 text-mute-ink" : "border-white/10 text-paper/55", "mt-7")}>
              {credentialsNote}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
