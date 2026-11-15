import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { useScrollProgress } from "../lib/useScrollProgress.js";
import site from "../content/site.json";
import { asset } from "../lib/asset.js";

const logo = asset("images/logo.png");

export default function Footer() {
  const ref = useRef(null);
  const scrollYProgress = useScrollProgress(ref, ["start end", "end end"]);
  const y = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden bg-forest-950 px-4 pb-10 pt-24 sm:px-8">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 border-b border-cream-50/10 pb-14 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-4">
            <img src={logo} alt="" className="h-14 w-14 rounded-full bg-cream-50 p-2" />
            <div>
              <p className="font-display text-2xl font-light text-cream-50">{site.fullName}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.25em] text-gold-300/80">{site.tagline}</p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-cream-100/70">
            {[
              ["#about", "About"],
              ["#focus", "Our Core"],
              ["#work", "Work"],
              ["#principles", "Principles"],
              ["#team", "Team"],
              ["#contact", "Contact"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="transition-colors hover:text-gold-300">
                {label}
              </a>
            ))}
          </nav>
        </div>

        <motion.p
          style={{ y, scale }}
          className="font-display origin-bottom select-none py-6 text-center text-[19vw] font-light leading-[0.9] text-cream-50/[0.07]"
          aria-hidden
        >
          Symbiocene
        </motion.p>

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-cream-100/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. A registered non-profit organisation.</p>
          <p>Portraits of founding thinkers via Wikimedia Commons, credited on each card.</p>
        </div>
      </div>
    </footer>
  );
}
