import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowUpIcon, SocialIcon } from "@/components/ui/Icons";
import { profile, services, socials } from "@/content/profile";

const quickLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#portfolio", label: "Portfolio" },
];

export function Footer() {
  const whatsapp = socials.find((s) => s.label === "WhatsApp")!.href;

  return (
    <footer className="relative overflow-hidden border-t border-footer-line bg-footer-bg text-footer-text">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-solid/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-44 w-[min(85vw,620px)] -translate-x-1/2 rounded-full bg-accent-solid/12 blur-3xl"
      />

      <Container className="relative pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 border-b border-footer-line pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/#home"
              className="inline-block text-xl font-bold tracking-tight text-footer-text"
            >
              Yoga<span className="text-footer-accent">Pratama</span>
            </Link>
            <p className="mt-4 max-w-sm text-justify text-sm leading-7 text-footer-muted">
              A Web Developer &amp; Software Engineer focused on building clean, scalable, and
              reliable web applications from interface to database.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Social links">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    {...(s.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-footer-line bg-footer-surface text-footer-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-solid hover:bg-accent-solid hover:text-white"
                  >
                    <SocialIcon name={s.label} width={18} height={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Quick links" className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-footer-muted">
              Quick Links
            </p>
            <ul className="mt-5 space-y-3.5 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-footer-text/80 transition-colors hover:text-footer-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-footer-muted">
              Services
            </p>
            <ul className="mt-5 space-y-3.5 text-sm">
              {services.map((s) => (
                <li key={s.title}>
                  <Link
                    href="/#services"
                    className="text-footer-text/80 transition-colors hover:text-footer-accent"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-footer-muted">
              Contact
            </p>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-footer-text/80 transition-colors hover:text-footer-accent"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-footer-text/80 transition-colors hover:text-footer-accent"
                >
                  {profile.phone}
                </a>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-footer-text/80 transition-colors hover:text-footer-accent"
                >
                  {profile.location}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-7 text-sm text-footer-muted">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a
            href="#main"
            aria-label="Back to top"
            title="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-control bg-accent-solid text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
          >
            <ArrowUpIcon width={18} height={18} />
          </a>
        </div>
      </Container>
    </footer>
  );
}
