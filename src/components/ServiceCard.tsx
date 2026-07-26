import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import Reveal from "./Reveal";
import { IconArrowRight } from "./icons";

type ServiceCardProps = {
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  delay?: number;
};

export default function ServiceCard({ href, icon: Icon, title, description, delay = 0 }: ServiceCardProps) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link
        href={href}
        className="group flex h-full flex-col gap-5 rounded-2xl border border-line bg-white p-7 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray text-ink transition-colors duration-200 group-hover:bg-green group-hover:text-ink">
          <Icon className="h-6 w-6" />
        </span>
        <div className="flex flex-1 flex-col gap-2">
          <h3 className="text-lg font-bold tracking-tight text-ink">{title}</h3>
          <p className="text-[15px] leading-relaxed text-ink/65">{description}</p>
        </div>
        <span className="flex items-center gap-1.5 text-sm font-bold text-green-dark">
          Learn more
          <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </Link>
    </Reveal>
  );
}
