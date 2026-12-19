"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

const settle = { type: "spring", bounce: 0, duration: 1.2 } as const;

/**
 * Full-bleed, dark and quiet on arrival. As you scroll, the photograph
 * pulls in from the edges and settles as a rounded card on the page.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const inset = useTransform(p, [0, 0.8], [0, 1]);
  const clip = useTransform(inset, (v) => `inset(${v * 7}vh ${v * 5}vw round ${v * 32}px)`);
  const imgScale = useTransform(p, [0, 0.8], [1.08, 1]);
  const textOpacity = useTransform(p, [0, 0.35], [1, 0]);
  const textY = useTransform(p, [0, 0.35], [0, -40]);

  return (
    <section id="top" ref={ref} className={reduce ? "relative bg-white" : "relative h-[190vh] bg-white"}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0 overflow-hidden bg-night" style={reduce ? undefined : { clipPath: clip }}>
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.12, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ ...settle, duration: 1.6 }}
          >
            <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: imgScale }}>
              <Image src="/img/hero-steel.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
            </motion.div>
          </motion.div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(10_17_28/0.3)_0%,rgb(10_17_28/0.78)_100%)]" />
        </motion.div>

        <motion.div
          className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white"
          style={reduce ? undefined : { opacity: textOpacity, y: textY }}
        >
          <motion.h1
            className="serif max-w-[14ch] text-[clamp(3rem,8.4vw,7.5rem)] font-medium"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...settle, delay: 0.35 }}
          >
            Lifts made for the way India builds
          </motion.h1>
          <motion.p
            className="mt-6 max-w-[44ch] text-[clamp(1.05rem,1.6vw,1.3rem)] leading-relaxed text-white/75"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...settle, delay: 0.55 }}
          >
            Passenger, home, hospital and goods lifts, designed, made and serviced by EISA in Noida.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap items-center justify-center gap-6"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...settle, delay: 0.75 }}
          >
            <a href="#lifts" className="press rounded-full bg-white px-7 py-3 text-[15px] font-medium text-ink hover:bg-white/90">
              Explore lifts
            </a>
            <a href="#contact" className="text-[15px] text-white underline-offset-4 hover:underline">
              Get a quote
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
