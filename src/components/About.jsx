import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { useScrollProgress } from "../lib/useScrollProgress.js";
import site from "../content/site.json";
import { asset, paragraphs } from "../lib/asset.js";
import { Eyebrow, MaskedWords, Reveal } from "./ui/Reveal.jsx";

function ScrollWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

// The first paragraph lights up word by word as you scroll through it.
function ScrollText({ text, className }) {
  const ref = useRef(null);
  const scrollYProgress = useScrollProgress(ref, ["start 0.85", "end 0.45"]);
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <ScrollWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

export default function About() {
  const { about, name } = site;
  const ref = useRef(null);
  const scrollYProgress = useScrollProgress(ref, ["start end", "end start"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const clip = useTransform(scrollYProgress, [0.05, 0.4], ["inset(18% 18% 18% 18% round 200px)", "inset(0% 0% 0% 0% round 28px)"]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const [lead, ...rest] = paragraphs(about.body);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-forest-950 px-4 py-28 sm:px-8 sm:py-40">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-forest-500/20 blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div className="relative order-2 lg:order-1">
          <motion.div style={{ clipPath: clip }} className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <motion.img
              src={asset(about.image)}
              alt="Mist rising through a forest"
              className="absolute inset-0 h-[130%] w-full object-cover"
              style={{ y: imgY }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 to-transparent" />
          </motion.div>

          <motion.div
            style={{ y: badgeY }}
            className="absolute -right-2 bottom-10 rounded-3xl border border-cream-50/15 bg-forest-900/80 p-6 text-center shadow-2xl backdrop-blur-xl sm:-right-10"
          >
            <p className="font-display text-5xl font-light text-gold-300">{about.founded}</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.25em] text-cream-100/70">Founded</p>
          </motion.div>

          <motion.img
            src={asset("images/logo.png")}
            alt=""
            aria-hidden
            className="absolute -left-6 -top-8 h-24 w-24 rounded-full bg-cream-50 p-2.5 shadow-xl"
            initial={{ opacity: 0, rotate: -40, scale: 0.6 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </div>

        <div className="order-1 lg:order-2">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 className="font-display text-balance text-4xl font-light leading-[1.08] text-cream-50 sm:text-6xl">
            <MaskedWords text={about.title} />
          </h2>
          <ScrollText text={lead} className="mt-10 text-lg leading-relaxed text-cream-50 sm:text-xl" />
          {rest.map((p, i) => (
            <Reveal key={i} as="p" delay={0.1} className="mt-6 text-base leading-relaxed text-cream-100/70">
              {p}
            </Reveal>
          ))}
          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
            {site.tagline.split("·").map((t) => (
              <span key={t} className="rounded-full border border-gold-300/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
                {t.trim()}
              </span>
            ))}
          </Reveal>
          <span className="sr-only">{name}</span>
        </div>
      </div>
    </section>
  );
}
