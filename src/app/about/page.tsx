import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import Reveal from "@/components/Reveal";
import { IconAccounting, IconBookkeeping, IconFinance, IconPayroll, IconTax } from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "PKAccountax is a U.S.-based bookkeeping, accounting, payroll, tax, and financial management firm founded by Mehmood Khan, Founder & Principal, Managing Director.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: IconBookkeeping,
    title: "Accuracy first",
    description: "Every reconciliation, every filing, every schedule — checked before it reaches you.",
  },
  {
    icon: IconAccounting,
    title: "Fixed pricing",
    description: "You know the monthly cost before we start. No surprise invoices for routine work.",
  },
  {
    icon: IconPayroll,
    title: "One dedicated team",
    description: "The same people handle your account every month — not a rotating support queue.",
  },
  {
    icon: IconTax,
    title: "Deadlines held",
    description: "Books close by the 10th. Filings go out on time. No chasing us for status updates.",
  },
  {
    icon: IconFinance,
    title: "Plain-spoken numbers",
    description: "Reports written so a founder or operator can act on them, not just file them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About PKAccountax"
        title="A finance team that treats your numbers like they're ours."
        description="PKAccountax provides bookkeeping, accounting, payroll, tax preparation & planning, and financial management to U.S. startups, SMEs, and corporations — built around fixed pricing, accountable teams, and deadlines that hold."
      />

      <Section background="white">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[380px_1fr]">
          <Reveal>
            {/*
              Portrait placeholder — swap in the real photo by dropping a file at
              /public/mehmood-khan.jpg and replacing this block with next/image.
            */}
            <div className="flex aspect-[4/5] w-full max-w-sm items-center justify-center rounded-2xl bg-ink">
              <span className="text-6xl font-bold text-green">MK</span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div>
              <span className="text-sm font-bold uppercase tracking-wide text-green-dark">
                Founder &amp; Principal
              </span>
              <h2 className="mt-2 text-h2 font-bold text-ink">Mehmood Khan</h2>
              <p className="mt-1 text-sm font-medium text-ink/50">Managing Director, PKAccountax</p>
            </div>

            <p className="text-[17px] leading-relaxed text-ink/70">
              Mehmood started PKAccountax after seeing how many growing businesses were making
              decisions on outdated or incomplete numbers &mdash; not because their teams weren&apos;t
              capable, but because bookkeeping, payroll, and tax work were split across too many
              disconnected vendors and spreadsheets.
            </p>
            <p className="text-[17px] leading-relaxed text-ink/70">
              As Founder &amp; Principal and Managing Director, he sets the standard every engagement is
              held to: close the books on schedule, keep every filing accurate and on time, and give
              owners and operators numbers they can actually make decisions with. He leads financial
              management and fractional CFO engagements directly.
            </p>

            <blockquote className="border-l-2 border-green pl-5 text-lg font-medium italic text-ink/80">
              &ldquo;A business shouldn&apos;t have to guess at its own numbers. Our job is to make sure
              it never has to.&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </Section>

      <Section background="gray">
        <SectionHeading
          eyebrow="How we work"
          title="Five principles behind every engagement."
          description="These aren't slogans — they're the operating standard every client account is run against."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.07}>
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-white p-7 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray text-ink">
                  <value.icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-bold tracking-tight text-ink">{value.title}</h3>
                <p className="text-[15px] leading-relaxed text-ink/65">{value.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand
        title="Ready to work with a team that holds the deadline?"
        description="Book a free consultation and tell us where your books stand today."
      />
    </>
  );
}
