import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useScrollProgress } from "../lib/useScrollProgress.js";
import { HiArrowDown } from "react-icons/hi";
import site from "../content/site.json";
import { asset } from "../lib/asset.js";
import { EASE } from "./ui/Reveal.jsx";

// Hand-drawn fern/leaf silhouettes that sit in the foreground and move faster
// than everything behind them, which is what sells the depth.
function Fronds({ className, flip }) {
  return (
    <svg viewBox="0 0 400 600" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <g fill="currentColor">
        <path d="M60 600 C80 420 140 260 260 80 C200 260 150 420 120 600Z" />
        {Array.from({ length: 11 }).map((_, i) => {
          const t = i / 11;
          const x = 120 - t * -120 + t * 20;
          const y = 560 - t * 470;
          const len = 120 - t * 70;
          return (
            <g key={i}>
              <path d={`M${x} ${y} q ${len * 0.9} ${-len * 0.25} ${len * 1.25} ${-len * 0.7} q ${-len * 0.6} ${len * 0.05} ${-len * 1.25} ${len * 0.62}Z`} />
              <path d={`M${x - 8} ${y + 4} q ${-len * 0.8} ${-len * 0.1} ${-len * 1.05} ${-len * 0.55} q ${len * 0.55} ${len * 0.02} ${len * 1.05} ${len * 0.5}Z`} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { hero, tagline } = site;
  const scrollYProgress = useScrollProgress(ref, ["start start", "end start"]);

  // scroll-driven layers: each moves at a different rate
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.12, 1.35]);
  const wordX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const mistY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const frondY = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "55%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const shade = useTransform(scrollYProgress, [0, 1], [0.35, 0.95]);

  // pointer-driven drift on top of the scroll parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 });
  const sy = useSpring(my, { stiffness: 50, damping: 18 });
  const bgPX = useTransform(sx, (v) => v * -14);
  const bgPY = useTransform(sy, (v) => v * -10);
  const frPX = useTransform(sx, (v) => v * 34);
  const frPY = useTransform(sy, (v) => v * 22);
  const wPX = useTransform(sx, (v) => v * -26);

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <section id="top" ref={ref} className="relative h-[115svh] min-h-[680px] overflow-hidden bg-forest-950">
      {/* layer 1: landscape */}
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <motion.img
          src={asset(hero.image)}
          alt=""
          className="h-full w-full object-cover"
          style={{ x: bgPX, y: bgPY }}
          initial={{ scale: 1.25, filter: "blur(12px)" }}
          animate={{ scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 2.4, ease: EASE, delay: 0.2 }}
        />
      </motion.div>
      <motion.div className="absolute inset-0 bg-forest-950" style={{ opacity: shade }} />

      {/* layer 2: giant outlined word drifting sideways */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-[18%] select-none whitespace-nowrap"
        style={{ x: wordX, y: wordY }}
      >
        <motion.p
          style={{ x: wPX }}
          className="font-display text-outline text-[28vw] font-light leading-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.8 }}
        >
          Symbiocene
        </motion.p>
      </motion.div>

      {/* layer 3: mist */}
      <motion.div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]" style={{ y: mistY }}>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/60 to-transparent" />
        <div className="absolute -left-1/4 bottom-[20%] h-56 w-[80%] rounded-full bg-cream-100/10 blur-[90px] animate-float-slower" />
        <div className="absolute -right-1/4 bottom-[30%] h-48 w-[70%] rounded-full bg-gold-300/10 blur-[100px] animate-float-slow" />
      </motion.div>

      {/* layer 4: foreground fronds (fastest) */}
      <motion.div className="pointer-events-none absolute inset-0 z-20 opacity-60 sm:opacity-100" style={{ y: frondY }}>
        <motion.div style={{ x: frPX, y: frPY }} className="absolute inset-0">
          <motion.div
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.8, ease: EASE, delay: 0.6 }}
          >
            <Fronds className="absolute -left-28 top-[62vh] h-[60vh] sm:-left-10 sm:top-[45vh] sm:h-[80vh] w-auto text-forest-950" />
            <Fronds flip className="absolute -right-32 top-[70vh] h-[55vh] sm:-right-24 sm:top-[55vh] sm:h-[70vh] w-auto text-forest-950/95" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* content */}
      <motion.div
        className="relative z-30 mx-auto flex h-[100svh] min-h-[640px] w-full max-w-7xl flex-col justify-center px-4 pt-20 sm:px-8 sm:pt-0"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-gold-300"
        >
          <span className="h-px w-10 bg-gold-300/60" />
          {hero.eyebrow}
        </motion.p>

        <h1 className="font-display max-w-5xl text-[2.9rem] font-light leading-[1.02] text-cream-50 sm:text-7xl lg:text-[6.2rem]">
          {[hero.title, hero.highlight].map((line, li) => (
            <span key={li} className="block">
              {line.split(" ").map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <motion.span
                    className={`inline-block ${li === 1 ? "italic text-gold-300" : ""}`}
                    initial={{ y: "115%", rotate: 4 }}
                    animate={{ y: "0%", rotate: 0 }}
                    transition={{ delay: 1.7 + li * 0.25 + i * 0.07, duration: 1.1, ease: EASE }}
                  >
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-cream-100/85 sm:text-lg"
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <motion.a
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            href="#symbiocene"
            className="rounded-full bg-gold-400 px-7 py-3.5 text-sm font-bold text-forest-950 shadow-[0_15px_35px_-10px_rgba(226,161,58,0.75)]"
          >
            Discover the Symbiocene
          </motion.a>
          <motion.a
            whileHover={{ y: -3, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.97 }}
            href="#team"
            className="rounded-full border border-cream-50/35 px-7 py-3.5 text-sm font-bold text-cream-50 backdrop-blur-sm"
          >
            Meet the Team
          </motion.a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="mt-14 text-xs font-semibold uppercase tracking-[0.3em] text-cream-100/50"
        >
          {tagline}
        </motion.p>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-[18svh] left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream-50/70 sm:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 3 }, y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <HiArrowDown size={18} />
      </motion.a>
    </section>
  );
}
