"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** A short rise into place, critically damped: no bounce for content that wasn't thrown. */
export default function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={reduce ? { duration: 0.3 } : { type: "spring", bounce: 0, duration: 0.9, delay }}
    >
      {children}
    </motion.div>
  );
}
