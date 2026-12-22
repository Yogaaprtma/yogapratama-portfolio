import Image from "next/image";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowIcon, DownloadIcon, MapPinIcon, SocialIcon } from "@/components/ui/Icons";
import { profile, socials } from "@/content/profile";
import { CV_FILENAME, CV_URL, hasCv, hasPhoto } from "@/lib/assets";
import { HeroFade, HeroTitle } from "./HeroMotion";

export function Hero() {
  const photo = hasPhoto();
  const cv = hasCv();
  const [first, ...rest] = profile.name.split(" ");
  const lines = [`${first} ${rest[0]}`, rest.slice(1).join(" ")];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-bg via-bg to-alt pb-[72px] pt-10 lg:flex lg:min-h-[calc(100dvh-64px)] lg:items-center lg:pb-[96px] lg:pt-14"
    >
      <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />

      <Container className="relative grid items-center gap-7 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0">
        <div className="min-w-0 lg:col-span-7 lg:self-end">
          <p className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-accent shadow-card sm:mb-6 sm:gap-2.5 sm:px-4 sm:text-sm">
            <span aria-hidden="true" className="size-2 shrink-0 animate-pulse-dot rounded-full bg-accent-solid" />
            <span className="truncate">{profile.availability}</span>
          </p>

          <HeroTitle lines={lines} />
        </div>

        <HeroFade className="min-w-0 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center">
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[40px] bg-accent-soft blur-2xl opacity-70"
            />
            <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface p-2.5 shadow-lift sm:rounded-[32px] sm:p-3">
              <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-alt sm:rounded-[24px]">
                {photo ? (
                  <Image
                    src="/yoga.png"
                    alt={`Portrait of ${profile.name}`}
                    width={470}
                    height={470}
                    priority
                    sizes="(min-width: 1024px) 366px, 85vw"
                    className="size-full object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex size-full items-center justify-center text-7xl font-bold tracking-tighter text-gradient"
                  >
                    YA
                  </div>
                )}
              </div>

              <div className="px-1.5 pb-1 pt-3.5 sm:px-2 sm:pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPinIcon className="shrink-0 text-accent" />
                    {profile.location}
                  </span>
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent sm:text-xs">
                    {profile.cardBadge}
                  </span>
                </div>

                <dl className="mt-3 grid grid-cols-3 divide-x divide-line border-t border-line pt-3 text-center">
                  {profile.stats.map((s) => (
                    <div key={s.label} className="flex flex-col-reverse px-1">
                      <dt className="mt-0.5 text-[10px] leading-tight text-muted sm:text-[11px]">
                        {s.label}
                      </dt>
                      <dd className="text-base font-bold tracking-tight text-text sm:text-lg">
                        {s.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </HeroFade>

        <div className="min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start">
          <p className="max-w-[58ch] text-justify text-base leading-relaxed text-muted sm:text-lg lg:mt-5">
            {profile.intro}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2" aria-label="Roles and focus">
            {profile.roleChips.map((c) => (
              <li
                key={c}
                className="whitespace-nowrap rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-medium tracking-tight text-muted transition-colors hover:border-accent hover:text-text sm:px-4 sm:py-1.5 sm:text-sm sm:tracking-normal"
              >
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center">
            {cv && (
              <a
                href={CV_URL}
                download={CV_FILENAME}
                className={`${buttonClass("primary")} !px-4 text-sm sm:!px-7 sm:text-base`}
              >
                <DownloadIcon /> Download CV
              </a>
            )}
            <ButtonLink
              href="/#contact"
              variant={cv ? "secondary" : "primary"}
              className="!px-4 text-sm sm:!px-7 sm:text-base"
            >
              Get in Touch <ArrowIcon />
            </ButtonLink>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2 sm:mt-8" aria-label="Social links">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-line bg-surface text-muted shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-text hover:bg-text hover:text-bg"
                >
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
