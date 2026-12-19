import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
  labelledBy,
  tone = "base",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
  tone?: "base" | "alt";
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-14 sm:py-[72px] lg:py-[112px] ${tone === "alt" ? "bg-alt" : ""} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  id,
  label,
  title,
  description,
  align = "center",
}: {
  id: string;
  label?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={`mb-10 lg:mb-16 ${align === "center" ? "mx-auto max-w-[700px] text-center" : "max-w-[700px]"}`}>
      {label && <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent sm:text-sm">{label}</p>}
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      {description && <p className="mt-3.5 text-base text-muted sm:mt-4 sm:text-lg">{description}</p>}
    </Reveal>
  );
}
