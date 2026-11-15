import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useTransform } from "framer-motion";
import { useScrollProgress } from "../lib/useScrollProgress.js";
import { HiX, HiArrowRight } from "react-icons/hi";
import team from "../content/team.json";
import { asset, initials, paragraphs } from "../lib/asset.js";
import { EASE, Eyebrow, MaskedWords } from "./ui/Reveal.jsx";

function Portrait({ person, className = "" }) {
  if (person.photo) {
    return <img src={asset(person.photo)} alt={person.name} className={`h-full w-full object-cover ${className}`} loading="lazy" />;
  }
  // No photo uploaded yet: a monogram on a leaf-textured panel. Upload one via /admin.
  return (
    <div className={`relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-forest-600 via-forest-800 to-forest-950 ${className}`}>
      <svg className="absolute inset-0 h-full w-full text-cream-50/[0.06]" viewBox="0 0 200 250" aria-hidden>
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M${-20 + i * 30} 260 C ${20 + i * 30} 180, ${-10 + i * 30} 90, ${40 + i * 30} -10`} stroke="currentColor" strokeWidth="14" fill="none" />
        ))}
      </svg>
      <span className="font-display relative text-7xl font-light text-gold-300">{initials(person.name)}</span>
    </div>
  );
}

function MemberCard({ person, index, onOpen, progress }) {
  const shift = [0, 70, 30, 100][index % 4];
  const y = useTransform(progress, [0, 1], [shift, -shift]);
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(person)}
      style={{ y }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.1, ease: EASE }}
      className="group block w-full text-left"
    >
      <motion.div layoutId={`photo-${person.name}`} className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem]">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
          <Portrait person={person} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent opacity-80" />
        <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream-50/10 text-cream-50 opacity-0 backdrop-blur-md transition group-hover:opacity-100">
          <HiArrowRight />
        </span>
      </motion.div>
      <h3 className="font-display mt-5 text-2xl font-light text-forest-950">{person.name}</h3>
      <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">{person.role}</p>
    </motion.button>
  );
}

function BioModal({ person, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-end justify-center bg-forest-950/85 p-0 backdrop-blur-md sm:items-center sm:p-6"
      data-lenis-prevent
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={person.name}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative grid max-h-[92svh] w-full max-w-5xl overflow-hidden rounded-t-[2rem] bg-cream-50 sm:rounded-[2rem] md:grid-cols-[0.8fr_1.2fr]"
      >
        <motion.div layoutId={`photo-${person.name}`} className="relative hidden md:block">
          <Portrait person={person} />
        </motion.div>
        <div className="overflow-y-auto p-7 sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-600">{person.role}</p>
          <h3 className="font-display mt-2 text-4xl font-light text-forest-950 sm:text-5xl">{person.name}</h3>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-forest-800/85">
            {paragraphs(person.bio).map((p, i) => (
              <motion.p key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.08 }}>
                {p}
              </motion.p>
            ))}
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-forest-950 text-cream-50"
        >
          <HiX size={20} />
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Team() {
  const [active, setActive] = useState(null);
  const ref = useRef(null);
  const scrollYProgress = useScrollProgress(ref, ["start end", "end start"]);
  const bgX = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"]);

  useEffect(() => {
    // pause smooth scrolling while the bio is open so the page behind stays put
    if (active) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [active]);

  const groups = [
    { title: null, people: team.members },
    ...(team.mentors?.length ? [{ title: team.mentorsTitle || "Mentors", people: team.mentors }] : []),
  ];

  return (
    <section id="team" ref={ref} className="relative overflow-hidden px-4 py-28 sm:px-8 sm:py-40" style={{ background: "linear-gradient(180deg, var(--color-forest-900) 0%, var(--color-cream-100) 14%, var(--color-cream-50) 100%)" }}>
      <motion.p
        style={{ x: bgX }}
        className="font-display pointer-events-none absolute top-[12%] select-none whitespace-nowrap text-[20vw] font-light italic leading-none text-forest-900/[0.04]"
        aria-hidden
      >
        tending the roots
      </motion.p>

      <div className="relative mx-auto max-w-7xl">
        <Eyebrow tone="dark">{team.eyebrow}</Eyebrow>
        <h2 className="font-display max-w-3xl text-balance text-4xl font-light leading-[1.08] text-forest-950 sm:text-6xl">
          <MaskedWords text={team.title} />
        </h2>

        {groups.map((g) => (
          <div key={g.title || "team"}>
            {g.title && (
              <h3 className="font-display mt-28 text-3xl font-light text-forest-950 sm:text-4xl">{g.title}</h3>
            )}
            <div className="mt-16 grid gap-x-8 gap-y-16 pb-16 sm:grid-cols-2 lg:grid-cols-3">
              {g.people.map((p, i) => (
                <MemberCard key={p.name} person={p} index={i} onOpen={setActive} progress={scrollYProgress} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>{active && <BioModal person={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </section>
  );
}
