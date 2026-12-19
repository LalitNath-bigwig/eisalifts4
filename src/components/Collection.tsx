"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { products } from "@/content";
import { DriftImage } from "./Media";
import Reveal from "./Reveal";

const n = products.length;
/** Share of the pinned scroll used for stacking; the rest holds the full stack before unpinning. */
const span = 0.9;
/** Scroll length per lift, in viewport heights. */
const perLift = 70;
const at = (i: number) => (i / (n - 1)) * span;
const spring = { type: "spring", bounce: 0, duration: 0.6 } as const;

function useDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desktop;
}

/** One photo in the deck: rises in over its own stretch of scroll, then sinks back as the next one covers it. */
function Card({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const p = products[i];
  const enter = i === 0 ? [0, 0] : [at(i - 1), at(i)];
  const leave = i === n - 1 ? [1, 1] : [at(i), at(i + 1)];
  const y = useTransform(progress, enter, i === 0 ? ["0%", "0%"] : ["160%", "0%"]);
  const scale = useTransform(progress, leave, [1, 0.94]);
  const shade = useTransform(progress, leave, [0, 0.35]);

  return (
    <motion.div
      className="absolute inset-x-0 top-0 h-[calc(100%-70px)] overflow-hidden rounded-[24px] shadow-[0_-8px_30px_-18px_rgb(14_26_43/0.28)]"
      style={{ y, scale, marginTop: i * 10, zIndex: i, transformOrigin: "50% 0%" }}
    >
      <Image src={p.image} alt={p.alt} fill sizes="55vw" className="object-cover" priority={i === 0} />
      <motion.div className="absolute inset-0 bg-ink" style={{ opacity: shade }} aria-hidden />
    </motion.div>
  );
}

function Pinned() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(n - 1, Math.max(0, Math.round((v / span) * (n - 1)))));
  });

  const current = products[active];

  return (
    <div ref={ref} className="relative" style={{ height: `calc(${n * perLift}vh + 100vh)` }}>
      {/* Anchors for the footer links: each lands where that lift is on top of the deck. */}
      {products.map((p, i) => (
        <span key={p.slug} id={`lift-${p.slug}`} className="absolute left-0 h-px w-px" style={{ top: `${at(i) * n * perLift}vh` }} aria-hidden />
      ))}

      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-[1fr_1.3fr] items-center gap-16 px-6 pt-12">
          <div>
            <h2 className="serif text-[clamp(2.6rem,4.4vw,4rem)] text-ink">Eight kinds of lift</h2>

            <ol className="mt-8 space-y-1">
              {products.map((p, i) => {
                const formed = i <= active;
                return (
                  <motion.li
                    key={p.slug}
                    initial={false}
                    animate={{ opacity: formed ? 1 : 0, x: formed ? 0 : -16 }}
                    transition={spring}
                    aria-hidden={!formed}
                    className={`serif text-[1.65rem] leading-[1.25] transition-colors duration-300 ${i === active ? "text-ink" : "text-mute"}`}
                  >
                    <span className="flex items-center gap-3">
                      <motion.span
                        initial={false}
                        animate={{ width: i === active ? 28 : 0 }}
                        transition={spring}
                        className="inline-block h-px bg-signal"
                        aria-hidden
                      />
                      {p.name}
                    </span>
                  </motion.li>
                );
              })}
            </ol>

            <div className="mt-8 min-h-[5.5rem] max-w-[44ch] border-t border-ink/15 pt-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={current.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
                  transition={spring}
                  className="text-[16px] leading-relaxed text-mute"
                  aria-live="polite"
                >
                  {current.text}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative h-[74vh]">
            {products.map((p, i) => (
              <Card key={p.slug} i={i} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Grid() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-24 sm:py-32">
      <Reveal>
        <h2 className="serif text-[clamp(2.4rem,5vw,4.25rem)] text-ink">Eight kinds of lift</h2>
      </Reveal>
      <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {products.map((p) => (
          <li key={p.slug} id={`lift-${p.slug}`} className="scroll-mt-20">
            <Reveal>
              <DriftImage src={p.image} alt={p.alt} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3] rounded-2xl" />
              <h3 className="serif mt-5 text-[1.6rem] text-ink">{p.name}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{p.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Pinned on desktop: the photo deck builds on the right while the list forms on the left. */
export default function Collection() {
  const desktop = useDesktop();
  const reduce = useReducedMotion();
  return (
    <section id="lifts" className="bg-paper">
      {desktop && !reduce ? <Pinned /> : <Grid />}
    </section>
  );
}
