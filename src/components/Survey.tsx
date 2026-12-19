"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import Reveal from "./Reveal";

const steps = [
  {
    title: "Show us the space",
    text: "Slowly film the shaft, pit or stairwell where the lift will go.",
  },
  {
    title: "We analyse the video",
    text: "It finds the opening, the walls and the floor levels as you film.",
  },
  {
    title: "Get the details live",
    text: "Measurements, the lift types that fit and what the site needs, on your screen.",
  },
];

/** Illustrative readout only: real values come from the survey. */
const readout = [
  { label: "Opening width", value: "1,100 mm" },
  { label: "Opening height", value: "2,100 mm" },
  { label: "Shaft depth", value: "1,750 mm" },
  { label: "Pit depth", value: "1,400 mm" },
  { label: "Fits", value: "Passenger, MRL" },
];

const spring = { type: "spring", bounce: 0, duration: 0.8 } as const;

function PhoneView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  const on = inView || !!reduce;
  const t = (d: number) => (reduce ? { duration: 0 } : { ...spring, delay: d });

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[420px] sm:max-w-[540px] lg:mr-0">
      {/* Phone */}
      <div className="relative mx-auto aspect-[9/17] w-[78%] rounded-[40px] bg-ink p-[9px] shadow-[0_40px_80px_-40px_rgb(14_26_43/0.55)] sm:mx-0 sm:w-[300px] lg:h-[min(600px,calc(100svh-190px))] lg:w-auto">
        <div className="relative h-full w-full overflow-hidden rounded-[31px] bg-night">
          <Image
            src="/img/open-car.jpg"
            alt="A phone camera pointed at an open lift doorway, with measurement lines drawn over it"
            fill
            sizes="300px"
            className="object-cover"
          />

          {/* Camera chrome */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-4 text-[11px] font-medium text-white">
            <span className="flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
              Live
            </span>
            <span className="rounded-full bg-black/45 px-2.5 py-1 backdrop-blur">Camera survey</span>
          </div>

          {/* Scan line, only while motion is allowed */}
          {!reduce && on && (
            <motion.div
              className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-white/25 to-transparent"
              initial={{ top: "-10%" }}
              animate={{ top: ["-10%", "100%"] }}
              transition={{ duration: 2.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 }}
              aria-hidden
            />
          )}

          {/* Detected opening with dimension lines */}
          <svg viewBox="0 0 100 190" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            <motion.rect
              x="22"
              y="16"
              width="56"
              height="140"
              fill="rgb(192 20 31 / 0.08)"
              stroke="white"
              strokeWidth="0.6"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={on ? { pathLength: 1, opacity: 1 } : {}}
              transition={t(0.3)}
            />
            <motion.g initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={t(1.1)}>
              <line x1="22" y1="164" x2="78" y2="164" stroke="white" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
              <line x1="22" y1="161" x2="22" y2="167" stroke="white" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
              <line x1="78" y1="161" x2="78" y2="167" stroke="white" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
              <line x1="86" y1="16" x2="86" y2="156" stroke="white" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
              <line x1="83" y1="16" x2="89" y2="16" stroke="white" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
              <line x1="83" y1="156" x2="89" y2="156" stroke="white" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
            </motion.g>
          </svg>
          <motion.span
            className="absolute bottom-[10%] left-1/2 -translate-x-1/2 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-ink"
            initial={{ opacity: 0, y: 6 }}
            animate={on ? { opacity: 1, y: 0 } : {}}
            transition={t(1.3)}
          >
            1,100 mm
          </motion.span>
          <motion.span
            className="absolute right-[3%] top-[44%] rounded-md bg-white px-1.5 py-0.5 text-[11px] font-semibold text-ink [writing-mode:vertical-rl]"
            initial={{ opacity: 0, x: 6 }}
            animate={on ? { opacity: 1, x: 0 } : {}}
            transition={t(1.45)}
          >
            2,100 mm
          </motion.span>
        </div>
      </div>

      {/* Live readout */}
      <motion.div
        className="relative -mt-4 ml-auto w-[230px] rounded-2xl bg-white/90 p-4 shadow-[0_24px_60px_-24px_rgb(14_26_43/0.45)] ring-1 ring-ink/5 backdrop-blur-xl sm:absolute sm:bottom-12 sm:right-0 sm:mt-0"
        initial={{ opacity: 0, y: 16 }}
        animate={on ? { opacity: 1, y: 0 } : {}}
        transition={t(0.9)}
      >
        <p className="flex items-center justify-between text-[12px] text-mute">
          Example reading
          <span className="flex items-center gap-1 text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
            Live
          </span>
        </p>
        <dl className="mt-2">
          {readout.map((r, i) => (
            <motion.div
              key={r.label}
              className="flex items-baseline justify-between gap-3 border-t border-line py-1.5 text-[13px]"
              initial={{ opacity: 0 }}
              animate={on ? { opacity: 1 } : {}}
              transition={t(1.2 + i * 0.25)}
            >
              <dt className="text-mute">{r.label}</dt>
              <dd className="font-medium text-ink">{r.value}</dd>
            </motion.div>
          ))}
        </dl>
      </motion.div>
    </div>
  );
}

export default function Survey() {
  const pickSurvey = () => {
    const select = document.querySelector<HTMLSelectElement>('#contact select[name="type"]');
    if (select) select.value = "Live camera survey";
  };

  return (
    <section id="survey" className="flex items-center overflow-hidden bg-paper py-20 sm:py-28 lg:min-h-[100svh] lg:py-14">
      <div className="mx-auto grid w-full max-w-8xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-16">
        <div>
          <Reveal>
            <h2 className="serif max-w-[22ch] text-[clamp(2.3rem,3.6vw,3.4rem)] text-ink">Measure your site with your phone camera</h2>
            <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.65] text-ink-2">
              Show us the space where the lift will go. We analyse the video and send back the measurements and
              installation details live, before anyone visits your site.
            </p>
          </Reveal>

          <ol className="mt-7 border-b border-ink/15">
            {steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.08} className="grid grid-cols-[2.25rem_1fr] gap-2 border-t border-ink/15 py-3.5">
                  <span className="serif text-[1.5rem] leading-none text-signal" aria-hidden>{i + 1}</span>
                  <div>
                    <h3 className="text-[16px] font-medium text-ink">{s.title}</h3>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-mute">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={0.2} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#contact"
              onClick={pickSurvey}
              className="press rounded-full bg-signal px-7 py-3 text-[16px] font-medium text-white hover:bg-signal-dark"
            >
              Book a camera survey
            </a>
            <p className="text-[14px] text-mute">Works on any phone with a camera.</p>
          </Reveal>
        </div>

        <PhoneView />
      </div>
    </section>
  );
}
