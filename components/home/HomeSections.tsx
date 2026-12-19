import Image from "next/image";
import Link from "next/link";
import { CertificateGallery } from "@/components/certificates/CertificateGallery";
import { ContactForm } from "@/components/contact/ContactForm";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Container";
import {
  ArrowIcon,
  AwardIcon,
  BriefcaseIcon,
  CheckIcon,
  GraduationIcon,
  MapPinIcon,
  ServiceIcon,
  SkillIcon,
  SocialIcon,
  UsersIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { certificates, featuredCertificates } from "@/content/certificates";
import { profile, services, skills, socials, softSkills } from "@/content/profile";
import { projects } from "@/content/projects";
import { timeline } from "@/content/timeline";
import { hasAboutPhoto } from "@/lib/assets";
import { Hero } from "./Hero";

export function HomeSections() {
  const aboutPhoto = hasAboutPhoto();
  const experiences = timeline.filter((t) => t.type === "experience");
  const education = timeline.filter((t) => t.type === "education");
  const whatsapp = socials.find((s) => s.label === "WhatsApp")!.href;
  const linkedin = socials.find((s) => s.label === "LinkedIn")!.href;
  const github = socials.find((s) => s.label === "GitHub")!.href;

  return (
    <>
      <Hero />

      {/* ABOUT */}
      <Section id="about" labelledBy="about-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="min-w-0 lg:col-span-5">
            <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[24px] border border-line bg-surface p-2.5 shadow-lift sm:rounded-[28px] sm:p-3">
              {aboutPhoto && (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-alt">
                  <Image
                    src="/yoga-graduation.webp"
                    alt={`${profile.name} graduating Cum Laude from Universitas Dian Nuswantoro`}
                    width={463}
                    height={578}
                    sizes="(min-width: 1024px) 396px, 88vw"
                    className="size-full object-cover"
                  />
                </div>
              )}

              <div className="divide-y divide-line px-2 pt-3">
                {experiences[0] && (
                  <div className="flex items-center gap-3 py-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                      <BriefcaseIcon />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-text">
                        {experiences[0].org}
                      </p>
                      <p className="truncate text-xs text-muted">
                        {experiences[0].title} · {experiences[0].period}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 py-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                    <GraduationIcon />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-text">
                      {profile.educationSummary.school}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {profile.educationSummary.degree} · Cum Laude (GPA 3.82)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="min-w-0 lg:col-span-7" delay={0.08}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">
              About Me
            </p>
            <h2 id="about-title" className="text-h2">
              {profile.aboutTitle}
            </h2>

            <div className="mt-6 space-y-4 text-justify text-base leading-relaxed text-muted md:text-lg">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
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

            <div className="mt-8">
              <ButtonLink href="/#services" variant="primary">
                Explore My Services <ArrowIcon />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* SERVICES */}
      <Section id="services" tone="alt" labelledBy="services-title">
        <SectionHeader
          id="services-title"
          label="Services"
          title="What I Bring to the Table"
          description="End-to-end web engineering combining responsive interfaces, dependable APIs, and well-structured databases."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-media border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:p-7 md:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0071e3] to-[#4f46e5] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex size-13 items-center justify-center rounded-[16px] bg-alt text-accent transition-colors duration-300 group-hover:bg-accent-solid group-hover:text-white">
                      <ServiceIcon name={s.title} />
                    </span>
                    <span className="text-xs font-semibold text-muted">{s.number}</span>
                  </div>
                  <h3 className="text-h3">{s.title}</h3>
                  <p className="mt-3 flex-1 text-justify text-sm leading-relaxed text-muted">{s.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {s.deliverables.map((d) => (
                      <li
                        key={d}
                        className="rounded-full bg-alt px-3 py-1 text-xs font-medium text-muted"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* SKILLS */}
      <Section id="skills" labelledBy="skills-title">
        <SectionHeader
          id="skills-title"
          label="Skills & Technologies"
          title="Tools I Work With"
          description="Languages, frameworks, databases, and workflow tools I use to build and ship reliable web software."
        />
        <ul className="grid gap-6 sm:grid-cols-2">
          {skills.map((g, i) => (
            <li key={g.category}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-media border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0071e3] to-[#4f46e5] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="flex items-start gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent-solid group-hover:text-white">
                      <SkillIcon name={g.category} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-h3">{g.category}</h3>
                      <p className="mt-0.5 text-sm text-muted">{g.summary}</p>
                    </div>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
                    {g.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-alt px-3.5 py-1.5 text-xs font-medium text-text transition-colors hover:border-accent hover:text-accent sm:px-4 sm:text-sm"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.18} className="mt-6">
          <div className="group relative overflow-hidden rounded-media border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0071e3] to-[#4f46e5] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="grid items-center gap-5 sm:gap-6 lg:grid-cols-12">
              <div className="flex items-start gap-3 lg:col-span-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent-solid group-hover:text-white">
                  <UsersIcon />
                </span>
                <div className="min-w-0">
                  <h3 className="text-h3">{softSkills.title}</h3>
                  <p className="mt-0.5 text-sm text-muted">{softSkills.summary}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2 border-t border-line pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                {softSkills.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-alt px-3.5 py-1.5 text-xs font-medium text-text transition-colors hover:border-accent hover:text-accent sm:px-4 sm:text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* EXPERIENCE & EDUCATION */}
      <Section id="experience" tone="alt" labelledBy="experience-title">
        <SectionHeader
          id="experience-title"
          label="Experience"
          title="Professional Journey"
          description="Hands-on software engineering across enterprise hospital systems, academic platforms, and developer mentoring."
        />

        {/* Timeline pohon kanan-kiri di desktop, satu kolom rapi di mobile/tablet */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-[7px] top-4 w-[2px] bg-gradient-to-b from-accent-solid via-line to-line/30 sm:left-[11px] lg:left-1/2 lg:-translate-x-1/2"
          />

          <ol className="space-y-6 sm:space-y-8 lg:space-y-10">
            {experiences.map((item, i) => {
              const isLeft = i % 2 === 0;
              const isCurrent = item.period.includes("Present");
              return (
                <li
                  key={`${item.org}-${item.period}`}
                  className="relative pl-7 sm:pl-9 lg:grid lg:grid-cols-2 lg:items-start lg:gap-16 lg:pl-0"
                >
                  {/* Node tengah pada batang pohon */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-6 z-10 flex size-4 items-center justify-center rounded-full border-2 sm:left-[4px] sm:top-7 lg:left-1/2 lg:top-8 lg:-translate-x-1/2 ${
                      isCurrent
                        ? "border-accent-solid bg-accent-solid shadow-[0_0_0_5px_var(--accent-soft)]"
                        : "border-accent-solid bg-bg"
                    }`}
                  >
                    {isCurrent && <span className="size-1.5 rounded-full bg-white" />}
                  </span>

                  {/* Cabang horizontal di desktop */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-[39px] hidden h-[2px] w-8 bg-line lg:block ${
                      isLeft ? "right-1/2" : "left-1/2"
                    }`}
                  />

                  {/* Penanda periode & status di sisi berlawanan (desktop) */}
                  <div
                    className={`hidden pt-6 lg:block ${
                      isLeft
                        ? "lg:col-start-2 lg:row-start-1 lg:text-left"
                        : "lg:col-start-1 lg:row-start-1 lg:text-right"
                    }`}
                  >
                    <div
                      className={`inline-flex flex-wrap items-center gap-2 ${
                        isLeft ? "justify-start" : "justify-end"
                      }`}
                    >
                      <span
                        className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                          isCurrent
                            ? "bg-accent-solid text-white"
                            : "bg-accent-soft text-accent"
                        }`}
                      >
                        {item.period}
                      </span>
                      {item.badge && (
                        <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-text">{item.org}</p>
                    {item.location && (
                      <p className="mt-0.5 text-xs text-muted">{item.location}</p>
                    )}
                  </div>

                  {/* Kartu pengalaman */}
                  <Reveal
                    delay={i * 0.06}
                    className={
                      isLeft
                        ? "lg:col-start-1 lg:row-start-1"
                        : "lg:col-start-2 lg:row-start-1"
                    }
                  >
                    <div className="group relative overflow-hidden rounded-media border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-6 md:p-7">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0071e3] to-[#4f46e5] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />

                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 lg:hidden">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            isCurrent
                              ? "bg-accent-solid text-white"
                              : "bg-accent-soft text-accent"
                          }`}
                        >
                          {item.period}
                        </span>
                        {item.badge && (
                          <span className="rounded-full border border-line bg-alt px-3 py-1 text-xs font-medium text-muted">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-h3">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium text-muted lg:hidden">
                        {item.org}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>
                      <p className="mt-3 text-justify text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>

                      {item.highlights && item.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2">
                          {item.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2.5 text-justify text-sm text-muted">
                              <span
                                aria-hidden="true"
                                className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-solid"
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.stack && item.stack.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                          {item.stack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-full bg-alt px-3 py-1 text-xs font-medium text-muted"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        {education.length > 0 && (
          <div className="mt-16">
            <h3 className="mb-5 flex items-center gap-2.5 text-lg font-bold tracking-tight">
              <GraduationIcon className="text-accent" />
              Education &amp; Training
            </h3>
            <ul className="grid gap-6 md:grid-cols-2">
              {education.map((edu, i) => (
                <li key={`${edu.org}-${edu.period}`}>
                  <Reveal delay={i * 0.08} className="h-full">
                    <div className="group relative flex h-full flex-col overflow-hidden rounded-media border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-6 md:p-7">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0071e3] to-[#4f46e5] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium text-muted">{edu.period}</span>
                        {edu.badge && (
                          <span className="rounded-full bg-accent-soft px-3 py-0.5 text-xs font-semibold text-accent">
                            {edu.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-3 text-lg font-bold tracking-tight">{edu.title}</p>
                      <p className="text-sm font-medium text-muted">
                        {edu.org}
                        {edu.location ? ` · ${edu.location}` : ""}
                      </p>
                      <p className="mt-3 flex-1 text-justify text-sm leading-relaxed text-muted">
                        {edu.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        )}

        {certificates.length > 0 && (
          <div id="certifications" className="mt-14 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h3 className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
                <AwardIcon className="text-accent" />
                Certifications
              </h3>
              <Link
                href="/certificates"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
              >
                View all {certificates.length} certificates <ArrowIcon />
              </Link>
            </div>
            <CertificateGallery items={featuredCertificates} />
          </div>
        )}
      </Section>

      {/* PORTFOLIO */}
      <Section id="portfolio" labelledBy="portfolio-title">
        <SectionHeader
          id="portfolio-title"
          label="Portfolio"
          title="Featured Projects"
          description="Selected web applications, enterprise systems, and API integrations built from interface to database."
        />
        <PortfolioSection projects={projects} />
      </Section>

      {/* CONTACT */}
      <Section id="contact" tone="alt" labelledBy="contact-title">
        <SectionHeader
          id="contact-title"
          label="Contact"
          title="Let's Work Together"
          description="Looking for a Web Developer or Software Engineer for your team or project? Send a message or reach out directly."
        />
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <Reveal className="flex h-full min-w-0 flex-col justify-between gap-4 lg:col-span-5">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-3.5 rounded-media border border-line bg-surface p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:gap-4 sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent transition-colors group-hover:bg-accent-solid group-hover:text-white sm:size-12">
                <SocialIcon name="Email" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-muted">Email</span>
                <span className="block truncate text-sm font-semibold sm:text-base">{profile.email}</span>
              </span>
              <ArrowIcon className="shrink-0 text-muted opacity-50 transition-all group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100" />
            </a>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-media border border-line bg-surface p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:gap-4 sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent transition-colors group-hover:bg-accent-solid group-hover:text-white sm:size-12">
                <SocialIcon name="WhatsApp" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-muted">WhatsApp</span>
                <span className="block truncate text-sm font-semibold sm:text-base">{profile.phone}</span>
              </span>
              <ArrowIcon className="shrink-0 text-muted opacity-50 transition-all group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100" />
            </a>

            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-media border border-line bg-surface p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:gap-4 sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent transition-colors group-hover:bg-accent-solid group-hover:text-white sm:size-12">
                <SocialIcon name="LinkedIn" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-muted">LinkedIn</span>
                <span className="block truncate text-sm font-semibold sm:text-base">yoga-adi-pratama-dev</span>
              </span>
              <ArrowIcon className="shrink-0 text-muted opacity-50 transition-all group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100" />
            </a>

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-media border border-line bg-surface p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:gap-4 sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent transition-colors group-hover:bg-accent-solid group-hover:text-white sm:size-12">
                <SocialIcon name="GitHub" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-muted">GitHub</span>
                <span className="block truncate text-sm font-semibold sm:text-base">github.com/Yogaaprtma</span>
              </span>
              <ArrowIcon className="shrink-0 text-muted opacity-50 transition-all group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100" />
            </a>

            <div className="rounded-media border border-line bg-surface p-4 text-sm text-muted shadow-card sm:p-5">
              <p className="inline-flex items-center gap-2 font-semibold text-text">
                <MapPinIcon className="shrink-0 text-accent" />
                {profile.location}
              </p>
              <p className="mt-1.5 leading-relaxed">
                Available for full-time software engineering roles and freelance web projects.
              </p>
            </div>
          </Reveal>

          <Reveal className="h-full min-w-0 lg:col-span-7" delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
