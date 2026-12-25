import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/contact/ContactForm";
import { ClientCommitments } from "@/components/ui/ClientCommitments";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Book a Consultation",
  description:
    "Book a consultation on cybersecurity, compliance readiness, AI security, AI solutions or custom software. No technical knowledge needed. We reply within one working day.",
  path: "/contact",
});

const NEXT_STEPS = [
  { title: "A person reads it", body: "Every message goes to the founder, who brings in our cybersecurity and compliance specialist where needed. You are not passed to a sales team." },
  { title: `A reply ${site.contact.replyTime}`, body: "By email, with a few questions and a suggested time to talk it through." },
  { title: "You get a suggested next step", body: "A proposed scope, and an estimate of effort and cost once we understand what you need. Nothing is committed until you agree. If we're not the right fit, we'll say so." },
];

export default function ContactPage() {
  return (
    <>
    <section aria-labelledby="contact-title" className="surface-light">
      <div className="container-site grid gap-14 pb-24 pt-16 sm:pt-24 lg:grid-cols-12 lg:gap-10 lg:pb-32">
        <div className="lg:col-span-5">
          <p className="eyebrow fade-up mb-8 flex items-center gap-3 text-mute-ink">
            <span aria-hidden="true" className="size-1.5 bg-lime" />
            Book a consultation
          </p>
          <h1 id="contact-title" className="type-h1 line-mask text-balance">
            <span>Tell us what you need to secure, prepare or build.</span>
          </h1>
          <p
            className="fade-up mt-8 max-w-md text-pretty text-lg leading-relaxed text-mute-ink"
            style={{ "--delay": "150ms" } as React.CSSProperties}
          >
            A cybersecurity or compliance requirement, an AI system you want reviewed or built, or a
            software project. A few details are enough to get started.
          </p>

          <div
            className="fade-up mt-8 rounded-2xl border border-charcoal/10 bg-white/70 p-6"
            style={{ "--delay": "200ms" } as React.CSSProperties}
          >
            <p className="font-medium">Rather talk it through?</p>
            <p className="mt-1 text-sm leading-relaxed text-mute-ink">
              Pick a time for a free 30-minute call with the founder. No preparation needed.
            </p>
            <ButtonLink href={site.booking.url} external variant="dark" className="mt-5">
              {site.booking.label}
            </ButtonLink>
          </div>

          <ol
            className="fade-up mt-12 border-t border-charcoal/15"
            style={{ "--delay": "250ms" } as React.CSSProperties}
          >
            {NEXT_STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-5 border-b border-charcoal/15 py-5">
                <span className="font-mono text-sm text-mute-ink">0{i + 1}</span>
                <span>
                  <span className="block font-medium">{step.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-mute-ink">{step.body}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="fade-up mt-10 space-y-2" style={{ "--delay": "300ms" } as React.CSSProperties}>
            <p className="eyebrow text-mute-ink">Prefer email?</p>
            <ArrowLink href={`mailto:${site.contact.email}`} className="text-lg text-charcoal">
              {site.contact.email}
            </ArrowLink>
            <p className="pt-2 text-sm leading-relaxed text-mute-ink">
              {site.availability.base}. {site.availability.hours}.
            </p>
            <ArrowLink href={site.founder.linkedin} external className="pt-2 text-charcoal">
              Arslan on LinkedIn
            </ArrowLink>
          </div>
        </div>

        <div
          className="fade-up lg:col-span-6 lg:col-start-7"
          style={{ "--delay": "200ms" } as React.CSSProperties}
        >
          <div className="border border-charcoal/15 bg-paper-dim p-5 sm:p-10">
            <ContactForm />
          </div>
          <h2 className="eyebrow mb-5 mt-12 text-mute-ink">Before you share anything</h2>
          <ClientCommitments compact />
        </div>
      </div>
    </section>
    <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
    </>
  );
}
