import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { IconMail, IconMapPin, IconPhone } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free consultation with PKAccountax or send us a message about bookkeeping, accounting, payroll, tax, or financial management.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's look at your books."
        description="Tell us a bit about your business and what you need. We respond within one business day."
      />

      <Section background="white">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_360px]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="rounded-2xl border border-line bg-gray p-7">
              <h3 className="text-lg font-bold text-ink">Reach us directly</h3>
              <ul className="mt-5 flex flex-col gap-4">
                <li>
                  <a
                    href="mailto:info@pkaccountax.com"
                    className="flex items-center gap-3 text-[15px] font-medium text-ink/75 transition-colors hover:text-green-dark"
                  >
                    <IconMail className="h-5 w-5 shrink-0 text-green-dark" />
                    info@pkaccountax.com
                  </a>
                </li>
                <li className="flex items-center gap-3 text-[15px] font-medium text-ink/75">
                  <IconPhone className="h-5 w-5 shrink-0 text-green-dark" />
                  Response within one business day
                </li>
                <li className="flex items-center gap-3 text-[15px] font-medium text-ink/75">
                  <IconMapPin className="h-5 w-5 shrink-0 text-green-dark" />
                  Serving clients across the United States
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-white p-7 shadow-card">
              <h3 className="text-lg font-bold text-ink">What happens next</h3>
              <ol className="mt-5 flex flex-col gap-3 text-[15px] leading-relaxed text-ink/65">
                <li>1. We review your message and current setup.</li>
                <li>2. We reply within one business day to schedule a free consultation.</li>
                <li>3. You get a fixed monthly quote before anything is billed.</li>
              </ol>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
