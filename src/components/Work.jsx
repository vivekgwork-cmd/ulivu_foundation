import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import work from "../content/work.json";
import { getIcon } from "../lib/icons.js";
import { EASE, Eyebrow, MaskedWords } from "./ui/Reveal.jsx";

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 2200, bounce: 0 });

  useEffect(() => {
    if (inView) mv.set(Number(value) || 0);
  }, [inView, value, mv]);

  useEffect(
    () =>
      spring.on("change", (v) => {
        if (ref.current) ref.current.textContent = Math.floor(v).toLocaleString("en-IN") + (suffix || "");
      }),
    [spring, suffix],
  );

  return <span ref={ref}>0</span>;
}

function ProgramRow({ program, index }) {
  const Icon = getIcon(program.icon);
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="group relative grid gap-4 border-t border-cream-50/10 py-10 md:grid-cols-[90px_1fr_1.2fr] md:gap-10 md:py-12"
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold-400 transition-transform duration-700 ease-out group-hover:scale-x-100" />
      <span className="font-display text-xl font-light text-gold-300/60">0{index + 1}</span>
      <div className="flex items-start gap-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cream-50/5 text-xl text-gold-300 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-gold-400 group-hover:text-forest-950">
          <Icon />
        </span>
        <h3 className="font-display text-2xl font-light text-cream-50 transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
          {program.title}
        </h3>
      </div>
      <p className="text-[15px] leading-relaxed text-cream-100/65 transition-colors group-hover:text-cream-100/90">{program.text}</p>
    </motion.article>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative bg-forest-950 px-4 py-28 sm:px-8 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-y-12 rounded-[2rem] border border-cream-50/10 bg-cream-50/[0.03] px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {work.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-display text-4xl font-light text-gold-300 sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mx-auto mt-3 max-w-[20ch] text-xs leading-snug text-cream-100/60 sm:text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-28">
          <Eyebrow>{work.eyebrow}</Eyebrow>
          <h2 className="font-display max-w-3xl text-balance text-4xl font-light leading-[1.08] text-cream-50 sm:text-6xl">
            <MaskedWords text={work.title} />
          </h2>
        </div>

        <div className="mt-14 border-b border-cream-50/10">
          {work.programs.map((p, i) => (
            <ProgramRow key={p.title} program={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
