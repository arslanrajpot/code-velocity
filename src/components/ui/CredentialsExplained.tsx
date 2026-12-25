import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { cn } from "@/lib/cn";

const ITEMS = [
  {
    title: "Individual certifications",
    body: "Held by people. Our cybersecurity and compliance specialist holds relevant individual professional certifications, which show that person's knowledge. They are not certifications of Code Velocity.",
  },
  {
    title: "Company capabilities",
    body: "What Code Velocity does: gap and risk assessments, control mapping, policies and documentation, implementation support, secure engineering and audit preparation.",
  },
  {
    title: "Organizational certification",
    body: "Awarded to your organization by an independent body after an audit, such as an ISO certificate from an accredited certification body or a SOC 2 report from a CPA firm. We prepare you for it. We never issue it.",
  },
] as const;

/** Keeps three different things apart so none can be mistaken for another. */
export function CredentialsExplained({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const light = tone === "light";
  return (
    <section
      aria-labelledby="credentials-explained"
      className={cn("py-24 sm:py-28", light ? "surface-light" : "surface-dark bg-charcoal")}
    >
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Credentials, explained</Eyebrow>
          <h2 id="credentials-explained" className="type-h2 text-balance">
            Three different things, kept apart.
          </h2>
        </Reveal>
        <ul
          className={cn(
            "mt-12 grid gap-px overflow-hidden rounded-2xl border md:grid-cols-3",
            light ? "border-charcoal/10 bg-charcoal/10" : "border-white/10 bg-white/10",
          )}
        >
          {ITEMS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 60} className={cn("p-7", light ? "bg-paper" : "bg-charcoal")}>
              <span className={cn("font-mono text-sm", light ? "text-mute-ink" : "text-lime")}>0{i + 1}</span>
              <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.02em]">{item.title}</h3>
              <p className={cn("mt-3 text-pretty leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
                {item.body}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
