/**
 * Business problems in the owner's own words, each paired with what we would
 * build and a verified result from a published case study.
 */
export const problems = [
  {
    problem: "My team loses hours to research, reports and reading long documents.",
    answer:
      "We build AI assistants that find sources, read and summarise for your team, and say clearly when they aren't sure.",
    proof: { value: "10 min", label: "per research report, down from 4 hours", href: "/work/ai-market-research-platform" },
  },
  {
    problem: "We're buried in incoming reviews, leads, listings and applications.",
    answer:
      "We build systems that sort the obvious cases with simple rules, so only the items that need judgment reach AI or a person.",
    proof: { value: "27%", label: "of a backlog sorted automatically, at no AI cost", href: "/work/candor" },
  },
  {
    problem: "I want answers from our own information, not a generic chatbot.",
    answer:
      "We connect AI to your documents, reviews or records, so every answer comes from what your business actually knows.",
    proof: { value: "Real reviews", label: "power every ReviewPulse answer", href: "/work/reviewpulse" },
  },
  {
    problem: "Our software is slowing down, or held together with spreadsheets.",
    answer:
      "We rebuild the parts underneath (sign-in, payments, background jobs) so the app keeps up as you grow.",
    proof: { value: "No new servers", label: "needed to fix a production slowdown", href: "/work/ballogy-platform" },
  },
  {
    problem: "We want AI, but we're worried about leaked data, wrong answers and surprise bills.",
    answer:
      "We build AI that can only reach what it's allowed to, keeps each customer's data separate, flags answers it isn't sure of, and has hard limits on usage.",
    proof: { value: "Encrypted", label: "keys and per-account usage limits in RoleScore", href: "/work/candor" },
  },
] as const;
