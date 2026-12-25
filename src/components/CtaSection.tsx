import { ArtBackground } from "@/components/ui/ArtBackground";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

/** The closing call to action, shared by every page. */
export function CtaSection({
  title = (
    <>
      Let&apos;s build <span className="text-gradient-lime">technology you can trust.</span>
    </>
  ),
  ctaLabel = "Talk to Our Team",
  ctaHref = site.cta.href,
  description = "Whether you need to strengthen your security posture, prepare for compliance, secure an AI application, or build a new software solution, let's discuss how we can help.",
}: {
  title?: React.ReactNode;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section
      aria-labelledby="cta-title"
      className="surface-dark grain relative isolate overflow-hidden border-t border-white/10 bg-ink py-24 sm:py-36"
    >
      <ArtBackground art="cta" position="50% 100%" />

      <div className="container-site relative">
        <Reveal>
          <h2 id="cta-title" className="type-hero max-w-[16ch] text-balance">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={100} className="mt-12 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-12">
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-paper/70 lg:col-span-6">
            {description}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <ButtonLink href={ctaHref} size="lg">
              {ctaLabel}
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="secondary">
              Explore Our Services
            </ButtonLink>
          </div>
          <p className="text-sm leading-relaxed text-paper/55 lg:col-span-12 lg:text-right">
            Start with a conversation. No technical knowledge required, and no obligation.{" "}
            <span className="whitespace-nowrap">
              <a
                href={site.booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-paper/80"
              >
                {site.booking.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              or email{" "}
              <a href={`mailto:${site.contact.email}`} className="link-underline text-paper/80">
                {site.contact.email}
              </a>
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
