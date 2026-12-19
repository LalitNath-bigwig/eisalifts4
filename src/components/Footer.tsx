import Image from "next/image";
import { contact, products, services } from "@/content";

export default function Footer() {
  return (
    <footer className="bg-white text-[13px] leading-relaxed text-mute">
      <div className="mx-auto max-w-[1200px] border-t border-line px-6 py-14">
        <Image src="/logo-red.png" alt="EISA" width={900} height={182} className="h-5 w-auto" style={{ width: "auto" }} />
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          <nav aria-label="Lifts">
            <h2 className="font-semibold text-ink">Lifts</h2>
            <ul className="mt-2 space-y-1.5">
              {products.map((p) => (
                <li key={p.slug}><a href={`#lift-${p.slug}`} className="hover:text-ink hover:underline">{p.name}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-semibold text-ink">Services</h2>
            <ul className="mt-2 space-y-1.5">
              {services.map((s) => (
                <li key={s.title}>{s.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-ink">Corporate office</h2>
            <address className="mt-2 space-y-1.5 not-italic">
              <p>{contact.company}<br />{contact.address.join(", ")}</p>
              {contact.phones.map((p) => (
                <p key={p.href}><a href={p.href} className="hover:text-ink hover:underline">{p.label}</a></p>
              ))}
              <p>Fax {contact.fax}</p>
              <p><a href={`mailto:${contact.email}`} className="hover:text-ink hover:underline">{contact.email}</a></p>
            </address>
          </div>
        </div>
        <p className="mt-10 border-t border-line pt-5">© 2026 EISA Lifts Pvt. Ltd. All rights reserved. Photography from Unsplash.</p>
      </div>
    </footer>
  );
}
