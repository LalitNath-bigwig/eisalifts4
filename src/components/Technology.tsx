import { DriftImage } from "./Media";
import Reveal from "./Reveal";

const items = [
  {
    title: "Safety parts made in-house",
    text: "Every safety-critical component is made in our plant to IS specifications and, where asked, EN81. That is why RITES Limited and the Nuclear Power Corporation work with us.",
  },
  {
    title: "Single-wire serial system",
    text: "Cuts the lift's wiring and connections by up to 80%, which means fewer faults and faster troubleshooting. We export this system worldwide.",
  },
  {
    title: "Standby mode",
    text: "When the lift is idle, car lighting, ventilation and indicators switch off, and the controller sleeps until the next call.",
  },
  {
    title: "VVVF drive",
    text: "A dedicated variable-voltage, variable-frequency drive saves energy, runs with a power factor close to 1 and stops the car smoothly at every floor.",
  },
];

export default function Technology() {
  return (
    <section id="technology" className="bg-white py-24 sm:py-36">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <h2 className="serif text-[clamp(2.4rem,5vw,4.25rem)] text-ink">Quiet engineering inside every car</h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-[17px] leading-relaxed text-mute">
            The parts you never see decide how a lift rides, how often it stops working and how much power it draws.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <DriftImage
            src="/img/gold-hall.jpg"
            alt="A row of lift doors in a warmly lit marble hall"
            sizes="(min-width: 1200px) 1152px, 100vw"
            className="aspect-[4/3] rounded-[24px] sm:aspect-[21/9]"
          />
        </Reveal>

        <ul className="mx-auto mt-16 grid max-w-[1080px] gap-x-16 gap-y-12 md:grid-cols-2">
          {items.map((t, i) => (
            <li key={t.title}>
              <Reveal delay={(i % 2) * 0.08} className="border-t border-ink/15 pt-6">
                <h3 className="serif text-[1.9rem] text-ink">{t.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.7] text-mute">{t.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
