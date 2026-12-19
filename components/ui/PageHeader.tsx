import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./Icons";
import { Container } from "./Container";

export function PageHeader({
  label,
  title,
  description,
  backHref,
  backLabel,
  children,
}: {
  label: string;
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  children?: ReactNode;
}) {
  return (
    <section
      className={`bg-gradient-to-b from-bg to-alt pb-12 lg:pb-16 ${
        backHref ? "pt-8 lg:pt-10" : "pt-14 lg:pt-20"
      }`}
    >
      <Container>
        {backHref && backLabel && (
          <div className="mb-6 flex justify-start">
            <Link
              href={backHref}
              className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-muted shadow-card transition-all duration-200 hover:border-accent-solid hover:text-accent"
            >
              <ArrowIcon className="rotate-180 transition-transform duration-200 group-hover:-translate-x-0.5" />
              {backLabel}
            </Link>
          </div>
        )}
        <div className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">{label}</p>
          <h1 className="text-hero">{title}</h1>
          {description && (
            <p className="mx-auto mt-5 max-w-[56ch] text-lg text-muted">{description}</p>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}
