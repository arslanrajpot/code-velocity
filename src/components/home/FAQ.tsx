import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { site } from "@/content/site";

const faqs = [
  {
    question: "What exactly does Code Velocity do?",
    answer:
      "We are an AI security, cybersecurity and technology consultancy with four divisions: cybersecurity and compliance readiness, AI security and governance, AI solutions and automation, and custom software development. Our security and compliance specialist and our software and AI engineer work together, so recommendations turn into working changes.",
  },
  {
    question: "Is Code Velocity ISO 27001 or SOC 2 certified?",
    answer:
      "No, and we don't claim to be. Code Velocity is a consultancy, not a certification body, an accredited auditor or a CPA firm. Our specialist holds individual professional certifications, which describe that person's knowledge and are different from an organizational certification. We help you prepare, and an independent body performs the formal audit.",
  },
  {
    question: "Can you get us certified or issue a SOC 2 report?",
    answer:
      "We can't issue certificates, attestations or audit opinions. ISO certificates come from accredited certification bodies, and SOC 1 and SOC 2 reports come from licensed CPA firms. What we do is gap assessments, risk assessments, control mapping, policies and documentation, implementation support and audit preparation, so the audit goes smoothly.",
  },
  {
    question: "Which frameworks and regulations do you support?",
    answer:
      "ISO 27001, 22301, 27701, 27017 and 27018, SOC 1 and SOC 2, PCI DSS, CSA STAR, GDPR, HIPAA, the Saudi PDPL, SAMA CSF, NCA ECC and SAMA microfinance licensing advisory. We help you map one set of controls to several frameworks, so you don't do the same work twice.",
  },
  {
    question: "What does an AI security assessment involve?",
    answer:
      "We map how your AI application handles data, who can reach what, and where untrusted text enters. We then review it against the OWASP Top 10 for LLM Applications and give you a written, ranked list of risks with fixes. It is assessment and remediation guidance by engineers who build these systems. We don't offer independent red teaming or advanced penetration testing.",
  },
  {
    question: "Do you build healthcare software? Are you HIPAA certified?",
    answer:
      "We build software for clinics and health businesses and support HIPAA readiness, for example risk analysis, policies and secure design. There is no official HIPAA certification, so nobody can honestly claim one. We work alongside your compliance advisor and don't give legal advice.",
  },
  {
    question: "Do you work with organizations outside Pakistan?",
    answer:
      "Yes. We work remotely, with written updates and scheduled calls, and our services are built for organizations in the US, UK, Europe, Saudi Arabia and the wider Middle East. Our working hours overlap Gulf, Central European and US Eastern time.",
  },
  {
    question: "Do I need technical knowledge to work with you?",
    answer:
      "No. Explaining things is part of our job. You tell us what you want to achieve or which requirement you face, and every decision is put to you in terms of cost, time and risk. If you ever don't follow something, that's our problem to fix, not yours.",
  },
  {
    question: "Can you build an AI assistant that uses our company's information?",
    answer:
      "Yes. The assistant looks up your documents first and answers from what it finds, so answers are about your business and far less likely to be made up. We limit what it can see and do, enforce each person's permissions at retrieval time, keep customer data separate and flag answers it isn't sure about for a person to check.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on scope, so we agree a fixed scope and price before you commit. As a guide for software and AI work, most first projects fall between $2,000 and $25,000. Compliance and security engagements are scoped after a short discovery call, because the effort depends on your size, current controls and the framework you need.",
  },
  {
    question: "How long does compliance readiness take?",
    answer:
      "It depends on your starting point, your size and how much your team can do alongside us. A gap assessment is typically a matter of weeks. Implementation and evidence gathering for a framework such as ISO 27001 or SOC 2 take longer, and we agree a roadmap with realistic dates before you commit.",
  },
  {
    question: "Who owns the source code after development?",
    answer:
      "You own the custom code, designs and documentation you pay for, as set out in the project agreement. Open-source libraries, third-party services and any reusable components we bring keep their own licences, and we list them for you. We can sign a mutual NDA before you share anything sensitive.",
  },
  {
    question: "Do you provide maintenance and support?",
    answer:
      "Yes. After launch we stay on hand while things settle in, and we can agree ongoing maintenance, advisory support and improvements if you want them. If you'd rather your own team takes over, we hand over documentation they can use.",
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
