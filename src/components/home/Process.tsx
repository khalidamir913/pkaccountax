import Section from "../Section";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const steps = [
  {
    number: "01",
    title: "Discovery call",
    description: "We review your current books, tools, and pain points to scope exactly what you need.",
  },
  {
    number: "02",
    title: "Clean-up & setup",
    description: "We reconcile any backlog, fix your chart of accounts, and get every system talking to each other.",
  },
  {
    number: "03",
    title: "Monthly rhythm",
    description: "Books close by the 10th, payroll runs on schedule, and you get statements you can act on.",
  },
  {
    number: "04",
    title: "Grow with insight",
    description: "Forecasts, budgets, and tax planning kick in so decisions are backed by real numbers.",
  },
];

export default function Process() {
  return (
    <Section background="gray">
      <SectionHeading
        eyebrow="How it works"
        title="From messy books to a monthly rhythm."
        description="No lengthy onboarding maze — most clients are fully set up within two to three weeks."
      />

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <Reveal key={step.number} delay={index * 0.08}>
            <div className="flex flex-col gap-4 border-t-2 border-line pt-6">
              <span className="-mt-px block h-0.5 w-10 bg-green" aria-hidden />
              <span className="text-sm font-bold text-green-dark">{step.number}</span>
              <h3 className="text-lg font-bold tracking-tight text-ink">{step.title}</h3>
              <p className="text-[15px] leading-relaxed text-ink/65">{step.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
