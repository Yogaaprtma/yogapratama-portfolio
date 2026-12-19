import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Container";
import { CheckIcon, ServiceIcon, SkillIcon, UsersIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { profile, services, skills, softSkills } from "@/content/profile";
import { timeline } from "@/content/timeline";

export const metadata: Metadata = {
  title: "About",
  description: profile.about,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const groups = [
    { title: "Experience", items: timeline.filter((t) => t.type === "experience") },
    { title: "Education", items: timeline.filter((t) => t.type === "education") },
  ].filter((g) => g.items.length > 0);

  return (
    <>
      <PageHeader label="About me" title={profile.aboutTitle} description={profile.intro}>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/contact" variant="accent">
            Contact me
          </ButtonLink>
        </div>
      </PageHeader>

      <Section labelledBy="bio-title">
        <div className="mx-auto max-w-[820px]">
          <h2 id="bio-title" className="text-h2">
            Background
          </h2>
          <div className="mt-6 space-y-4 text-justify text-lg leading-relaxed text-muted">
            {profile.aboutParagraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {profile.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-control border border-line bg-surface p-3.5 shadow-card"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <CheckIcon />
                </span>
                <span className="text-sm font-medium text-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="alt" labelledBy="services-title">
        <SectionHeader id="services-title" label="Services" title="What I do" />
        <ul className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="group flex h-full flex-col rounded-media border border-line bg-surface p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex size-13 items-center justify-center rounded-[16px] bg-alt text-accent transition-colors duration-300 group-hover:bg-accent-solid group-hover:text-white">
                      <ServiceIcon name={s.title} />
                    </span>
                    <span className="text-xs font-semibold text-muted">{s.number}</span>
                  </div>
                  <h3 className="text-h3">{s.title}</h3>
                  <p className="mt-3 flex-1 text-justify text-sm leading-relaxed text-muted">{s.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="skills-title">
        <SectionHeader id="skills-title" label="Skills" title="Tools I work with" />
        <ul className="grid gap-6 sm:grid-cols-2">
          {skills.map((g) => (
            <li key={g.category}>
              <div className="h-full rounded-media border border-line bg-surface p-7 shadow-card">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                    <SkillIcon name={g.category} />
                  </span>
                  <div>
                    <h3 className="text-h3">{g.category}</h3>
                    <p className="text-sm text-muted">{g.summary}</p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-alt px-4 py-1.5 text-sm font-medium"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-media border border-line bg-surface p-7 shadow-card">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="flex items-start gap-3 lg:col-span-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                <UsersIcon />
              </span>
              <div>
                <h3 className="text-h3">{softSkills.title}</h3>
                <p className="mt-0.5 text-sm text-muted">{softSkills.summary}</p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2 border-t border-line pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              {softSkills.items.map((item) => (
                <li key={item} className="rounded-full border border-line bg-alt px-4 py-1.5 text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {groups.length > 0 && (
        <Section tone="alt" labelledBy="timeline-title">
          <SectionHeader id="timeline-title" label="Journey" title="Experience & Education" />
          <div className="mx-auto max-w-[820px] space-y-12">
            {groups.map((g) => (
              <div key={g.title}>
                <h3 className="text-h3 mb-4">{g.title}</h3>
                <ul className="space-y-4">
                  {g.items.map((t) => (
                    <li key={`${t.title}-${t.period}`} className="rounded-media border border-line bg-surface p-6 shadow-card">
                      <p className="text-xs font-semibold text-accent">{t.period}</p>
                      <p className="mt-1 text-lg font-semibold">{t.title}</p>
                      <p className="text-sm text-muted">
                        {t.org}
                        {t.location ? ` · ${t.location}` : ""}
                      </p>
                      <p className="mt-3 text-justify text-sm leading-relaxed text-muted">{t.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
