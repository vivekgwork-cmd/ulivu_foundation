import { motion } from "framer-motion";
import { asset } from "../lib/asset.js";

const logo = asset("images/logo.png");
const EASE = [0.76, 0, 0.24, 1];

export default function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-950"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 1, ease: EASE } }}
    >
      <motion.div
        className="flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -40, transition: { duration: 0.5 } }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          src={logo}
          alt="Ulivu Foundation"
          className="h-24 w-24 rounded-full bg-cream-50 p-3"
          initial={{ rotate: -90, scale: 0.6 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="overflow-hidden">
          <motion.p
            className="font-display text-2xl font-light tracking-wide text-cream-50"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Ulivu <span className="italic text-gold-300">Foundation</span>
          </motion.p>
        </div>
        <div className="h-px w-40 overflow-hidden bg-forest-700">
          <motion.div
            className="h-full bg-gold-400"
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
