"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { contact, products } from "@/content";
import Reveal from "./Reveal";

const field =
  "peer w-full rounded-xl border border-line bg-white px-4 pb-2.5 pt-6 text-[17px] text-ink transition-colors focus:border-ink focus:outline-none focus:ring-4 focus:ring-ink/10";
const label =
  "pointer-events-none absolute left-4 top-4 text-[17px] text-mute transition-all duration-200 peer-focus:top-2 peer-focus:text-[12px] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[12px]";

function Field({ name, text, type = "text", required, autoComplete, inputMode }: {
  name: string; text: string; type?: string; required?: boolean; autoComplete?: string; inputMode?: "tel" | "numeric" | "email";
}) {
  return (
    <label className="relative block">
      <input name={name} type={type} placeholder=" " required={required} autoComplete={autoComplete} inputMode={inputMode} className={field} />
      <span className={label}>{text}{required ? "" : " (optional)"}</span>
    </label>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const g = (k: string) => String(d.get(k) ?? "").trim();
    const body = [`Name: ${g("name")}`, `Phone: ${g("phone")}`, `Email: ${g("email")}`, `Floors: ${g("floors")}`, `Lift type: ${g("type")}`, "", g("message")].join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Lift enquiry from ${g("name")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="bg-white py-24 sm:py-36">
      <div className="mx-auto grid max-w-[1200px] gap-14 px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <h2 className="serif text-[clamp(2.4rem,5vw,4.25rem)] text-ink">Let’s talk about your building</h2>
          <p className="mt-5 max-w-[42ch] text-[17px] leading-[1.7] text-ink-2">
            Share a few details and a representative will call you back with options and a quote.
          </p>
          <address className="mt-10 space-y-5 border-t border-ink/15 pt-6 text-[16px] not-italic">
            <div>
              <p className="text-[13px] text-mute">Call</p>
              {contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="block text-ink hover:underline">{p.label}</a>
              ))}
            </div>
            <div>
              <p className="text-[13px] text-mute">Email</p>
              <a href={`mailto:${contact.email}`} className="text-ink hover:underline">{contact.email}</a>
            </div>
            <div>
              <p className="text-[13px] text-mute">Visit</p>
              <p className="text-ink">{contact.address.join(", ")}</p>
            </div>
          </address>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="grid gap-3 rounded-[24px] bg-paper p-6 sm:grid-cols-2 sm:p-10">
            <Field name="name" text="Your name" required autoComplete="name" />
            <Field name="phone" text="Phone" type="tel" required autoComplete="tel" inputMode="tel" />
            <Field name="email" text="Email" type="email" autoComplete="email" inputMode="email" />
            <Field name="floors" text="Number of floors" inputMode="numeric" />
            <label className="relative block sm:col-span-2">
              <select name="type" defaultValue="" className={`${field} appearance-none`} aria-label="Type of lift">
                <option value="">Any type of lift</option>
                {products.map((p) => (
                  <option key={p.slug}>{p.name}</option>
                ))}
                <option>Live camera survey</option>
                <option>Modernisation of an existing lift</option>
                <option>Maintenance or AMC</option>
              </select>
              <span className="pointer-events-none absolute left-4 top-2 text-[12px] text-mute">Type of lift</span>
              <svg viewBox="0 0 12 8" className="pointer-events-none absolute right-4 top-1/2 h-2 w-3 -translate-y-1/2 stroke-mute" fill="none" strokeWidth="1.6" aria-hidden>
                <path d="M1 1.5 6 6.5l5-5" />
              </svg>
            </label>
            <label className="relative block sm:col-span-2">
              <textarea name="message" rows={4} placeholder=" " className={`${field} resize-y`} />
              <span className={label}>About your building (optional)</span>
            </label>
            <div className="mt-4 flex flex-col items-start gap-3 sm:col-span-2">
              <button type="submit" className="press rounded-full bg-signal px-9 py-3.5 text-[17px] font-medium text-white hover:bg-signal-dark">
                Send enquiry
              </button>
              <p className="text-[13px] text-mute">This opens your email app with your details filled in.</p>
            </div>
            <AnimatePresence>
              {sent && (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                  className="text-[15px] text-ink sm:col-span-2"
                >
                  Your email app is open with the enquiry ready to send. If it did not open, email {contact.email}.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>

      </div>
    </section>
  );
}
