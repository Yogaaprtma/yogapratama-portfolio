"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Nama muncul per baris dari balik mask. Baris terakhir memakai gradient aksen. */
export function HeroTitle({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion();
  return (
    <h1 className="text-hero">
      {lines.map((line, i) => (
        <span key={line} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span
            className={`block ${i === lines.length - 1 ? "text-gradient" : ""}`}
            initial={reduce ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.12, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/** Foto muncul setelah nama (opacity saja). */
export function HeroFade({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.45, ease }}
    >
      {children}
    </motion.div>
  );
}
