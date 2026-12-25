import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { teamExpertise } from "@/content/company";
import { cn } from "@/lib/cn";

/** Who delivers cybersecurity and compliance work. Individual credentials, never company ones. */
export function WhoDelivers({ tone }: { tone: "light" | "dark" }) {
  const light = tone === "light";
  const { specialist, credentialsNote } = teamExpertise;
  const muted = light ? "text-mute-ink" : "text-paper/70";
  return (
    <section
      id="team"
      aria-labelledby="who-delivers"
      className={cn("scroll-mt-28 py-24 sm:py-32", light ? "surface-light bg-paper-art" : "surface-dark bg-charcoal")}
    >
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Who delivers the work</Eyebrow>
          <h2 id="who-delivers" className="type-h2 text-balance">
            A dedicated security and compliance team.
          </h2>
          <p className={cn("mt-6 text-pretty text-lg leading-relaxed", muted)}>
            Code Velocity has its own cybersecurity and compliance team. It is led by an Information
            Security Consultant and GRC Specialist, {specialist.profile.name}, who leads the assessments and readiness work on this
            page and works alongside the engineers who build your systems.
          </p>
          <p className={cn("mt-4 text-pretty leading-relaxed", muted)}>
            {specialist.summary}
          </p>
        </Reveal>

        <Reveal
          delay={80}
          className={cn(
            "rounded-2xl border p-7 sm:p-9 lg:col-span-7",
            light ? "border-charcoal/10 bg-white/80" : "border-white/10 bg-ink",
          )}
        >
          <div className="flex items-center gap-5">
            <Image
              src={specialist.profile.photo}
              alt={`${specialist.profile.name}, ${specialist.role} at Code Velocity`}
              width={160}
              height={160}
              className="size-20 shrink-0 rounded-full border border-white/10 object-cover object-top"
            />
            <div>
              <p className="eyebrow text-lime-deep">{specialist.role}</p>
              <p className="mt-1 font-display text-2xl tracking-[-0.02em]">{specialist.profile.name}</p>
              <p className="mt-1 text-sm text-mute-ink">
                <span className={light ? "text-mute-ink" : "text-paper/60"}>{specialist.experience}</span>
              </p>
            </div>
          </div>

          <h3 className={cn("eyebrow mb-3 mt-8", light ? "text-mute-ink" : "text-mute")}>
            Audit cycles and programs supported
          </h3>
          <ul className="flex flex-wrap gap-2">
            {specialist.leadExperience.map((area) => (
              <li
                key={area}
                className={cn(
                  "rounded-full border px-3 py-1 text-sm",
                  light ? "border-charcoal/15 text-charcoal" : "border-white/15 text-paper/80",
                )}
              >
                {area}
              </li>
            ))}
          </ul>

          <h3 className={cn("eyebrow mb-3 mt-8", light ? "text-mute-ink" : "text-mute")}>
            Team knowledge and experience across
          </h3>
          <ul className="flex flex-wrap gap-2">
            {specialist.areas.map((area) => (
              <li
                key={area}
                className={cn(
                  "rounded-full border px-3 py-1 text-sm",
                  light ? "border-charcoal/15 text-charcoal" : "border-white/15 text-paper/80",
                )}
              >
                {area}
              </li>
            ))}
          </ul>

          {specialist.credentials.length > 0 && (
            <>
              <h3 className={cn("eyebrow mb-3 mt-8", light ? "text-mute-ink" : "text-mute")}>
                Individual qualifications
              </h3>
              <ul className="space-y-2">
                {specialist.credentials.map((credential) => (
                  <li key={`${credential.title}-${credential.issuer}`} className="text-[0.9375rem]">
                    <span className="font-medium">{credential.title}</span>
                    <span className={muted}>, {credential.issuer}{credential.issued ? `, issued ${credential.issued}` : ""}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <p
            className={cn(
              "mt-8 border-t pt-5 text-sm leading-relaxed",
              light ? "border-charcoal/10 text-mute-ink" : "border-white/10 text-paper/55",
            )}
          >
            {credentialsNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
