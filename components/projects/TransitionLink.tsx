"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ComponentProps, type MouseEvent } from "react";

/**
 * Link yang memakai View Transitions API bila tersedia (shared element lewat
 * view-transition-name). Jika tidak didukung atau reduced motion, navigasi biasa.
 */
export function TransitionLink({ href, onClick, ...props }: ComponentProps<typeof Link>) {
  const router = useRouter();
  const pathname = usePathname();
  const resolveRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    resolveRef.current?.();
    resolveRef.current = null;
  }, [pathname]);

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (typeof document === "undefined" || !("startViewTransition" in document)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    e.preventDefault();
    document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          resolveRef.current = resolve;
          router.push(href.toString());
          setTimeout(resolve, 1500); // pengaman bila navigasi lambat
        }),
    );
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
