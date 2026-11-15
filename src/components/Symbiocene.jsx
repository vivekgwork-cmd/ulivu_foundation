import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { useScrollProgress } from "../lib/useScrollProgress.js";
import site from "../content/site.json";
import { asset } from "../lib/asset.js";
import { Reveal } from "./ui/Reveal.jsx";

// A tall pinned section: the landscape window grows to fill the screen while the
// statement and the "shift" line trade places as you scroll.
export default function Symbiocene() {
  const { symbiocene } = site;
  const ref = useRef(null);
  const scrollYProgress = useScrollProgress(ref, ["start start", "end end"]);

  const clip = useTransform(
    scrollYProgress,
    [0, 0.45],
    ["inset(22% 30% 22% 30% round 999px)", "inset(0% 0% 0% 0% round 0px)"],
  );
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.4, 1]);
  const labelOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const statementOpacity = useTransform(scrollYProgress, [0.3, 0.42, 0.6, 0.68], [0, 1, 1, 0]);
  const statementY = useTransform(scrollYProgress, [0.3, 0.68], [60, -60]);
  const shiftOpacity = useTransform(scrollYProgress, [0.68, 0.78], [0, 1]);
  const shiftY = useTransform(scrollYProgress, [0.68, 1], [60, -20]);
  const shade = useTransform(scrollYProgress, [0.3, 0.5], [0.1, 0.65]);

  return (
    <section id="symbiocene" className="relative bg-forest-950">
      <div ref={ref} className="relative h-[320vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
            <motion.img
              src={asset(symbiocene.image)}
              alt="Ridgelines of the Western Ghats"
              className="h-full w-full object-cover"
              style={{ scale: imgScale }}
            />
            <motion.div className="absolute inset-0 bg-forest-950" style={{ opacity: shade }} />
          </motion.div>

          <motion.div style={{ opacity: labelOpacity }} className="absolute inset-0 grid place-items-center">
            <p className="font-display text-center text-6xl font-light italic text-cream-50 mix-blend-difference sm:text-8xl lg:text-[9rem]">
              {symbiocene.eyebrow}
            </p>
          </motion.div>

          <motion.div
            style={{ opacity: statementOpacity, y: statementY }}
            className="absolute inset-0 mx-auto flex max-w-5xl items-center px-4 sm:px-8"
          >
            <p className="font-display text-balance text-3xl font-light leading-snug text-cream-50 sm:text-5xl">
              {symbiocene.statement}
            </p>
          </motion.div>

          <motion.div
            style={{ opacity: shiftOpacity, y: shiftY }}
            className="absolute inset-0 mx-auto flex max-w-5xl items-center px-4 sm:px-8"
          >
            <p className="font-display text-balance text-4xl font-light italic leading-tight text-gold-300 sm:text-6xl">
              “{symbiocene.shift}”
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-8 sm:py-32">
        <Reveal as="p" className="text-pretty text-lg leading-relaxed text-cream-100/80 sm:text-xl">
          {symbiocene.body}
        </Reveal>
      </div>
    </section>
  );
}
