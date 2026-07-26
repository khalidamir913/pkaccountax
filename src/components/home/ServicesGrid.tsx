import Link from "next/link";
import Section from "../Section";
import SectionHeading from "../SectionHeading";
import ServiceCard from "../ServiceCard";
import Reveal from "../Reveal";
import { IconAccounting, IconArrowRight, IconBookkeeping, IconFinance, IconPayroll, IconTax } from "../icons";
import { services } from "@/lib/services-data";

const iconMap = {
  bookkeeping: IconBookkeeping,
  accounting: IconAccounting,
  payroll: IconPayroll,
  tax: IconTax,
  "financial-management": IconFinance,
};

export default function ServicesGrid() {
  return (
    <Section background="white">
      <SectionHeading
        eyebrow="What we do"
        title="Five services. One accountable team."
        description="Pick one service or bundle all five under a single fixed monthly fee — either way, you get the same team on every call."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

        <Reveal delay={services.length * 0.07} className="h-full">
          <Link
            href="/contact"
            className="group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-ink p-7 text-white transition-transform duration-200 hover:-translate-y-1"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-30 blur-2xl"
              style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }}
            />
            <div className="relative flex flex-col gap-2">
              <h3 className="text-lg font-bold tracking-tight">Not sure what you need?</h3>
              <p className="text-[15px] leading-relaxed text-white/65">
                Tell us where your finances stand and we&apos;ll recommend the right mix of services.
              </p>
            </div>
            <span className="relative flex items-center gap-1.5 text-sm font-bold text-green">
              Talk to us
              <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
