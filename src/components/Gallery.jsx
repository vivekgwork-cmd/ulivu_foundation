import { useRef, useState } from "react";
import { AnimatePresence, motion, useTransform } from "framer-motion";
import { useScrollProgress } from "../lib/useScrollProgress.js";
import { HiX } from "react-icons/hi";
import gallery from "../content/gallery.json";
import { asset } from "../lib/asset.js";
import { Eyebrow, MaskedWords } from "./ui/Reveal.jsx";

// Three columns that scroll at different speeds against each other.
export default function Gallery() {
  const [active, setActive] = useState(null);
  const ref = useRef(null);
  const scrollYProgress = useScrollProgress(ref, ["start end", "end start"]);
  const speeds = [
    useTransform(scrollYProgress, [0, 1], [0, -120]),
    useTransform(scrollYProgress, [0, 1], [120, -220]),
    useTransform(scrollYProgress, [0, 1], [40, -60]),
  ];
  const cols = [[], [], []];
  gallery.photos.forEach((p, i) => cols[i % 3].push(p));

  return (
    <section id="gallery" ref={ref} className="relative overflow-hidden bg-cream-50 px-4 py-28 sm:px-8 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <Eyebrow tone="dark">{gallery.eyebrow}</Eyebrow>
        <h2 className="font-display max-w-3xl text-balance text-4xl font-light leading-[1.08] text-forest-950 sm:text-6xl">
          <MaskedWords text={gallery.title} />
        </h2>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {cols.map((col, ci) => (
            <motion.div key={ci} style={{ y: speeds[ci] }} className={`flex flex-col gap-4 sm:gap-6 ${ci === 2 ? "col-span-2 grid grid-cols-2 lg:col-span-1 lg:flex" : ""}`}>
              {col.map((p, i) => (
                <motion.figure
                  key={p.image + i}
                  initial={{ opacity: 0, clipPath: "inset(30% 0% 0% 0%)" }}
                  whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActive(p)}
                  className={`group relative cursor-zoom-in overflow-hidden rounded-[1.5rem] ${(ci + i) % 2 === 0 ? "aspect-[3/4]" : "aspect-square"}`}
                >
                  <img
                    src={asset(p.image)}
                    alt={p.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-sm font-medium text-cream-50 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {p.caption}
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-forest-950/95 p-6 backdrop-blur-md"
          >
            <button
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full bg-cream-50/10 text-cream-50"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <HiX size={22} />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl"
            >
              <img src={asset(active.image)} alt={active.caption} className="max-h-[78vh] w-full rounded-2xl object-contain" />
              <p className="mt-4 text-center text-sm text-cream-100/80">{active.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
