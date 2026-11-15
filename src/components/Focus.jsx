import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { useScrollProgress } from "../lib/useScrollProgress.js";
import focus from "../content/focus.json";
import { getIcon } from "../lib/icons.js";
import { Eyebrow, MaskedWords } from "./ui/Reveal.jsx";

const TONES = [
  "from-forest-800 to-forest-900",
  "from-forest-700 to-forest-800",
  "from-[#3d5a2c] to-forest-800",
  "from-[#5c4a1f] to-forest-900",
];

// Cards pin one after another and the earlier ones shrink back into the stack.
function StackCard({ item, index, total, progress }) {
  const Icon = getIcon(item.icon);
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index) * 0.04]);
  const dim = useTransform(progress, [start, Math.min(start + 0.3, 1)], [0, index === total - 1 ? 0 : 0.35]);

  return (
    <div
      className="sticky top-0 flex h-[100svh] items-start justify-center px-4 sm:px-8"
      style={{ paddingTop: `calc(14vh + ${index * 26}px)` }}
    >
      <motion.article
        style={{ scale }}
        className={`relative w-full max-w-5xl origin-top overflow-hidden rounded-[2rem] border border-cream-50/10 bg-gradient-to-br ${TONES[index % TONES.length]} p-8 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.6)] sm:p-14`}
      >
        <motion.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} />
        <div className="relative grid gap-10 md:grid-cols-[auto_1fr] md:items-center">
          <div className="flex items-center gap-6 md:flex-col md:items-start">
            <span className="font-display text-7xl font-light text-gold-300/40 sm:text-8xl">0{index + 1}</span>
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gold-400/15 text-3xl text-gold-300">
              <Icon />
            </span>
          </div>
          <div>
            <h3 className="font-display text-3xl font-light text-cream-50 sm:text-5xl">{item.title}</h3>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream-100/80 sm:text-lg">{item.text}</p>
          </div>
        </div>
        <svg className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 text-cream-50/[0.04] animate-spin-slow" viewBox="0 0 100 100" aria-hidden>
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse key={i} cx="50" cy="50" rx="48" ry="12" fill="none" stroke="currentColor" strokeWidth="0.6" transform={`rotate(${i * 15} 50 50)`} />
          ))}
        </svg>
      </motion.article>
    </div>
  );
}

export default function Focus() {
  const ref = useRef(null);
  const scrollYProgress = useScrollProgress(ref, ["start start", "end end"]);

  return (
    <section id="focus" className="relative bg-forest-950 pt-24 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Eyebrow>{focus.eyebrow}</Eyebrow>
        <h2 className="font-display max-w-3xl text-balance text-4xl font-light leading-[1.08] text-cream-50 sm:text-6xl">
          <MaskedWords text={focus.title} />
        </h2>
      </div>
      <div ref={ref} className="relative mt-4">
        {focus.items.map((item, i) => (
          <StackCard key={item.title} item={item} index={i} total={focus.items.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
