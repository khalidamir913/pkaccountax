import Reveal from "./Reveal";
import type { ServiceFaq } from "@/lib/services-data";

type FaqAccordionProps = {
  faqs: ServiceFaq[];
};

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  return (
    <div className="flex flex-col gap-4">
      {faqs.map((faq, index) => (
        <Reveal key={faq.question} delay={index * 0.07}>
          <details className="group rounded-2xl border border-line bg-white p-6 open:shadow-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-ink marker:content-none">
              {faq.question}
              <span
                aria-hidden
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray text-lg font-bold text-ink/60 transition-transform duration-200 group-open:rotate-45 group-open:bg-green group-open:text-ink"
              >
                +
              </span>
            </summary>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/65">{faq.answer}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
