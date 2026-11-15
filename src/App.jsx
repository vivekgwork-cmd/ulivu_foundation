import { useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence } from "framer-motion";

import Preloader from "./components/Preloader.jsx";
import Navbar from "./components/Navbar.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Symbiocene from "./components/Symbiocene.jsx";
import Focus from "./components/Focus.jsx";
import Work from "./components/Work.jsx";
import Campaign from "./components/Campaign.jsx";
import Principles from "./components/Principles.jsx";
import Team from "./components/Team.jsx";
import Gallery from "./components/Gallery.jsx";
import Partners from "./components/Partners.jsx";
import Involved from "./components/Involved.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    window.__lenis = lenis;

    // Lenis owns scrolling now, so plain <a href="#..."> jumps need to be
    // routed through it explicitly or they land instantly with no easing.
    function onClick(e) {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (id === "#" || id === "#top") {
        e.preventDefault();
        lenis.scrollTo(0);
        return;
      }
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -84 });
      }
    }
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (loading) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [loading]);

  return (
    <div className="grain relative">
      <AnimatePresence mode="wait">{loading && <Preloader key="preloader" />}</AnimatePresence>

      <ScrollProgress />
      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <Symbiocene />
        <Focus />
        <Work />
        <Campaign />
        <Principles />
        <Team />
        <Gallery />
        <Partners />
        <Involved />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
