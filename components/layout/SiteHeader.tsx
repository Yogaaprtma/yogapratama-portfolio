"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { buttonClass } from "@/components/ui/Button";

const navItems = [
  { id: "home", href: "/#home", label: "Home" },
  { id: "about", href: "/#about", label: "About" },
  { id: "services", href: "/#services", label: "Services" },
  { id: "skills", href: "/#skills", label: "Skills" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "portfolio", href: "/#portfolio", label: "Portfolio" },
  { id: "contact", href: "/#contact", label: "Contact" },
] as const;

type NavId = (typeof navItems)[number]["id"];

function routeToNav(pathname: string): NavId {
  if (pathname.startsWith("/projects")) return "portfolio";
  if (pathname.startsWith("/certificates")) return "experience";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/contact")) return "contact";
  return "home";
}

export function SiteHeader({ showCv }: { showCv: boolean }) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollActive, setScrollActive] = useState<NavId>("home");
  const activeId: NavId = pathname === "/" ? scrollActive : routeToNav(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy aktif saat di halaman beranda (/).
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const updateActive = () => {
      const marker = window.scrollY + 140;
      let current: NavId = "home";
      for (const el of sections) {
        if (el.offsetTop <= marker) {
          current = el.id as NavId;
        }
      }
      setScrollActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [pathname]);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }
  function closeMenu() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const linkClass = (id: NavId) =>
    `relative inline-flex min-h-11 items-center px-1 text-sm font-medium transition-colors duration-200 after:absolute after:bottom-2 after:left-0 after:h-[2px] after:rounded-full after:bg-accent-solid after:transition-all after:duration-300 ${
      activeId === id
        ? "text-text after:w-full"
        : "text-muted after:w-0 hover:text-text hover:after:w-full"
    }`;

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ${
        scrolled ? "border-line bg-bg/85" : "border-transparent bg-bg/70"
      }`}
    >
      <div className="mx-auto flex h-[70px] w-full max-w-[1200px] items-center justify-between gap-6 px-5 md:px-8 lg:px-12">
        <Link href="/#home" className="shrink-0 text-xl font-bold tracking-tight">
          Yoga<span className="text-accent">Pratama</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navItems.map((l) => (
            <Link
              key={l.id}
              href={l.href}
              aria-current={activeId === l.id ? "page" : undefined}
              className={linkClass(l.id)}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link href="/#contact" className={`${buttonClass("accent")} !px-5 !py-2 text-sm`}>
            Let&apos;s Talk
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface"
          >
            <span className="sr-only">Open menu</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => {
          setOpen(false);
          toggleRef.current?.focus();
        }}
        className="menu-dialog m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-bg p-0 text-text"
      >
        <div className="flex h-16 items-center justify-between px-5 md:px-8">
          <span className="text-lg font-bold tracking-tight">
            Yoga<span className="text-accent">Pratama</span>
          </span>
          <button
            type="button"
            onClick={closeMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface"
          >
            <span className="sr-only">Close menu</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col px-5 pb-10 pt-2 md:px-8">
          {navItems.map((l) => (
            <Link
              key={l.id}
              href={l.href}
              onClick={closeMenu}
              aria-current={activeId === l.id ? "page" : undefined}
              className={`flex min-h-12 items-center border-b border-line text-xl font-bold tracking-tight sm:min-h-14 sm:text-2xl ${
                activeId === l.id ? "text-accent" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/#contact" onClick={closeMenu} className={buttonClass("accent")}>
              Let&apos;s Talk
            </Link>
            {showCv && (
              <a
                href="/Yoga%20Adi%20Pratama-resume.pdf"
                download="Yoga Adi Pratama-resume.pdf"
                onClick={closeMenu}
                className={buttonClass("secondary")}
              >
                Download CV
              </a>
            )}
          </div>
        </nav>
      </dialog>
    </header>
  );
}
