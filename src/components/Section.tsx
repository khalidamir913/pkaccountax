import type { ReactNode } from "react";

type SectionBackground = "white" | "gray" | "ink";

type SectionProps = {
  children: ReactNode;
  background?: SectionBackground;
  className?: string;
  id?: string;
};

const backgroundClasses: Record<SectionBackground, string> = {
  white: "bg-white text-ink",
  gray: "bg-gray text-ink",
  ink: "bg-ink text-white",
};

export default function Section({ children, background = "white", className = "", id }: SectionProps) {
  return (
    <section id={id} className={`${backgroundClasses[background]} ${className}`}>
      <div className="container-px mx-auto max-w-7xl py-20 sm:py-24">{children}</div>
    </section>
  );
}
