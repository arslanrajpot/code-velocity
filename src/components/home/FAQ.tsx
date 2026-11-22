import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { site } from "@/content/site";

const faqs = [
  {
    question: "What exactly does Code Velocity do?",
    answer:
      "We build software that solves business problems: AI assistants that answer from your own documents, automations and AI agents that take repetitive work off your team, custom web apps and internal tools, SaaS products, healthcare software, and the backend systems and integrations behind them. We handle the whole job, from working out what to build to launching it.",
  },
  {
    question: "Do I need technical knowledge to work with you?",
    answer:
      "No. Explaining things is part of our job. You tell us what you want to achieve, and every decision is put to you in terms of cost, time and risk. You'll see working screens as they're built rather than technical documents. If you ever don't follow something, that's our problem to fix, not yours.",
  },
  {
    question: "Can you help me turn an idea into a working application?",
    answer:
      "Yes, and we usually suggest starting small. We work out the smallest version worth launching, build it properly so it can grow, and you decide what comes next once real customers have used it. Candor and ReviewPulse are both live products you can open from their case studies.",
  },
  {
    question: "Can you automate our existing business processes?",
    answer:
      "Usually, yes. Reports, approvals, data entry, sorting incoming requests and moving information between tools are all good candidates. We'll look at how the work is done today and tell you honestly which parts are worth automating and which aren't. Sometimes a simple rule does the job better and cheaper than AI.",
  },
  {
    question: "Can you build an AI chatbot that uses our company's information?",
    answer:
      "Yes. Instead of answering from the internet, the assistant looks up your documents, FAQs or records first and answers from what it finds, so the answers are about your business and far less likely to be made up. We limit what it can see and do, keep customer data separate, and can have it flag answers it isn't sure about for a person to check.",
  },
  {
    question: "How much does a software project cost?",
    answer:
      "It depends on what you need, so we'll give you a fixed scope and price before you commit to anything. As a guide, most first projects fall between $2,000 and $25,000: a review of an existing AI feature or app is typically $1,000 to $3,000, one focused assistant or automation $2,000 to $8,000, and a first version of a product $8,000 to $25,000. Larger platforms cost more and are split into stages.",
  },
  {
    question: "How long does development usually take?",
    answer:
      "It depends on the size of the job. A focused assistant or automation can be working in a few weeks if we keep the scope tight. A first version of a product typically takes two to three months. Either way, you'll see working pieces early, so there's no big reveal at the end, and the timeline is agreed before we start.",
  },
  {
    question: "Can you work with our existing software?",
    answer:
      "Yes. A lot of our work connects to or improves systems a business already has: adding AI to an existing app, connecting tools so data flows between them, or fixing what's making an app slow. We'll look at what you have before suggesting anything new.",
  },
  {
    question: "Who owns the source code after development?",
    answer:
      "You own the custom code, designs and documentation you pay for, as set out in the project agreement. Open-source libraries, third-party services and any reusable components we bring keep their own licences, and we list them for you. We can sign a mutual NDA before you share anything sensitive.",
  },
  {
    question: "Do you provide maintenance and support?",
    answer:
      "Yes. After launch we stay on hand while things settle in, and we can agree ongoing maintenance, updates and new features if you want them. If you'd rather your own team takes over, we hand over documentation they can actually use.",
  },
  {
    question: "Do you build healthcare software? Are you HIPAA certified?",
    answer:
      "We build software for clinics and health businesses, such as patient intake, scheduling and internal tools, with access controls and activity logs planned from the start. We don't hold HIPAA or other healthcare certifications ourselves, so we work alongside your compliance advisor. We haven't published a healthcare case study yet.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We're based in Pakistan and work remotely, with written updates and scheduled calls. Our working hours overlap US Eastern and Central European time, so there's always part of your day when we're both online.",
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
