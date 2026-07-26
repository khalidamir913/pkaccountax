import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How PKAccountax collects, uses, and protects your information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated: July 26, 2026"
      />

      <Section background="white">
        <div className="prose-content mx-auto flex max-w-3xl flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-ink">1. Introduction</h2>
            <p className="text-[15px] leading-relaxed text-ink/70">
              PKAccountax (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your
              privacy and is committed to protecting the personal information you share with us. This
              policy explains what information we collect, how we use it, and the choices you have.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-ink">2. Information We Collect</h2>
            <p className="text-[15px] leading-relaxed text-ink/70">
              We collect information you provide directly to us, such as when you fill out our contact
              form or book a consultation. This may include your name, company name, email address,
              phone number, and any details you share about your business or financial needs.
            </p>
            <p className="text-[15px] leading-relaxed text-ink/70">
              If you become a client, we may collect additional financial and business information
              necessary to provide bookkeeping, accounting, payroll, tax, or financial management
              services, governed separately by our client engagement agreement.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-ink">3. How We Use Your Information</h2>
            <p className="text-[15px] leading-relaxed text-ink/70">
              We use the information we collect to respond to inquiries, schedule consultations,
              provide and improve our services, communicate with you about your account, and comply
              with legal and regulatory obligations.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-ink">4. How We Share Your Information</h2>
            <p className="text-[15px] leading-relaxed text-ink/70">
              We do not sell your personal information. We may share information with trusted service
              providers who support our operations (such as email delivery or accounting software
              platforms), or when required by law, subpoena, or other legal process.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-ink">5. Data Security</h2>
            <p className="text-[15px] leading-relaxed text-ink/70">
              We use reasonable administrative, technical, and physical safeguards to protect your
              information from unauthorized access, disclosure, alteration, or destruction. No method
              of transmission or storage is completely secure, and we cannot guarantee absolute
              security.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-ink">6. Data Retention</h2>
            <p className="text-[15px] leading-relaxed text-ink/70">
              We retain personal information for as long as necessary to fulfill the purposes outlined
              in this policy, comply with our legal and regulatory obligations (including financial
              recordkeeping requirements), resolve disputes, and enforce our agreements.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-ink">7. Your Choices</h2>
            <p className="text-[15px] leading-relaxed text-ink/70">
              You may contact us at any time to ask what information we hold about you, request
              corrections, or request deletion of information we are not otherwise required to retain.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-ink">8. Cookies</h2>
            <p className="text-[15px] leading-relaxed text-ink/70">
              Our website may use cookies and similar technologies to understand site usage and improve
              your experience. You can control cookies through your browser settings.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-ink">9. Changes to This Policy</h2>
            <p className="text-[15px] leading-relaxed text-ink/70">
              We may update this policy from time to time. We will post the revised policy on this page
              with an updated effective date.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-ink">10. Contact Us</h2>
            <p className="text-[15px] leading-relaxed text-ink/70">
              If you have questions about this Privacy Policy, contact us at{" "}
              <a href="mailto:info@pkaccountax.com" className="font-bold text-green-dark underline">
                info@pkaccountax.com
              </a>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
