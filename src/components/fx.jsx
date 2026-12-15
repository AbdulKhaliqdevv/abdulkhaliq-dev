import { useEffect, useRef, useState } from "react";
import { motion, motionValue, useInView, useReducedMotion, useSpring } from "framer-motion";

// pointer position from -1 to 1 across the window, shared by every parallax effect
export const pointer = { x: motionValue(0), y: motionValue(0) };

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

// Text that scrambles into place. Runs once on view and again on hover.
export function Scramble({ text, className = "", as: Tag = "span", auto = true, speed = 28 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [out, setOut] = useState(reduce ? text : "");
  const timer = useRef(null);

  const run = () => {
    if (reduce) return setOut(text);
    clearInterval(timer.current);
    let frame = 0;
    const total = text.length + 12;
    timer.current = setInterval(() => {
      frame += 1;
      const done = Math.floor((frame / total) * text.length * 1.4);
      setOut(
        text
          .split("")
          .map((c, i) => (c === " " ? " " : i < done ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (done >= text.length) {
        clearInterval(timer.current);
        setOut(text);
      }
    }, speed);
  };
  useEffect(() => {
    if (auto && inView) run();
    return () => clearInterval(timer.current);
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Tag ref={ref} className={className} onPointerEnter={run}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{out || " "}</span>
    </Tag>
  );
}

// Types text one character at a time once it scrolls into view.
export function Typed({ text, speed = 18, className = "", start = true, onDone }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (!start || reduce) return undefined;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) {
        clearInterval(id);
        onDone?.();
      }
    }, speed);
    return () => clearInterval(id);
  }, [start, text, speed, reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      {n < text.length && start && <span aria-hidden="true" className="ml-px inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] animate-pulse bg-ice" />}
    </span>
  );
}

export function useMouseGlow() {
  useEffect(() => {
    const on = (e) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
      pointer.x.set((e.clientX / window.innerWidth - 0.5) * 2);
      pointer.y.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);
}

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -50% 0px" });
    ids.forEach((id) => document.getElementById(id) && io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

// short decorative id for the terminal log (not a real git hash)
export function tag(id) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h.toString(16).padStart(8, "0").slice(0, 7);
}

// Pulls its children a little towards the pointer while it hovers nearby.
export function Magnetic({ children, strength = 0.3, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.3 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.3 });
  const move = (e) => {
    if (reduce || e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} className={`inline-block ${className}`} style={{ x, y }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </motion.div>
  );
}
