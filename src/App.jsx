import WhatsAppWidget from "./components/WhatsAppWidget.jsx";
import { useCallback, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import Background from "./components/Background.jsx";
import Boot from "./components/Boot.jsx";
import Dock from "./components/Dock.jsx";
import Hero from "./components/Hero.jsx";
import Constellation from "./components/Constellation.jsx";
import Gallery from "./components/Gallery.jsx";
import Log from "./components/Log.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { useMouseGlow } from "./components/fx.jsx";
import { ClickBurst, CursorFx, ScrollProgress } from "./components/Interactions.jsx";

export default function App() {
  const reduce = useReducedMotion();
  const [booted, setBooted] = useState(false);
  const wipe = useAnimationControls();
  useMouseGlow();

  // page transition: a neon curtain sweeps across, the page jumps underneath, the curtain leaves
  const go = useCallback(async (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (reduce) {
      el.scrollIntoView({ behavior: "auto" });
      return;
    }
    await wipe.start({ scaleX: 1, originX: 0, transition: { duration: 0.32, ease: [0.76, 0, 0.24, 1] } });
    el.scrollIntoView({ behavior: "auto" });
    wipe.set({ originX: 1 });
    await wipe.start({ scaleX: 0, transition: { duration: 0.38, ease: [0.76, 0, 0.24, 1] } });
  }, [reduce, wipe]);

  return (
    <>
      <a href="#work" className="absolute left-4 top-[-4rem] z-[200] rounded-full bg-neon px-4 py-2 text-white focus:top-4">Skip to content</a>
      <ScrollProgress />
      <CursorFx />
      <ClickBurst />
      <WhatsAppWidget />
      <Background />
      <AnimatePresence>{!booted && <Boot onDone={() => setBooted(true)} />}</AnimatePresence>
      <motion.div aria-hidden="true" initial={{ scaleX: 0 }} animate={wipe} className="pointer-events-none fixed inset-0 z-[90] bg-gradient-to-r from-volt via-neon to-ice" style={{ originX: 0 }} />
      <a href="#top" onClick={(e) => { e.preventDefault(); go("top"); }} aria-label="AK Dev, back to top" className="fixed left-4 top-4 z-50 md:left-8 md:top-6">
        {/* the full wordmark where there is room; only the AK mark on tablets, where the dock is centred close to it */}
        <img src="/brand/logo-on-dark.png" width="1400" height="277" alt="AK Dev" className="h-6 w-auto drop-shadow-[0_0_14px_rgba(59,139,255,.55)] md:hidden min-[900px]:block min-[900px]:h-8" />
        <img src="/brand/mark-on-dark.png" width="594" height="275" alt="AK Dev" className="hidden h-8 w-auto drop-shadow-[0_0_14px_rgba(59,139,255,.55)] md:block min-[900px]:hidden" />
      </a>
      <Dock go={go} />
      <main>
        <Hero go={go} />
        <Constellation />
        <Gallery />
        <Log />
        <Contact />
      </main>
      <Footer go={go} />
    </>
  );
}
