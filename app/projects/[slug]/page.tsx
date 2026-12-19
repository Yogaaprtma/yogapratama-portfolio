import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, ExternalButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Container";
import { ExternalLinkIcon } from "@/components/ui/Icons";
import { getNextProject, getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(project.slug);
  const hero = project.images?.[0];

  return (
    <Section>
      <Link href="/projects" className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-sm text-muted transition-colors hover:border-text hover:text-text">
        &larr; All projects
      </Link>
      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technology">
        {project.stack.map((s) => (
          <li key={s} className="rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent">
            {s}
          </li>
        ))}
      </ul>
      <h1 className="text-hero mt-4">{project.title}</h1>
      <p className="mt-6 max-w-[65ch] text-justify text-lg leading-relaxed text-muted md:text-xl">
        {project.description ?? project.summary}
      </p>

      {(project.liveUrl || project.repo) && (
        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <ExternalButton href={project.liveUrl} variant="accent">
              Visit live site <ExternalLinkIcon width={16} height={16} />
            </ExternalButton>
          )}
          {project.repo && (
            <ExternalButton
              href={project.repo}
              variant={project.liveUrl ? "secondary" : "accent"}
            >
              View repository
            </ExternalButton>
          )}
        </div>
      )}

      {hero && (
        <div
          className="relative mt-12 aspect-video w-full overflow-hidden rounded-media border border-line shadow-card"
          style={{ viewTransitionName: `project-${project.slug}` }}
        >
          <Image src={hero.src} alt={hero.alt} fill priority sizes="(min-width: 1200px) 1104px, 100vw" className="object-cover" />
        </div>
      )}

      <dl className="mt-12 overflow-hidden rounded-media border border-line bg-surface px-6 shadow-card">
        <div className="grid gap-1 border-b border-line py-5 last:border-b-0 md:grid-cols-12 md:gap-8">
          <dt className="font-semibold md:col-span-3">Technology</dt>
          <dd className="text-muted md:col-span-9">{project.stack.join(", ")}</dd>
        </div>
        {project.role && (
          <div className="grid gap-1 border-b border-line py-5 last:border-b-0 md:grid-cols-12 md:gap-8">
            <dt className="font-semibold md:col-span-3">My role</dt>
            <dd className="text-muted md:col-span-9">{project.role}</dd>
          </div>
        )}
        {project.problem && (
          <div className="grid gap-1 border-b border-line py-5 last:border-b-0 md:grid-cols-12 md:gap-8">
            <dt className="font-semibold md:col-span-3">Problem</dt>
            <dd className="text-justify text-muted md:col-span-9">{project.problem}</dd>
          </div>
        )}
        {project.features && project.features.length > 0 && (
          <div className="grid gap-1 border-b border-line py-5 last:border-b-0 md:grid-cols-12 md:gap-8">
            <dt className="font-semibold md:col-span-3">Features</dt>
            <dd className="md:col-span-9">
              <ul className="list-disc space-y-1.5 pl-5 text-justify text-muted">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>

      {project.images && project.images.length > 1 && (
        <div className="mt-12 space-y-6">
          {project.images.slice(1).map((img) => (
            <div key={img.src} className="relative aspect-video w-full overflow-hidden rounded-media border border-line">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1200px) 1104px, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      {next && (
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-media bg-alt p-6">
          <p className="text-muted">Next project</p>
          <ButtonLink href={`/projects/${next.slug}`} variant="secondary">
            {next.title}
          </ButtonLink>
        </div>
      )}
    </Section>
  );
}
