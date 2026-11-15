import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";
import site from "../content/site.json";
import { EASE, Eyebrow, MaskedWords, Reveal } from "./ui/Reveal.jsx";

export default function Contact() {
  const { contact } = site;
  const wa = contact.whatsapp.replace(/\D/g, "");
  const items = [
    { icon: FaWhatsapp, label: "WhatsApp", value: contact.whatsapp, href: `https://wa.me/${wa}` },
    { icon: FaInstagram, label: "Instagram", value: `@${contact.instagram}`, href: `https://www.instagram.com/${contact.instagram}/` },
    { icon: FaMapMarkerAlt, label: "Location", value: contact.location, href: null },
  ];

  return (
    <section id="contact" className="relative bg-cream-50 px-4 pb-32 pt-16 sm:px-8 sm:pb-40">
      <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-cream-100 px-6 py-16 text-center sm:px-14 sm:py-20">
        <Eyebrow tone="dark" className="justify-center">{contact.eyebrow}</Eyebrow>
        <h2 className="font-display text-balance text-4xl font-light leading-[1.08] text-forest-950 sm:text-6xl">
          <MaskedWords text={contact.title} />
        </h2>
        <Reveal as="p" delay={0.1} className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-forest-800/70">
          {contact.intro}
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {items.map((c, i) => {
            const Tag = c.href ? motion.a : motion.div;
            return (
              <Tag
                key={c.label}
                {...(c.href ? { href: c.href, target: "_blank", rel: "noopener noreferrer" } : {})}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
                whileHover={c.href ? { y: -6 } : undefined}
                className="flex flex-col items-center gap-3 rounded-2xl bg-white p-7 shadow-[0_20px_45px_-25px_rgba(20,43,20,0.35)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-forest-900 text-lg text-cream-50">
                  <c.icon />
                </span>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest-700/60">{c.label}</p>
                <p className="font-semibold text-forest-900">{c.value}</p>
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
