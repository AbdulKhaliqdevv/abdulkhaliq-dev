import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { STACK } from "../data/content.js";
import { Scramble } from "./fx.jsx";
import { NodeIcon, SkillIcon } from "./NodeIcon.jsx";
import { H, LABEL_SIZE, NODE_R, W, layout } from "../lib/constellation.js";

const COLORS = ["#7cc4ff", "#3b8bff", "#38bdf8", "#22d3ee", "#93c5fd"];

export default function Constellation() {
  const reduce = useReducedMotion();
  const groups = useMemo(() => layout().map((g) => ({ ...g, color: COLORS[g.index % COLORS.length] })), []);
  const [group, setGroup] = useState(null);
  const [node, setNode] = useState(null);
  const total = STACK.reduce((n, g) => n + g.items.length, 0);
  const dim = (g) => group && group !== g.group;

  return (
    <section id="skills" className="px-5 py-14 md:px-12 md:py-20" aria-labelledby="skills-title">
      <div className="mx-auto max-w-[1300px]">
        <p className="font-mono text-[13px] uppercase tracking-[0.3em] text-ice">01 / signal map</p>
        <h2 id="skills-title" className="mt-4 text-[clamp(2.4rem,6.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          <Scramble text={`${total} technologies,`} className="block" />
          <span className="grad-text block">5 constellations.</span>
        </h2>

        <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter constellations">
          <button type="button" aria-pressed={!group} onClick={() => setGroup(null)} className={`rounded-full border px-4 py-2 font-mono text-[12px] uppercase tracking-wider transition-colors ${!group ? "border-neon bg-neon/20 text-white" : "border-white/15 text-dim hover:text-fg"}`}>All</button>
          {groups.map((g) => (
            <button key={g.group} type="button" aria-pressed={group === g.group} onClick={() => setGroup(group === g.group ? null : g.group)} className={`rounded-full border px-4 py-2 font-mono text-[12px] uppercase tracking-wider transition-colors ${group === g.group ? "text-white" : "border-white/15 text-dim hover:text-fg"}`} style={group === g.group ? { borderColor: g.color, background: `${g.color}33` } : undefined}>
              {g.group}
            </button>
          ))}
        </div>

        {/* wide screens: the interactive map */}
        <div className="neon-border relative mt-8 hidden rounded-3xl bg-panel/50 p-2 backdrop-blur-sm lg:block">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Interactive map of my technologies grouped into five constellations. The same list is available below.">
            <defs>
              {groups.map((g) => (
                <radialGradient key={g.group} id={`glow-${g.index}`}>
                  <stop offset="0%" stopColor={g.color} stopOpacity="0.2" />
                  <stop offset="100%" stopColor={g.color} stopOpacity="0" />
                </radialGradient>
              ))}
            </defs>
            {/* faint lines between the five hubs */}
            {groups.map((g, i) => { const o = groups[(i + 1) % groups.length]; return <line key={`l${i}`} x1={g.hub.x} y1={g.hub.y} x2={o.hub.x} y2={o.hub.y} stroke="rgba(59,139,255,.16)" strokeDasharray="3 9" />; })}
            {groups.map((g) => (
              <g key={g.group} style={{ opacity: dim(g) ? 0.12 : 1, transition: "opacity .4s" }}>
                <circle cx={g.hub.x} cy={g.hub.y} r={g.glow} fill={`url(#glow-${g.index})`} pointerEvents="none" />
                {g.nodes.map((n) => (
                  <line key={n.id} x1={g.hub.x} y1={g.hub.y} x2={n.x} y2={n.y} stroke={g.color} strokeOpacity={node === n.id ? 0.95 : 0.3} strokeWidth={node === n.id ? 1.8 : 1} />
                ))}
                <g>
                  <rect x={g.hub.x - g.hub.w / 2} y={g.hub.y - 15} width={g.hub.w} height={30} rx={15} fill="#040814" stroke={g.color} strokeOpacity="0.85" />
                  <text x={g.hub.x} y={g.hub.y + 4} textAnchor="middle" fill={g.color} fontSize="11.5" fontFamily="JetBrains Mono Variable, monospace" letterSpacing="1.6" style={{ textTransform: "uppercase" }}>{g.group}</text>
                </g>
                {g.nodes.map((n, i) => {
                  const on = node === n.id;
                  return (
                    <g key={n.id} onPointerEnter={() => setNode(n.id)} onPointerLeave={() => setNode(null)} style={{ cursor: "pointer", "--d": `${(i % 5) * -0.9}s` }} className="skill-float">
                      <circle cx={n.x} cy={n.y} r={on ? NODE_R + 3 : NODE_R} fill="#0a1226" stroke={on ? "#fff" : g.color} strokeWidth={on ? 2 : 1.4} style={{ transition: "r .2s, stroke .2s" }} />
                      <NodeIcon name={n.item} cx={n.x} cy={n.y} size={on ? 18 : 16} color={on ? "#fff" : g.color} />
                      <text x={n.lx} y={n.ly} textAnchor={n.anchor} fill={on ? "#fff" : "rgba(232,240,255,.88)"} fontSize={LABEL_SIZE} fontWeight={on ? 700 : 500} fontFamily="Space Grotesk Variable, sans-serif" stroke="#040814" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round">{n.text}</text>
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>
        </div>

        {/* small screens: the same skills as icon cards (a map would be too small to read) */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
          {groups.map((g) => (
            <section key={g.group} aria-label={g.group} className="neon-border rounded-2xl bg-panel/60 p-5" style={{ opacity: dim(g) ? 0.35 : 1 }}>
              <h3 className="font-mono text-[12px] uppercase tracking-[0.2em]" style={{ color: g.color }}>{g.group}</h3>
              <ul className="mt-4 grid grid-cols-2 gap-2.5">
                {g.items.map((it) => (
                  <li key={it} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-void/50 px-3 py-2.5 text-[13.5px] font-medium">
                    <span style={{ color: g.color }}><SkillIcon name={it} size={17} /></span><span className="min-w-0 leading-tight">{it}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <ul className="sr-only">
          {STACK.map((g) => (
            <li key={g.group}>{g.group}: {g.items.join(", ")}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
