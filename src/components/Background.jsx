import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { pointer } from "./fx.jsx";

// Slow aurora blobs, a perspective grid and film grain behind everything.
export default function Background() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const px = useSpring(pointer.x, { stiffness: 40, damping: 18 });
  const py = useSpring(pointer.y, { stiffness: 40, damping: 18 });
  const layer = (depth) => ({
    x: useTransform(px, [-1, 1], [-45 * depth, 45 * depth]),
    y: useTransform([py, scrollY], ([p, s]) => p * 35 * depth - s * 0.12 * depth),
  });
  const l1 = layer(1), l2 = layer(1.7), l3 = layer(2.4);
  const blob = (cls, animate, dur, move) => (
    <motion.div className="absolute inset-0" style={reduce ? undefined : move}>
      <motion.div className={`absolute rounded-full blur-[110px] ${cls}`} animate={reduce ? undefined : animate} transition={{ duration: dur, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }} />
    </motion.div>
  );
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {blob("-left-40 -top-40 h-[34rem] w-[34rem] bg-volt/45", { x: [0, 140, 40], y: [0, 90, 180], scale: [1, 1.25, 1] }, 16, l1)}
      {blob("-right-52 top-1/4 h-[38rem] w-[38rem] bg-arc/25", { x: [0, -160, -40], y: [0, 120, -60], scale: [1.1, 0.9, 1.2] }, 19, l2)}
      {blob("bottom-[-12rem] left-1/3 h-[30rem] w-[30rem] bg-glow/25", { x: [0, 120, -120], y: [0, -80, 0], scale: [1, 1.3, 1] }, 22, l3)}
      <div className="grid-bg absolute inset-0" />
      <div className="cursor-glow absolute inset-0" />
      <div className="grain absolute inset-0" />
    </div>
  );
}
