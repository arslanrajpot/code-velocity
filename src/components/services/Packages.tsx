import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { packagesNote, type ServicePackage } from "@/content/packages";
import { cn } from "@/lib/cn";

/** Suggested engagement packages. No prices or timelines by design. */
export function Packages({
  items,
  tone,
  contactService,
  title = "Ways to work with us.",
}: {
  items: ServicePackage[];
  tone: "light" | "dark";
  contactService: string;
  title?: string;
}) {
  const light = tone === "light";
  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className={cn("scroll-mt-28 py-24 sm:py-32", light ? "surface-light" : "surface-dark bg-ink grain")}
    >
      <div className="container-site relative">
        <Reveal className="max-w-3xl">
          <Eyebrow className={cn("mb-6", light ? "text-mute-ink" : "text-mute")}>Suggested packages</Eyebrow>
          <h2 id="packages-title" className="type-h2 text-balance">
            {title}
          </h2>
          <p className={cn("mt-6 text-pretty text-lg leading-relaxed", light ? "text-mute-ink" : "text-paper/70")}>
            {packagesNote}
          </p>
        </Reveal>
        <ul className={cn("mt-14 grid gap-5", items.length >= 3 ? "lg:grid-cols-3" : "md:grid-cols-2")}>
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.name}
              delay={i * 60}
              className={cn(
                "flex flex-col rounded-2xl border p-7 sm:p-8",
                light ? "border-charcoal/10 bg-white/70" : "border-white/10 bg-charcoal",
              )}
            >
              <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-balance">{item.name}</h3>
              <p className={cn("mt-3 text-pretty text-[0.9375rem] leading-relaxed", light ? "text-mute-ink" : "text-paper/65")}>
                {item.suits}
              </p>
              <ul className="mt-6 space-y-3">
                {item.includes.map((line) => (
                  <li key={line} className="flex gap-3 text-[0.9375rem] leading-snug">
                    <Check aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", light ? "text-lime-deep" : "text-lime")} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <ButtonLink href={`/contact?service=${contactService}`} variant="secondary">
                  Discuss this package
                </ButtonLink>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
