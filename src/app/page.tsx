import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { CtaSection } from "@/components/CtaSection";
import { AiSecurityRisks } from "@/components/home/AiSecurityRisks";
import { FAQ } from "@/components/home/FAQ";
import { FrameworksOverview } from "@/components/home/FrameworksOverview";
import { Hero } from "@/components/home/Hero";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { SelectedWork } from "@/components/home/SelectedWork";
import { TeamExpertise } from "@/components/home/TeamExpertise";
import { TrustBar } from "@/components/home/TrustBar";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { WhyCombined } from "@/components/home/WhyCombined";
import { WhyUs } from "@/components/home/WhyUs";
import { Approach } from "@/components/services/Approach";

export const metadata: Metadata = pageMetadata({
  title: "Code Velocity — AI Security, Cybersecurity & Technology Consultancy",
  description:
    "Code Velocity helps organizations strengthen cybersecurity, navigate compliance, secure AI systems and build intelligent software. ISO 27001, SOC 2, GDPR, PDPL, SAMA CSF and NCA ECC readiness.",
  path: "/",
  absoluteTitle: true,
});

/**
 * Ordered for a buyer: what we do, the standards we support, why one team,
 * who we serve, how we work, the AI security story, proof, the people and our
 * terms. Sections alternate dark and light.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhatWeDo />
      <FrameworksOverview tone="light" />
      <WhyCombined />
      <IndustriesSection />
      <Approach tone="dark" />
      <AiSecurityRisks tone="light" compact />
      <SelectedWork />
      <TeamExpertise tone="light" />
      <WhyUs />
      <FAQ />
      <CtaSection />
    </>
  );
}
