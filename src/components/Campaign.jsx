import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { useScrollProgress } from "../lib/useScrollProgress.js";
import { HiArrowLongRight } from "react-icons/hi2";
import { FaArrowRight } from "react-icons/fa6";
import campaign from "../content/campaign.json";
import site from "../content/site.json";
import { asset } from "../lib/asset.js";
import { Eyebrow, MaskedWords, Reveal } from "./ui/Reveal.jsx";

export default function Campaign() {
  const ref = useRef(null);
  const scrollYProgress = useScrollProgress(ref, ["start end", "end start"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.35, 1.2, 1.3]);
  const cardY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  if (!campaign.show) return null;

  return (
    <section ref={ref} id="campaign" className="relative overflow-hidden px-4 py-32 sm:px-8 sm:py-44">
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <img src={asset(campaign.image)} alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, var(--color-forest-950) 0%, rgba(10,26,11,0.55) 25%, rgba(10,26,11,0.7) 70%, var(--color-forest-900) 100%)" }}
      />

      <div className="relative mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-2">
        <div>
          <Eyebrow>{campaign.eyebrow}</Eyebrow>
          <h2 className="font-display text-balance text-4xl font-light leading-[1.05] text-cream-50 sm:text-6xl">
            <MaskedWords text={campaign.title} />
          </h2>
          <Reveal as="p" delay={0.15} className="mt-7 text-base leading-relaxed text-cream-100/80 sm:text-lg">
            {campaign.body}
          </Reveal>
          <Reveal delay={0.25}>
            <motion.a
              whileHover={{ x: 6 }}
              href={`https://www.instagram.com/${site.contact.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-2 rounded-full border border-gold-300/50 px-6 py-3 text-sm font-bold text-gold-300 backdrop-blur-sm"
            >
              Follow the Campaign <FaArrowRight size={13} />
            </motion.a>
          </Reveal>
        </div>

        <motion.div style={{ y: cardY }} className="space-y-6 rounded-[2rem] border border-cream-50/15 bg-forest-950/50 p-7 backdrop-blur-xl sm:p-10">
          <ul className="space-y-4">
            {campaign.points.map((point, i) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex items-start gap-3 text-sm text-cream-100/85 sm:text-[15px]"
              >
                <HiArrowLongRight className="mt-0.5 shrink-0 text-gold-400" size={20} />
                {point}
              </motion.li>
            ))}
          </ul>

          <div className="grid grid-cols-3 divide-x divide-cream-50/15 rounded-2xl border border-cream-50/15">
            {campaign.stats.map((s) => (
              <div key={s.label} className="px-2 py-5 text-center">
                <p className="font-display text-2xl font-light text-gold-300 sm:text-3xl">
                  {s.value}
                  <span className="text-xs text-gold-300/80">{s.unit}</span>
                </p>
                <p className="mt-1 text-[11px] leading-tight text-cream-100/60 sm:text-xs">{s.label}</p>
              </div>
            ))}
          </div>

          <p className="rounded-2xl border-l-4 border-gold-400 bg-cream-50/5 p-5 text-sm text-cream-100/85">
            <strong className="text-gold-300">Our ask: </strong>
            {campaign.ask}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
