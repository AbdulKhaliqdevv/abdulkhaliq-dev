import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";

const COLORS = ["#7cc4ff", "#3b8bff", "#38bdf8", "#22d3ee"];

// Thin neon bar at the top: how far down the page you are.
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden="true" data-fx="scroll-progress" className="fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-gradient-to-r from-glow via-neon to-ice shadow-[0_0_14px_#3b8bff]" style={{ scaleX: x }} />;
}

// A glowing dot plus a ring that trails the pointer. The ring grows over links and buttons and shrinks on press.
// Only for real pointers (mouse, pen); the normal cursor stays visible.
export function CursorFx() {
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  const [mode, setMode] = useState("idle");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.4 });
  const ry = useSpring(y, { stiffness: 260, damping: 24, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const on = () => setFine(mq.matches && !reduce);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [reduce]);

  useEffect(() => {
    if (!fine) return undefined;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target instanceof Element ? e.target.closest("a, button, [role=button], input, textarea, summary, label, [tabindex='0']") : null;
      setMode((m) => (m === "down" ? m : t ? "link" : "idle"));
    };
    const down = () => setMode("down");
    const up = () => setMode("idle");
    const leave = () => { x.set(-100); y.set(-100); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [fine, x, y]);

  if (!fine) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120] mix-blend-screen">
      <motion.div data-fx="cursor-dot" className="absolute left-0 top-0 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_#fff]" style={{ x, y }} />
      <motion.div
        data-fx="cursor-ring"
        className="absolute left-0 top-0 -ml-5 -mt-5 h-10 w-10 rounded-full border"
        style={{ x: rx, y: ry }}
        animate={{ scale: mode === "link" ? 1.9 : mode === "down" ? 0.65 : 1, borderColor: mode === "link" ? "rgba(34,211,238,.9)" : "rgba(59,139,255,.75)", backgroundColor: mode === "link" ? "rgba(34,211,238,.12)" : mode === "down" ? "rgba(124,196,255,.3)" : "rgba(59,139,255,0)" }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
      />
    </div>
  );
}

function Burst({ x, y }) {
  const parts = useMemo(
    () => Array.from({ length: 14 }, (_, i) => ({ a: (i / 14) * Math.PI * 2 + Math.random() * 0.45, d: 46 + Math.random() * 70, s: 3 + Math.random() * 4.5, c: COLORS[i % COLORS.length] })),
    []
  );
  return (
    <div data-fx="burst" className="absolute" style={{ left: x, top: y }}>
      <motion.span className="absolute -ml-6 -mt-6 h-12 w-12 rounded-full border border-ice" initial={{ scale: 0.2, opacity: 0.9 }} animate={{ scale: 2.8, opacity: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} />
      {parts.map((p, i) => (
        <motion.span key={i} className="absolute rounded-full" style={{ width: p.s, height: p.s, background: p.c, boxShadow: `0 0 12px ${p.c}` }} initial={{ x: 0, y: 0, opacity: 1, scale: 1 }} animate={{ x: Math.cos(p.a) * p.d, y: Math.sin(p.a) * p.d, opacity: 0, scale: 0.2 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
      ))}
    </div>
  );
}

// Neon sparks burst out wherever you click or tap.
export function ClickBurst() {
  const reduce = useReducedMotion();
  const [bursts, setBursts] = useState([]);
  useEffect(() => {
    if (reduce) return undefined;
    const on = (e) => {
      if (e.button > 0) return;
      const id = `${performance.now()}-${Math.random()}`;
      setBursts((b) => [...b.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setBursts((b) => b.filter((i) => i.id !== id)), 950);
    };
    window.addEventListener("pointerdown", on, { passive: true });
    return () => window.removeEventListener("pointerdown", on);
  }, [reduce]);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110] overflow-hidden">
      {bursts.map((b) => <Burst key={b.id} x={b.x} y={b.y} />)}
    </div>
  );
}
