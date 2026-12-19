import type { Metadata } from "next";
import Link from "next/link";
import { ProjectList } from "@/components/projects/ProjectList";
import { Section } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { matchesFilter, projects } from "@/content/projects";
import type { ProjectFilter } from "@/content/types";

export const metadata: Metadata = {
  title: "Projects",
  description: "Web applications built with Laravel, React, and native PHP.",
  alternates: { canonical: "/projects" },
};

const filters: { label: string; value: string; filter: "All" | ProjectFilter }[] = [
  { label: "All", value: "all", filter: "All" },
  { label: "Web Apps", value: "web-apps", filter: "Web Apps" },
  { label: "Backend & APIs", value: "backend-apis", filter: "Backend & APIs" },
  { label: "Mobile Apps", value: "mobile-apps", filter: "Mobile Apps" },
];

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  const param = Array.isArray(category) ? category[0] : category;
  const activeFilters = filters.filter(
    (f) => f.value === "all" || projects.some((p) => matchesFilter(p, f.filter)),
  );
  const current = activeFilters.find((f) => f.value === param) ?? activeFilters[0];
  const list = projects.filter((p) => matchesFilter(p, current.filter));

  return (
    <>
      <PageHeader
        label="Portfolio"
        title="Projects"
        description="Selected web applications, enterprise systems, and API integrations built from interface to database."
        backHref="/#portfolio"
        backLabel="Back to Portfolio"
      >
        {activeFilters.length > 2 && (
          <nav aria-label="Filter projects" className="mt-10 flex flex-wrap justify-center gap-2">
            {activeFilters.map((f) => {
              const active = f.value === current.value;
              const count = projects.filter((p) => matchesFilter(p, f.filter)).length;
              return (
                <Link
                  key={f.value}
                  href={f.value === "all" ? "/projects" : `/projects?category=${f.value}`}
                  scroll={false}
                  aria-current={active ? "true" : undefined}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "border-accent-solid bg-accent-solid text-white"
                      : "border-line bg-surface text-muted hover:border-text hover:text-text"
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`text-xs font-semibold ${active ? "text-white/80" : "text-muted/80"}`}
                  >
                    {count}
                  </span>
                </Link>
              );
            })}
          </nav>
        )}
      </PageHeader>

      <Section className="!pt-10">
        <div aria-live="polite">
          <p className="mb-6 text-sm text-muted">
            {list.length} {list.length === 1 ? "project" : "projects"}
          </p>
          <ProjectList projects={list} />
        </div>
      </Section>
    </>
  );
}
