import Reveal from "./Reveal";

const facts = [
  { value: "80%", text: "less wiring in the car and shaft, thanks to our single-wire serial system." },
  { value: "≈ 1", text: "power factor from a dedicated VVVF drive, so the lift wastes less energy." },
  { value: "IS + EN81", text: "the standards every safety part from our own plant is built to." },
];

export default function Intro() {
  return (
    <section id="about" className="bg-white py-24 sm:py-36">
      <div className="mx-auto max-w-[1080px] px-6">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <Reveal>
            <h2 className="serif text-[clamp(2.2rem,4.6vw,4rem)] text-ink">
              We make the parts that keep a lift safe, in our own plant in Noida.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:pt-3">
            <p className="text-[17px] leading-[1.7] text-ink-2">
              EISA designs, builds and services lifts for homes, offices, hospitals and factories across India.
              Brakes, governors and door locks come off our own line, steel comes from named mills, and one team
              stays with your building from survey to service.
            </p>
            <a href="#technology" className="mt-6 inline-block text-[15px] font-medium text-ink underline decoration-line underline-offset-[6px] hover:decoration-ink">
              How our lifts work
            </a>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {facts.map((f, i) => (
            <li key={f.value}>
              <Reveal delay={i * 0.08} className="border-t border-ink/15 pt-6">
                <p className="serif text-[clamp(2.4rem,4vw,3.25rem)] text-ink">{f.value}</p>
                <p className="mt-3 max-w-[30ch] text-[15px] leading-relaxed text-mute">{f.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
