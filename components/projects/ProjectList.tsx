"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Project } from "@/content/types";
import { ArrowIcon } from "@/components/ui/Icons";
import { TransitionLink } from "./TransitionLink";

const ease = [0.22, 1, 0.36, 1] as const;
const MAX_CARD_TAGS = 3;

function initials(title: string) {
  return title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function ProjectList({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence initial={false} mode="popLayout">
        {projects.map((p) => {
          const image = p.images?.[0];
          const visibleStack = p.stack.slice(0, MAX_CARD_TAGS);
          const extraCount = p.stack.length - visibleStack.length;

          return (
            <motion.li
              key={p.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease }}
              className="group flex flex-col overflow-hidden rounded-media border border-line bg-surface shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <TransitionLink
                href={`/projects/${p.slug}`}
                className="relative block aspect-video w-full overflow-hidden border-b border-line bg-alt"
                style={{ viewTransitionName: `project-${p.slug}` }}
              >
                {image ? (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center text-6xl font-bold tracking-tighter text-gradient opacity-80"
                  >
                    {initials(p.title)}
                  </span>
                )}
              </TransitionLink>

              <div className="flex flex-1 flex-col p-5">
                <ul className="mb-3 flex flex-wrap items-center gap-1.5" aria-label="Technology">
                  {visibleStack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent"
                    >
                      {s}
                    </li>
                  ))}
                  {extraCount > 0 && (
                    <li className="rounded-full bg-alt px-2.5 py-0.5 text-xs font-medium text-muted">
                      +{extraCount}
                    </li>
                  )}
                </ul>

                <h3 className="text-lg font-bold tracking-tight">
                  <TransitionLink
                    href={`/projects/${p.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {p.title}
                  </TransitionLink>
                </h3>

                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
                  {p.summary}
                </p>

                <div className="mt-4 border-t border-line pt-3.5">
                  <TransitionLink
                    href={`/projects/${p.slug}`}
                    className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
                  >
                    View details
                    <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
                  </TransitionLink>
                </div>
              </div>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}
