import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "outline-dark" | "ghost";

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  onClick?: never;
  type?: never;
};

type ButtonAsButton = CommonProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-green text-ink hover:bg-green-dark hover:text-white shadow-sm",
  outline:
    "border border-ink/15 text-ink hover:border-green hover:text-green-dark bg-transparent",
  "outline-dark":
    "border border-white/25 text-white hover:border-green hover:text-green bg-transparent",
  ghost: "text-ink hover:text-green-dark bg-transparent",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-bold tracking-tight transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green focus-visible:outline-offset-2";

export default function Button(props: ButtonAsLink | ButtonAsButton) {
  const { children, variant = "primary", className = "" } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={(props as ButtonAsButton).type ?? "button"}
      onClick={(props as ButtonAsButton).onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
