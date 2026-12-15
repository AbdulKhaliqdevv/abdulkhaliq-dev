import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { EDUCATION, EXPERIENCE } from "../data/content.js";
import { Scramble } from "./fx.jsx";

// A vertical timeline: entries alternate left and right of a centre line that fills up as you scroll.
export default function Log() {
  const reduce = useReducedMotion();
  const wrap = useRef(null);
  const entries = [
    ...EXPERIENCE.map((e) => ({ id: e.id, kind: "Work", title: e.role, org: `${e.org}, ${e.place}`, when: e.when, points: e.points })),
    ...EDUCATION.map((e) => ({ id: e.id, kind: "Education", title: e.title, org: e.org, when: e.when, points: e.note ? [e.note] : [] })),
  ];
  const n = entries.length;
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 70%", "end 60%"] });
  const [reached, setReached] = useState(reduce ? n : 0); // how many entries the line has reached
  useMotionValueEvent(scrollYProgress, "change", (v) => setReached(entries.filter((_, i) => v >= (i + 0.25) / n).length));

  return (
    <section id="log" className="px-5 py-14 md:px-12 md:py-20" aria-labelledby="log-title">
      <div className="mx-auto max-w-[1100px]">
        <p className="font-mono text-[13px] uppercase tracking-[0.3em] text-ice">03 / career log</p>
        <h2 id="log-title" className="mt-4 text-[clamp(2.4rem,6.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          <Scramble text="git log" className="block" /> <span className="grad-text">--career</span>
        </h2>

        <div ref={wrap} className="relative mt-16" data-fx="timeline">
          {/* the grey track and the blue line that fills as you scroll */}
          <span aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-white/12 md:left-1/2" />
          <motion.span aria-hidden="true" data-fx="timeline-fill" style={{ scaleY: reduce ? 1 : scrollYProgress }}
            className="absolute bottom-0 left-4 top-0 w-[3px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-neon via-arc to-ice shadow-[0_0_18px_rgba(59,139,255,.85)] md:left-1/2" />

          <ol className="relative grid gap-16 md:gap-28">
            {entries.map((e, i) => {
              const left = i % 2 === 0;
              const on = (reduce ? n : reached) > i; // with reduced motion every dot is lit at once
              const body = (
                <motion.div key="body" initial={{ opacity: 0, x: left ? -44 : 44 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-12%" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={left ? "md:text-right" : ""}>
                  <p className={`flex flex-wrap items-center gap-3 ${left ? "md:justify-end" : ""}`}>
                    <span className={`rounded-full border px-3 py-0.5 font-mono text-[11px] uppercase tracking-[0.18em] ${e.kind === "Work" ? "border-neon/50 text-glow" : "border-arc/50 text-arc"}`}>{e.kind}</span>
                    <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-ice md:hidden">{e.when}</span>
                  </p>
                  <h3 className="mt-3 text-[clamp(1.4rem,2.6vw,2rem)] font-bold leading-tight tracking-[-0.02em]">{e.title}</h3>
                  <p className="mt-1 text-[15px] text-dim">{e.org}</p>
                  {e.points.length > 0 && (
                    <ul className="mt-4 grid gap-2 text-[15px] leading-relaxed text-fg/85">
                      {e.points.map((pt) => (
                        <li key={pt} className={`flex gap-2.5 ${left ? "md:flex-row-reverse" : ""}`}><span className="mt-0.5 text-neon" aria-hidden="true">+</span><span>{pt}</span></li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              );
              const date = (
                <p key="date" className={`hidden pt-[1.15rem] font-mono text-[13px] uppercase tracking-[0.18em] text-ice md:block ${left ? "" : "md:text-right"}`}>{e.when}</p>
              );
              return (
                <li key={e.id} className="relative pl-11 md:grid md:grid-cols-2 md:gap-24 md:pl-0">
                  <span aria-hidden="true" data-fx="timeline-dot" data-on={on ? "true" : "false"}
                    className={`absolute left-4 top-1 h-4 w-4 -translate-x-1/2 rounded-full border-2 transition-all duration-500 md:left-1/2 ${on ? "border-neon bg-neon shadow-[0_0_20px_#3b8bff]" : "border-white/25 bg-void"}`} />
                  {left ? <>{body}{date}</> : <>{date}{body}</>}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
