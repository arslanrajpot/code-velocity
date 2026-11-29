import type { Metadata } from "next";
import { CtaSection } from "@/components/CtaSection";
import { FAQ } from "@/components/home/FAQ";
import { FounderNote } from "@/components/home/FounderNote";
import { Hero } from "@/components/home/Hero";
import { ProblemsWeSolve } from "@/components/home/ProblemsWeSolve";
import { SelectedWork } from "@/components/home/SelectedWork";
import { TrustBar } from "@/components/home/TrustBar";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { WhyUs } from "@/components/home/WhyUs";

export const metadata: Metadata = {
  title: "AI Development & Custom Software Studio",
  description:
    "Code Velocity designs and builds custom AI agents, RAG systems, and software platforms for startups and businesses: AI assistants, automation, AI security and full-stack SaaS development.",
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

/** Ordered for a business reader: proof and problems first, technology detail later. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ProblemsWeSolve />
      <SelectedWork />
      <WhatWeDo />
      <WhyUs />
      <FounderNote />
      <FAQ />
      <CtaSection />
    </>
  );
}
