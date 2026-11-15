import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import site from "../content/site.json";
import { EASE, Eyebrow, MaskedWords, Reveal } from "./ui/Reveal.jsx";

export default function Involved() {
  const { involved } = site;
  return (
    <section id="involved" className="relative bg-cream-50 px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <Eyebrow tone="dark">{involved.eyebrow}</Eyebrow>
          <h2 className="font-display text-balance text-4xl font-light leading-[1.08] text-forest-950 sm:text-5xl">
            <MaskedWords text={involved.title} />
          </h2>
          <Reveal as="p" delay={0.1} className="mt-6 text-base leading-relaxed text-forest-800/70">
            {involved.intro}
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {involved.cards.map((c, i) => {
            const external = c.href?.startsWith("http");
            return (
              <motion.a
                key={c.title}
                href={c.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 50, rotate: 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
                whileHover={{ y: -10 }}
                className="group flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-forest-900 p-7 text-cream-50 shadow-[0_30px_60px_-30px_rgba(20,43,20,0.7)]"
              >
                <div>
                  <span className="font-display text-sm text-gold-300/60">0{i + 1}</span>
                  <h3 className="font-display mt-3 text-2xl font-light">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-100/70">{c.text}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-300">
                  {c.cta} <FaArrowRight size={12} className="transition-transform group-hover:translate-x-1.5" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
