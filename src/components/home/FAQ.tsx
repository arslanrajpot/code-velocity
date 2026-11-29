import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { site } from "@/content/site";

const faqs = [
  {
    question: "I'm not technical. Will I understand what you're building?",
    answer:
      "Yes. Explaining it is part of the job. You'll see working screens as they're built, not technical documents, and every decision is put to you in terms of cost, time and risk. If you ever don't follow something, that's our problem to fix, not yours.",
  },
  {
    question: "Can I see work that's actually running?",
    answer:
      "Yes. Candor and ReviewPulse are live products you can open from their case studies, and most projects link to their full source code. Where something was built for a previous employer, the case study says so and explains exactly what our founder did.",
  },
  {
    question: "What kind of problems do you solve?",
    answer:
      "Mostly three kinds. Work that eats your team's week, like research, reading documents, answering the same questions or sorting through incoming requests. Software that no longer fits how you run things, like spreadsheets, tools that don't talk to each other or an app that's getting slow. And AI you'd like to use without putting customer data or your budget at risk.",
  },
  {
    question: "Is it safe to connect AI to our customer data?",
    answer:
      "It can be, if it's built for it from the start. We limit what the AI can see and do, keep each customer's data apart, encrypt keys and passwords, cap usage so costs can't spiral, and make the AI flag answers it isn't sure about. If you already run AI features, we can review them for these risks.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Most first projects cost between $2,000 and $25,000. A review of your existing AI or app is $1,000 to $3,000, one focused assistant or automation is $2,000 to $8,000, and a first version of a product is $8,000 to $25,000. Bigger platforms start from $25,000. We agree the exact price and timeline with you before you commit to anything.",
  },
  {
    question: "What does it mean for AI to answer \"from our own data\"?",
    answer:
      "Normally an AI model answers from what it picked up on the internet. Ours look up the answer in your documents, reviews or records first and answer from what they find. The answers are about your business, and far less likely to be made up. That matters most in compliance, customer support and internal knowledge.",
  },
  {
    question: "How long does it take?",
    answer:
      "A focused assistant or automation can go from first call to a working version in a few weeks if we keep the scope tight. Bigger platforms with billing, customer accounts or several connected systems take longer. Either way, you'll see working pieces early, so there's no big reveal at the end.",
  },
  {
    question: "Are you a fit for a small business, or only bigger companies?",
    answer:
      "Both. The standard of work is the same. What changes is the size of the job: a small business might need one well-built automation, a larger team a full platform. We'd rather build you something small you'll actually use than sell you something big you won't.",
  },
  {
    question: "Do you work with clients in other countries?",
    answer:
      "Yes. We work remotely, with written updates and scheduled calls, so where you are doesn't matter. Our founder's most recent role is with a team based in Dubai.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export function FAQ() {
  return (
    <section aria-labelledby="faq" className="surface-light py-24 sm:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-6 text-mute-ink">Frequently asked</Eyebrow>
            <h2 id="faq" className="type-h2 text-balance">
              Questions people ask before the first call.
            </h2>
            <div className="mt-10 rounded-2xl bg-charcoal p-6 text-paper">
              <p className="font-medium">Something we haven&apos;t answered?</p>
              <p className="mt-1 text-sm leading-relaxed text-paper/65">
                Ask it on a free 30-minute call. No preparation, no obligation.
              </p>
              <ButtonLink href={site.booking.url} external className="mt-5">
                {site.booking.label}
              </ButtonLink>
            </div>
          </div>
        </Reveal>

        <div className="divide-y divide-charcoal/15 border-y border-charcoal/15 lg:col-span-7 lg:col-start-6">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={(i % 3) * 80}>
              <details className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-pretty text-lg font-medium leading-snug marker:content-none">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 font-mono text-mute-ink transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 text-pretty leading-relaxed text-mute-ink">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
      <JsonLd data={faqJsonLd} />
    </section>
  );
}
