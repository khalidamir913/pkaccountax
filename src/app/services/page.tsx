import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ServiceCard from "@/components/ServiceCard";
import CTABand from "@/components/CTABand";
import { IconAccounting, IconBookkeeping, IconFinance, IconPayroll, IconTax } from "@/components/icons";
import { services } from "@/lib/services-data";

const iconMap = {
  bookkeeping: IconBookkeeping,
  accounting: IconAccounting,
  payroll: IconPayroll,
  tax: IconTax,
  "financial-management": IconFinance,
};

export const metadata: Metadata = {
  title: "Services",
  description:
    "Bookkeeping, accounting, payroll, tax preparation & planning, and financial management services for startups, SMEs, and corporations.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Every financial function, under one team."
        description="Engage one service or bundle all five under a single fixed monthly fee. Every engagement is scoped to your business size and complexity — startup, SME, or corporation."
      />

      <Section background="white">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              href={`/services/${service.slug}`}
              icon={iconMap[service.slug as keyof typeof iconMap]}
              title={service.name}
              description={service.cardDescription}
              delay={index * 0.07}
            />
          ))}
        </div>
      </Section>

      <CTABand
        title="Not sure which services you need?"
        description="Book a free consultation and we'll recommend the right mix for where your business is today."
      />
    </>
  );
}
