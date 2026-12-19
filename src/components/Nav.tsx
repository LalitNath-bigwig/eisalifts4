"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { products } from "@/content";

type Item = { href: string; label: string; note?: string };
type Menu = { label: string; href: string; items?: Item[]; wide?: boolean };

const menus: Menu[] = [
  {
    label: "Lifts",
    href: "#lifts",
    wide: true,
    items: products.map((p) => ({ href: `#lift-${p.slug}`, label: p.name })),
  },
  {
    label: "Company",
    href: "#about",
    items: [
      { href: "#about", label: "About EISA", note: "Who we are and what we make" },
      { href: "#technology", label: "Technology", note: "Single-wire, VVVF and standby" },
      { href: "#quality", label: "Quality", note: "Materials and named suppliers" },
      { href: "#clients", label: "Clients", note: "Teams we work with" },
      { href: "#survey", label: "Camera survey", note: "Measure your site live with your phone" },
    ],
  },
  { label: "Contact", href: "#contact" },
];

const spring = { type: "spring", bounce: 0, duration: 0.4 } as const;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 10 6"
      className={`h-[6px] w-[10px] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden
    >
      <path d="M1 1l4 4 4-4" />
    </svg>
  );
}

/** Translucent bar: dark material over the hero, light material over the page. */
export default function Nav() {
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = document.getElementById("top");
    const onScroll = () => {
      const end = hero ? hero.offsetTop + hero.offsetHeight * 0.4 : 600;
      // Dark material over dark sections, light material everywhere else.
      const overDark = [...document.querySelectorAll<HTMLElement>("[data-nav-dark]")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 24 && r.bottom > 24;
      });
      setLight(window.scrollY > end && !overDark);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setMenu(null);
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  // Hover opens at once; leaving waits a beat so the pointer can cross the gap to the panel.
  const show = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setMenu(label);
  };
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenu(null), 140);
  };

  const dark = !light;
  const panel = dark
    ? "bg-[rgb(18_22_28/0.92)] text-white ring-1 ring-white/10"
    : "bg-[rgb(255_255_255/0.96)] text-ink ring-1 ring-ink/8 shadow-[0_18px_50px_-20px_rgb(14_26_43/0.35)]";
  const linkTone = dark ? "text-white/80 hover:text-white" : "text-ink/80 hover:text-ink";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        dark ? "glass bg-[rgb(13_15_18/0.72)] text-white" : "glass-light bg-[rgb(255_255_255/0.78)] text-ink shadow-[0_1px_0_rgb(0_0_0/0.06)]"
      } backdrop-blur-xl backdrop-saturate-150`}
    >
      <div className="mx-auto flex h-12 max-w-[1080px] items-center justify-between px-5">
        <a href="#top" aria-label="EISA Lifts, back to top" className="press">
          <Image
            src={dark ? "/logo-white.png" : "/logo-red.png"}
            alt="EISA"
            width={900}
            height={182}
            priority
            className="h-[18px] w-auto"
            style={{ width: "auto" }}
          />
        </a>

        <nav ref={navRef} aria-label="Main" className="hidden h-full items-center gap-8 md:flex">
          {menus.map((m) =>
            m.items ? (
              <div key={m.label} className="relative flex h-full items-center" onPointerEnter={() => show(m.label)} onPointerLeave={hide}>
                <button
                  type="button"
                  aria-expanded={menu === m.label}
                  aria-controls={`menu-${m.label}`}
                  onClick={() => (menu === m.label ? setMenu(null) : show(m.label))}
                  className={`flex items-center gap-1.5 text-[13px] transition-colors ${menu === m.label ? (dark ? "text-white" : "text-ink") : linkTone}`}
                >
                  {m.label}
                  <Chevron open={menu === m.label} />
                </button>

                <AnimatePresence>
                  {menu === m.label && (
                    <motion.div
                      id={`menu-${m.label}`}
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.15 } }}
                      transition={spring}
                      style={{ transformOrigin: "50% 0%" }}
                      className={`absolute left-1/2 top-full -translate-x-1/2 pt-2 ${m.wide ? "w-[520px]" : "w-[300px]"}`}
                    >
                      <div className={`rounded-2xl p-2 backdrop-blur-xl ${panel}`}>
                        <ul className={m.wide ? "grid grid-cols-2 gap-0.5" : "grid gap-0.5"}>
                          {m.items.map((it) => (
                            <li key={it.href}>
                              <a
                                href={it.href}
                                onClick={() => setMenu(null)}
                                className={`block rounded-xl px-3.5 py-2.5 transition-colors ${dark ? "hover:bg-white/8" : "hover:bg-paper"}`}
                              >
                                <span className="block text-[14px]">{it.label}</span>
                                {it.note && <span className={`mt-0.5 block text-[12px] ${dark ? "text-white/55" : "text-mute"}`}>{it.note}</span>}
                              </a>
                            </li>
                          ))}
                        </ul>
                        {m.wide && (
                          <a
                            href={m.href}
                            onClick={() => setMenu(null)}
                            className={`mt-1 block rounded-xl border-t px-3.5 pb-1.5 pt-3 text-[13px] ${dark ? "border-white/10 text-white/70 hover:text-white" : "border-line text-mute hover:text-ink"}`}
                          >
                            See the whole range
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <a key={m.label} href={m.href} className={`text-[13px] transition-colors ${linkTone}`}>
                {m.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="press rounded-full bg-signal px-4 py-1.5 text-[13px] font-medium text-white hover:bg-signal-dark">
            Get a quote
          </a>
          <button
            type="button"
            className="press grid h-9 w-9 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-2.5 w-4" aria-hidden>
              <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? "top-1 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? "top-1 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={spring}
            className="max-h-[calc(100dvh-3rem)] overflow-y-auto md:hidden"
          >
            <ul className="px-5 pb-6 pt-2">
              {menus.map((m) => (
                <li key={m.label} className={`border-b ${dark ? "border-white/10" : "border-line"}`}>
                  {m.items ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={mobileGroup === m.label}
                        onClick={() => setMobileGroup((g) => (g === m.label ? null : m.label))}
                        className="serif flex w-full items-center justify-between py-3 text-left text-[28px]"
                      >
                        {m.label}
                        <Chevron open={mobileGroup === m.label} />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileGroup === m.label && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={spring}
                            className="overflow-hidden"
                          >
                            {m.items.map((it) => (
                              <li key={it.href}>
                                <a
                                  href={it.href}
                                  onClick={() => setOpen(false)}
                                  className={`block py-2 text-[16px] ${dark ? "text-white/75" : "text-ink-2"}`}
                                >
                                  {it.label}
                                </a>
                              </li>
                            ))}
                            <li className="h-3" aria-hidden />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a href={m.href} onClick={() => setOpen(false)} className="serif block py-3 text-[28px]">
                      {m.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
