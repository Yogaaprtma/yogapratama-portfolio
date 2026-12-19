"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "@/components/ui/Icons";
import { buttonClass } from "@/components/ui/Button";
import { filters, matchesFilter } from "@/content/projects";
import type { Project, ProjectFilter } from "@/content/types";
import { ProjectList } from "@/components/projects/ProjectList";

export function PortfolioSection({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<"All" | ProjectFilter>("All");
  const [expanded, setExpanded] = useState(false);

  const activeFilters = filters.filter(
    (f) => f === "All" || projects.some((p) => matchesFilter(p, f)),
  );
  const showFilters = activeFilters.length > 2;
  const filtered = projects.filter((p) => matchesFilter(p, selected));
  const visible = selected === "All" && !expanded ? filtered.filter((p) => p.featured) : filtered;
  const hiddenCount = filtered.length - visible.length;

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {activeFilters.map((f) => {
            const active = f === selected;
            const count = projects.filter((p) => matchesFilter(p, f)).length;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelected(f);
                  setExpanded(false);
                }}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-all duration-200 ${
                  active
                    ? "border-accent-solid bg-accent-solid text-white shadow-card"
                    : "border-line bg-surface text-muted hover:border-text hover:text-text"
                }`}
              >
                <span>{f}</span>
                <span
                  className={`text-xs font-semibold ${active ? "text-white/80" : "text-muted/80"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <ProjectList projects={visible} />

      <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className={buttonClass("secondary")}
          >
            Show all {filtered.length} projects
          </button>
        )}
        <Link href="/projects" className={buttonClass("primary")}>
          Open Projects Archive <ArrowIcon />
        </Link>
      </div>
    </div>
  );
}
