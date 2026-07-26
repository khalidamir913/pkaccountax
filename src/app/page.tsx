import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import ServicesGrid from "@/components/home/ServicesGrid";
import StatsBand from "@/components/home/StatsBand";
import Process from "@/components/home/Process";
import FounderSection from "@/components/home/FounderSection";
import Testimonials from "@/components/home/Testimonials";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Bookkeeping, Accounting, Payroll & Tax for U.S. Businesses",
  description:
    "PKAccountax handles bookkeeping, accounting, payroll, tax preparation & planning, and financial management for startups, SMEs, and corporations across the U.S.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <StatsBand />
      <Process />
      <FounderSection />
      <Testimonials />
      <CTABand
        title="Stop guessing at your numbers."
        description="Book a free consultation and we'll show you exactly where your books stand today."
      />
    </>
  );
}
