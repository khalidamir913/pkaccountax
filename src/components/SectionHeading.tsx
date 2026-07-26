import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  const descriptionColor = tone === "dark" ? "text-ink/65" : "text-white/70";
  const eyebrowColor = tone === "dark" ? "text-green-dark" : "text-green";

  return (
    <Reveal className={`flex max-w-2xl flex-col gap-4 ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className={`text-sm font-bold uppercase tracking-wide ${eyebrowColor}`}>{eyebrow}</span>
      )}
      <h2 className="text-h2 font-bold text-inherit">{title}</h2>
      {description && <p className={`text-[17px] leading-relaxed ${descriptionColor}`}>{description}</p>}
    </Reveal>
  );
}
