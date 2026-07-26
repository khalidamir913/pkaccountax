import type { ReactNode } from "react";
import Reveal from "./Reveal";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="border-b border-line bg-gray">
      <div className="container-px mx-auto max-w-7xl py-20 sm:py-24">
        <Reveal className="flex max-w-3xl flex-col gap-5">
          {eyebrow && (
            <span className="text-sm font-bold uppercase tracking-wide text-green-dark">{eyebrow}</span>
          )}
          <h1 className="text-h1 font-bold text-ink">{title}</h1>
          {description && <p className="text-[17px] leading-relaxed text-ink/65">{description}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
