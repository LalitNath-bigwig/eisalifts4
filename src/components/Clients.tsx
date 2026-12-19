import Image from "next/image";
import { clients } from "@/content";
import Reveal from "./Reveal";

export default function Clients() {
  return (
    <section id="clients" className="border-t border-line bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal>
          <h2 className="text-center text-[15px] text-mute">Trusted by teams across India</h2>
        </Reveal>
        <ul className="mt-12 grid grid-cols-3 items-center gap-x-8 gap-y-10 sm:grid-cols-6">
          {clients.map((c) => (
            <li key={c.logo} className="flex justify-center">
              <Image
                src={c.logo}
                alt={c.name}
                width={160}
                height={64}
                style={{ width: "auto" }}
                className="h-9 w-auto max-w-full object-contain sm:h-11 sm:max-w-[130px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
