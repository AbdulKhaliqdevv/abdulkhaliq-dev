import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const LINES = [
  "> booting abdulkhaliq.dev v2.6",
  "> loading modules: react, aspnet-core, n8n, mcp ...",
  "> connecting to inboxx.ai ........ ok",
  "> mounting 3 neon layers ......... ok",
  "> ready.",
];

// Intro screen. Click or press any key to skip.
export default function Boot({ onDone }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(1); // the first line is there from the start
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (reduce) return onDone();
    const id = setInterval(() => setShown((n) => Math.min(LINES.length, n + 1)), 900);
    const p = setInterval(() => setPct((v) => Math.min(100, v + 2)), 88);
    const end = setTimeout(onDone, 5000);
    const skip = () => onDone();
    window.addEventListener("keydown", skip);
    return () => {
      clearInterval(id);
      clearInterval(p);
      clearTimeout(end);
      window.removeEventListener("keydown", skip);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.div role="status" aria-label="Loading portfolio" className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-void px-6" onClick={onDone} initial={{ clipPath: "inset(0 0 0 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
      <div className="w-full max-w-xl font-mono text-[13px] leading-7 text-ice sm:text-[15px]">
        <img src="/brand/logo-on-dark.png" width="1400" height="277" alt="AK Dev" className="mb-8 h-12 w-auto drop-shadow-[0_0_24px_rgba(59,139,255,.7)] sm:h-14" />
        {LINES.slice(0, shown).map((l) => (
          <p key={l} className={l.includes("ready") ? "grad-text font-semibold" : "text-dim"}>{l}</p>
        ))}
        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10" aria-hidden="true">
          <div className="h-full rounded-full bg-gradient-to-r from-glow via-neon to-ice transition-[width] duration-100" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-3 flex justify-between text-[11px] uppercase tracking-widest text-dim">
          <span>{pct}%</span>
          <span>click or press a key to skip</span>
        </p>
      </div>
    </motion.div>
  );
}
