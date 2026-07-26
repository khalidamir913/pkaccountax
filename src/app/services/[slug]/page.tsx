import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import { IconCheck } from "@/components/icons";
import { getServiceBySlug, services } from "@/lib/services-data";

type ServicePageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.valuePromise,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const whoItsFor = [
    { label: "Startups", copy: service.whoItsFor.startups },
    { label: "SMEs", copy: service.whoItsFor.smes },
    { label: "Corporations", copy: service.whoItsFor.corporations },
  ];

  return (
    <>
      <PageHero eyebrow={service.name} title={service.valuePromise} description={service.heroSubcopy} />

      <Section background="white">
        <SectionHeading eyebrow="What's included" title="Everything covered under this service." />
        <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {service.included.map((item, index) => (
            <Reveal key={item} delay={index * 0.05} as="li">
              <span className="flex items-start gap-3 text-[15px] leading-relaxed text-ink/75">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green/15 text-green-dark">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                {item}
              </span>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section background="gray">
        <SectionHeading eyebrow="Who it's for" title="Built for every stage of growth." />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {whoItsFor.map((audience, index) => (
            <Reveal key={audience.label} delay={index * 0.08}>
              <div className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-white p-6 shadow-card">
                <h3 className="text-base font-bold text-green-dark">{audience.label}</h3>
                <p className="text-[15px] leading-relaxed text-ink/65">{audience.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section background="white">
        <SectionHeading eyebrow="FAQ" title="Common questions." />
        <div className="mt-10 max-w-3xl">
          <FaqAccordion faqs={service.faqs} />
        </div>
      </Section>

      <CTABand
        title={`Ready to get ${service.shortName.toLowerCase()} off your plate?`}
        description="Book a free consultation and we'll walk through exactly how this service would work for your business."
      />
    </>
  );
}
