import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { CtaSection } from "@/components/CtaSection";
import { FAQ } from "@/components/home/FAQ";
import { FounderNote } from "@/components/home/FounderNote";
import { Hero } from "@/components/home/Hero";
import { ProblemsWeSolve } from "@/components/home/ProblemsWeSolve";
import { SelectedWork } from "@/components/home/SelectedWork";
import { TrustBar } from "@/components/home/TrustBar";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { WhyUs } from "@/components/home/WhyUs";
import { HowWeWork } from "@/components/services/HowWeWork";

export const metadata: Metadata = pageMetadata({
  title: "Code Velocity — AI Development & Custom Software Company",
  description:
    "Founder-led AI development and custom software company. AI automation, RAG and AI agents, web apps, SaaS and backend systems that cut manual work.",
  path: "/",
  absoluteTitle: true,
});

/**
 * Ordered for a business reader: what we do and the problems we solve first,
 * then how we work, proof, the founder and our terms. Sections alternate
 * light and dark.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ProblemsWeSolve />
      <WhatWeDo />
      <HowWeWork tone="light" />
      <SelectedWork />
      <FounderNote />
      <WhyUs />
      <FAQ />
      <CtaSection />
    </>
  );
}
