import Reveal from "./Reveal";
import { IconQuote } from "./icons";

type TestimonialCardProps = {
  quote: string;
  attribution: string;
  delay?: number;
};

export default function TestimonialCard({ quote, attribution, delay = 0 }: TestimonialCardProps) {
  return (
    <Reveal delay={delay} className="h-full">
      <div className="flex h-full flex-col gap-5 rounded-2xl border border-line bg-white p-7 shadow-card">
        <IconQuote className="h-7 w-7 text-green" />
        <p className="flex-1 text-[15px] italic leading-relaxed text-ink/70">{quote}</p>
        <p className="text-sm font-bold text-ink/50">{attribution}</p>
      </div>
    </Reveal>
  );
}
