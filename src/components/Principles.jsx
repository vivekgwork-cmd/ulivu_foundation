import { useLayoutEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { useScrollProgress } from "../lib/useScrollProgress.js";
import principles from "../content/principles.json";
import { asset, initials } from "../lib/asset.js";
import { Eyebrow, MaskedWords } from "./ui/Reveal.jsx";

function PrincipleCard({ item, index, progress }) {
  // each portrait drifts inside its frame at a slightly different rate
  const imgX = useTransform(progress, [0, 1], [`${-8 - (index % 3) * 4}%`, `${8 + (index % 3) * 4}%`]);
  const lift = index % 2 === 0 ? "md:mt-0" : "md:mt-24";

  return (
    <article className={`group relative w-[82vw] shrink-0 sm:w-[420px] ${lift}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-forest-800">
        {item.image ? (
          <motion.img
            src={asset(item.image)}
            alt={item.name}
            loading="lazy"
            style={{ x: imgX, scale: 1.25 }}
            className="h-full w-full object-cover grayscale-[70%] sepia-[25%] transition duration-700 group-hover:grayscale-0 group-hover:sepia-0"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-forest-700 to-forest-900">
            <span className="font-display text-8xl font-light text-gold-300/70">{initials(item.name)}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300/80">{item.years}</p>
          <h3 className="font-display mt-1 text-3xl font-light text-cream-50">{item.name}</h3>
        </div>
      </div>
      <blockquote className="mt-6 pr-4">
        <p className={`font-display text-pretty text-xl font-light leading-snug text-cream-100/90 ${item.isQuote ? "italic" : ""}`}>
          {item.isQuote ? `“${item.quote}”` : item.quote}
        </p>
        {item.credit && <p className="mt-4 text-[10px] text-cream-100/35">Image: {item.credit}</p>}
      </blockquote>
    </article>
  );
}

// Vertical scroll is converted into horizontal travel across the track.
export default function Principles() {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);
  const scrollYProgress = useScrollProgress(ref, ["start start", "end end"]);
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section id="principles" className="relative bg-forest-900">
      <div ref={ref} className="relative" style={{ height: `calc(100svh + ${distance}px)` }}>
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
          <p className="font-display text-outline pointer-events-none absolute -bottom-10 left-0 select-none whitespace-nowrap text-[22vw] font-light leading-none opacity-60">
            Principles
          </p>

          <motion.div ref={trackRef} style={{ x }} className="relative flex items-start gap-8 px-4 will-change-transform sm:gap-12 sm:px-8 lg:px-16">
            <div className="w-[82vw] shrink-0 self-center sm:w-[440px]">
              <Eyebrow>{principles.eyebrow}</Eyebrow>
              <h2 className="font-display text-balance text-5xl font-light leading-[1.05] text-cream-50 sm:text-7xl">
                <MaskedWords text={principles.title} />
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-cream-100/65">
                Thinkers, traditions and teachers whose ideas shape how we work. Keep scrolling →
              </p>
            </div>
            {principles.items.map((item, i) => (
              <PrincipleCard key={item.name} item={item} index={i} progress={scrollYProgress} />
            ))}
            <div className="w-[10vw] shrink-0" />
          </motion.div>

          <div className="absolute inset-x-4 bottom-8 h-px bg-cream-50/10 sm:inset-x-16">
            <motion.div className="h-px bg-gold-400" style={{ width: bar }} />
          </div>
        </div>
      </div>
    </section>
  );
}
