import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

export function Reveal({ as = "div", delay = 0, y = 32, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Splits a heading into words that rise up from behind a mask, one after another.
export function MaskedWords({ text, className = "", wordClassName = "", delay = 0, stagger = 0.06 }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, delay: delay + i * stagger, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Eyebrow({ children, tone = "gold", className = "" }) {
  const color = tone === "dark" ? "text-gold-600" : "text-gold-300";
  return (
    <Reveal
      as="p"
      className={`mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] ${color} ${className}`}
    >
      <span className="h-px w-10 bg-current opacity-60" />
      {children}
    </Reveal>
  );
}
