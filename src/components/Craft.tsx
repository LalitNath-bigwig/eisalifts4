import { RevealImage } from "./Media";
import Reveal from "./Reveal";

const materials = [
  { part: "Mild steel", source: "Tata, SAIL and Vizag" },
  { part: "Stainless steel", source: "Jindal Stainless" },
  { part: "Switchgear", source: "Siemens" },
  { part: "Safety components", source: "Our own plant, Noida" },
];

export default function Craft() {
  return (
    <section id="quality" className="bg-paper py-24 sm:py-36">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-24">
        <RevealImage
          src="/img/welding.jpg"
          alt="A welder at work, sparks flying from a steel frame"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[4/5] rounded-[24px]"
        />
        <div>
          <Reveal>
            <h2 className="serif text-[clamp(2.4rem,4.6vw,4rem)] text-ink">Built to last, from the steel up</h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.7] text-ink-2">
              We don’t build cheap lifts that keep breaking down. Every EISA lift starts with materials from
              suppliers we can name, and is made for heat, dust and unsteady power.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-10 border-b border-ink/15">
              {materials.map((m) => (
                <div key={m.part} className="flex items-baseline justify-between gap-6 border-t border-ink/15 py-4">
                  <dt className="text-[15px] text-mute">{m.part}</dt>
                  <dd className="text-right text-[16px] font-medium text-ink">{m.source}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
