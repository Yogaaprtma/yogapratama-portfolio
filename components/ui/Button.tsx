import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "accent";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-7 py-3 font-semibold transition-all duration-300 hover:-translate-y-0.5";
const variants: Record<Variant, string> = {
  primary: "bg-text text-bg hover:shadow-lift",
  secondary: "border border-line bg-surface text-text hover:border-text",
  accent: "bg-accent-solid text-white hover:shadow-lift hover:brightness-110",
};

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function ExternalButton({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

export const buttonClass = (variant: Variant = "primary") => `${base} ${variants[variant]}`;
