import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { PROFILE, STACK } from "../data/content.js";
import { Magnetic, Scramble, pointer } from "./fx.jsx";
import { SkillIcon } from "./NodeIcon.jsx";

const ROLES = ["Web Developer", "Full Stack Developer", ".NET Developer", "Mobile App Developer", "Automation Engineer", "AI Engineer", "Data Science Student"];

function RotatingWord() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setI((n) => (n + 1) % ROLES.length), 2300);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <span className="relative block h-[1.35em] text-left" aria-live="off">
      <AnimatePresence>
        <motion.span key={i} className="grad-text absolute left-0 top-0 inline-block whitespace-nowrap" initial={{ y: 22, opacity: 0, filter: "blur(6px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.4, delay: 0.16 } }} exit={{ y: -22, opacity: 0, filter: "blur(6px)", transition: { duration: 0.16 } }}>
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// Stack chips that float around the photo: brand icon plus name. Placed on the frame edge so the face stays clear.
const CHIPS = [
  { name: "React", side: "l", top: "8%", d: "0s", t: "7s", k: 10 },
  { name: "MCP", side: "l", top: "38%", d: "-4.2s", t: "7.5s", k: 8 },
  { name: "SQL Server", side: "l", top: "67%", d: "-2.6s", t: "8s", k: 12 },
  { name: "ASP.NET Core", side: "r", top: "14%", d: "-1.4s", t: "8.5s", k: 12 },
  { name: "n8n", side: "r", top: "44%", d: "-3.8s", t: "9.5s", k: 10 },
  { name: "Docker", side: "r", top: "73%", d: "-5s", t: "8s", k: 8 },
];

function Chip({ name, className = "", style }) {
  return (
    <span style={style} className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-panel/80 px-3.5 py-2 font-mono text-[11.5px] text-fg shadow-[0_8px_30px_-10px_rgba(59,139,255,.8)] backdrop-blur-xl ${className}`}>
      <SkillIcon name={name} size={15} className="text-glow" /> {name}
    </span>
  );
}

// A chip that drifts on its own little orbit and leans towards the cursor, each at its own depth.
function DriftChip({ chip, reduce }) {
  const x = useSpring(useTransform(pointer.x, [-1, 1], [-chip.k, chip.k]), { stiffness: 60, damping: 14 });
  const y = useSpring(useTransform(pointer.y, [-1, 1], [-chip.k * 0.7, chip.k * 0.7]), { stiffness: 60, damping: 14 });
  return (
    <motion.div style={reduce ? { top: chip.top } : { x, y, top: chip.top }} className={`absolute ${chip.side === "l" ? "right-full mr-6" : "left-full ml-6"}`}>
      <Chip name={chip.name} className="chip-orbit" style={{ "--d": chip.d, "--t": chip.t }} />
    </motion.div>
  );
}

function Portrait({ reduce }) {
  const corner = ["-left-2 -top-2 border-l-2 border-t-2", "-right-2 -top-2 border-r-2 border-t-2", "-bottom-2 -left-2 border-b-2 border-l-2", "-bottom-2 -right-2 border-b-2 border-r-2"];
  return (
    <div className="mx-auto w-[min(76vw,20rem)] min-[1340px]:w-[19rem]">
      {/* everything that frames the photo hangs on this box, so the corners, the ring and the chips follow the photo and not the chip row below it */}
      <div data-fx="hero-photo" className="relative">
        {/* a slow dashed ring with a small light that circles the photo */}
        <span aria-hidden="true" data-fx="hero-ring" className="ring-spin pointer-events-none absolute left-1/2 top-1/2 hidden aspect-square w-[29rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-neon/30 min-[1340px]:block">
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-glow shadow-[0_0_18px_4px_rgba(124,196,255,.85)]" />
        </span>
        <div className="neon-border relative overflow-hidden rounded-[2rem] bg-panel/60 shadow-[0_0_90px_-20px_rgba(59,139,255,.75)]">
          <img src={PROFILE.photo} width="440" height="440" alt="Abdul Khaliq" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-volt/10" />
          <span aria-hidden="true" className="scanlines pointer-events-none absolute inset-0 opacity-30" />
        </div>
        {corner.map((c) => <span key={c} aria-hidden="true" className={`absolute h-6 w-6 border-ice ${c}`} />)}
        {/* floating stack chips: outside the photo, three on each side (wide screens) */}
        <div aria-hidden="true" className="pointer-events-none hidden min-[1340px]:block">
          {CHIPS.map((c) => <DriftChip key={c.name} chip={c} reduce={reduce} />)}
        </div>
      </div>
    </div>
  );
}

export default function Hero({ go }) {
  const loop = [...STACK.flatMap((g) => g.items), ...STACK.flatMap((g) => g.items)];
  const reduce = useReducedMotion();
  const ref = useRef(null);
  // scroll: the content drifts up and fades as the hero leaves; the marquee leans with the scroll speed
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const { scrollY: pageY } = useScroll();
  const lean = useSpring(useTransform(useVelocity(pageY), [-3000, 3000], [9, -9]), { stiffness: 130, damping: 18 });
  // pointer: the title shifts, the photo card tilts towards the cursor
  const titleX = useSpring(useTransform(pointer.x, [-1, 1], [-16, 16]), { stiffness: 90, damping: 18 });
  const titleY = useSpring(useTransform(pointer.y, [-1, 1], [-8, 8]), { stiffness: 90, damping: 18 });
  const tiltY = useSpring(useTransform(pointer.x, [-1, 1], [-9, 9]), { stiffness: 110, damping: 16 });
  const tiltX = useSpring(useTransform(pointer.y, [-1, 1], [7, -7]), { stiffness: 110, damping: 16 });
  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip px-5 pb-28 pt-28 md:px-12" aria-labelledby="hero-title">
      <motion.div style={reduce ? undefined : { opacity: fade, y: lift }} className="mx-auto grid w-full max-w-[1300px] items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="mb-5 flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.3em] text-ice">
            <span className="h-px w-10 bg-ice" aria-hidden="true" /> Hello, world
          </p>
          <motion.h1 id="hero-title" style={reduce ? undefined : { x: titleX, y: titleY }} className="text-[clamp(3.4rem,11vw,9.5rem)] font-bold leading-[0.88] tracking-[-0.045em]">
            <Scramble as="span" text="ABDUL" className="block" />
            <Scramble as="span" text="KHALIQ" className="outline-text block" />
          </motion.h1>
          <div data-fx="roles" className="mt-8 max-w-2xl">
            <p className="font-mono text-[12px] uppercase tracking-[0.3em] text-ice">Role</p>
            <p className="mt-2 text-[clamp(1.8rem,3.8vw,2.8rem)] font-bold leading-tight tracking-[-0.02em]">
              <span className="sr-only">{ROLES.slice(0, -1).join(", ")} and {ROLES[ROLES.length - 1]}</span>
              <span aria-hidden="true" className="block"><RotatingWord /></span>
            </p>
            <p className="mt-4 max-w-lg text-[clamp(1rem,1.5vw,1.15rem)] leading-relaxed text-dim">Web developer at InboxX.ai, building business web and mobile applications end to end.</p>
          </div>
          <div className="mt-10 flex gap-3 sm:flex-wrap sm:gap-4">
            <Magnetic className="min-w-0 flex-1 sm:flex-none">
              <a href="#work" onClick={(e) => { e.preventDefault(); go("work"); }} className="group flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-volt via-neon to-glow px-3 py-3.5 text-[13px] font-semibold text-white sm:inline-flex sm:w-auto sm:gap-2 sm:px-7 sm:py-4 sm:text-[15px] shadow-[0_0_40px_-6px_rgba(59,139,255,.9)] transition-transform hover:scale-[1.04]">
                Enter the work <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic className="min-w-0 flex-1 sm:flex-none">
              <a href={PROFILE.cv} download className="neon-border flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-panel/60 px-3 py-3.5 text-[13px] font-semibold backdrop-blur transition-colors hover:bg-white/10 sm:inline-flex sm:w-auto sm:gap-2 sm:px-7 sm:py-4 sm:text-[15px]">
                <Download size={16} aria-hidden="true" /> Download CV
              </a>
            </Magnetic>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }} style={{ perspective: 1200 }} className="w-full">
          <motion.div data-fx="hero-art" style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }} className="relative">
            <Portrait reduce={reduce} />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-20 overflow-hidden border-y border-white/10 py-3 md:bottom-8" aria-hidden="true">
        <motion.div style={reduce ? undefined : { skewX: lean }} className="marquee flex w-max gap-10 font-mono text-[13px] uppercase tracking-[0.25em] text-dim">
          {loop.map((s, i) => (
            <span key={i} className="flex items-center gap-10">
              {s} <span className="text-neon">/</span>
            </span>
          ))}
        </motion.div>
      </div>
      <a href="#skills" onClick={(e) => { e.preventDefault(); go("skills"); }} aria-label="Scroll to skills" className="absolute bottom-36 left-1/2 hidden h-11 w-11 -translate-x-1/2 place-items-center text-dim md:grid">
        <ArrowDown size={20} className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
