import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { PROJECTS, WORK } from "../data/content.js";
import { Scramble } from "./fx.jsx";

function Card({ p, i, onOpen }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType === "touch") return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${px * 12}deg) rotateX(${-py * 12}deg) translateZ(0)`;
    ref.current.style.setProperty("--gx", `${(px + 0.5) * 100}%`);
    ref.current.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
  };
  const leave = () => ref.current && (ref.current.style.transform = "");
  return (
    <motion.li className="w-[78vw] shrink-0 snap-center sm:w-[360px]" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-5%" }} transition={{ delay: i * 0.07, duration: 0.7 }}>
      <button ref={ref} type="button" onClick={() => onOpen(p)} onPointerMove={move} onPointerLeave={leave} className="neon-border group relative block w-full rounded-3xl bg-panel/80 p-3 text-left transition-transform duration-200 ease-out" aria-label={`${p.title}. Open details`}>
        <span className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(260px circle at var(--gx,50%) var(--gy,50%), rgba(124,196,255,.22), transparent 60%)" }} aria-hidden="true" />
        <motion.img layoutId={`img-${p.id}`} src={p.image} width="1200" height="750" alt="" loading="lazy" draggable="false" className="aspect-[4/3] w-full rounded-2xl object-cover object-top" />
        <div className="p-3 pt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ice">0{i + 1} / {p.kind}</p>
          <motion.h3 layoutId={`title-${p.id}`} className="mt-2 text-[1.7rem] font-bold leading-tight tracking-tight">{p.title}</motion.h3>
          <p className="mt-3 line-clamp-3 text-[14px] leading-relaxed text-dim">{p.summary}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-glow">
            Open file <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </button>
    </motion.li>
  );
}

function Modal({ p, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!p) return undefined;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    const key = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", key);
    };
  }, [p, onClose]);
  return (
    <AnimatePresence>
      {p && (
        <motion.div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-void/85 p-4 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="modal-title" className="neon-border relative my-auto w-full max-w-3xl rounded-3xl bg-panel p-4 outline-none sm:p-6" initial={{ scale: 0.94, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 30 }}>
            <button type="button" onClick={onClose} aria-label="Close project" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-void/80 backdrop-blur transition-colors hover:bg-neon">
              <X size={18} />
            </button>
            <motion.img layoutId={`img-${p.id}`} src={p.image} width="1200" height="750" alt={`Screenshot of ${p.title}`} className="aspect-[16/10] w-full rounded-2xl object-cover object-top" />
            <div className="p-2 pt-6 sm:p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ice">{p.kind}</p>
              <motion.h3 layoutId={`title-${p.id}`} id="modal-title" className="mt-2 text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-tight tracking-tight">{p.title}</motion.h3>
              <h4 className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">What it is</h4>
              <p className="mt-2 text-[16px] leading-relaxed text-fg/90">{p.what}</p>
              <h4 className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">What you can do</h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {p.does.map((b) => (
                  <li key={b} className="flex gap-2.5 rounded-xl bg-white/5 px-4 py-3 text-[14px] leading-snug">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" aria-hidden="true" /> {b}
                  </li>
                ))}
              </ul>
              <h4 className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Built with</h4>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border border-ice/40 px-3 py-1 font-mono text-[12px] text-ice">{s}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-volt to-neon px-6 py-3 text-[14px] font-semibold text-white shadow-[0_0_30px_-6px_rgba(59,139,255,.9)]">
                  Visit live site <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                {p.repo ? (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className="neon-border inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold">GitHub</a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Gallery() {
  const track = useRef(null);
  const [open, setOpen] = useState(null);
  const [progress, setProgress] = useState(0);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  const onScroll = () => {
    const el = track.current;
    setProgress(el.scrollWidth - el.clientWidth > 0 ? el.scrollLeft / (el.scrollWidth - el.clientWidth) : 0);
  };
  const by = (dir) => track.current.scrollBy({ left: dir * 380, behavior: "smooth" });

  // drag to scroll with the mouse; clicks still open cards when the pointer did not move
  const down = (e) => {
    if (e.pointerType !== "mouse") return;
    drag.current = { down: true, x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const move = (e) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) d.moved = true;
    track.current.scrollLeft = d.left - dx;
  };
  const up = () => { drag.current.down = false; };
  const guardClick = (e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } };

  return (
    <section id="work" className="px-5 py-14 md:px-12 md:py-20" aria-labelledby="work-title">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[13px] uppercase tracking-[0.3em] text-ice">02 / project gallery</p>
            <h2 id="work-title" className="mt-4 text-[clamp(2.4rem,6.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
              <Scramble text="Selected" className="block" /> <span className="grad-text">builds.</span>
            </h2>
          </div>
          <div className="ml-auto flex gap-3" role="group" aria-label="Scroll the gallery">
            <button type="button" onClick={() => by(-1)} aria-label="Previous projects" className="neon-border grid h-12 w-12 place-items-center rounded-full transition-colors hover:bg-white/10"><ArrowLeft size={18} /></button>
            <button type="button" onClick={() => by(1)} aria-label="Next projects" className="neon-border grid h-12 w-12 place-items-center rounded-full transition-colors hover:bg-white/10"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>

      <ul ref={track} onScroll={onScroll} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onClickCapture={guardClick} className="no-scrollbar mx-auto mt-12 flex max-w-[1300px] cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-6 active:cursor-grabbing" aria-label="Projects" tabIndex={0}>
        {PROJECTS.map((p, i) => (
          <Card key={p.id} p={p} i={i} onOpen={setOpen} />
        ))}
      </ul>
      <div className="mx-auto mt-4 h-1 max-w-[1300px] overflow-hidden rounded-full bg-white/10" aria-hidden="true">
        <div className="h-full rounded-full bg-gradient-to-r from-glow to-ice" style={{ width: `${20 + progress * 80}%` }} />
      </div>

      <div className="mx-auto mt-24 max-w-[1300px]">
        <p className="font-mono text-[13px] uppercase tracking-[0.3em] text-glow">// work at InboxX.ai</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WORK.map((w, i) => (
            <motion.li key={w.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }} className="neon-border group rounded-2xl bg-panel/60 p-6 backdrop-blur-sm transition-colors hover:bg-panel">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">{w.kind}</p>
              <h3 className="glitch mt-3 text-[1.35rem] font-bold tracking-tight" data-text={w.name} tabIndex={0}>{w.name}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-dim">{w.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
      <Modal p={open} onClose={() => setOpen(null)} />
    </section>
  );
}
