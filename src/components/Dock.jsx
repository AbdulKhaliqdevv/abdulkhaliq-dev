import { motion } from "framer-motion";
import { Home, LayoutGrid, Mail, Sparkles, Terminal } from "lucide-react";
import { useActiveSection } from "./fx.jsx";

export const SECTIONS = [
  { id: "top", label: "Home", Icon: Home },
  { id: "skills", label: "Skills", Icon: Sparkles },
  { id: "work", label: "Work", Icon: LayoutGrid },
  { id: "log", label: "Log", Icon: Terminal },
  { id: "contact", label: "Contact", Icon: Mail },
];

// Floating dock: top of the screen on desktop, bottom on phones.
export default function Dock({ go }) {
  const active = useActiveSection(SECTIONS.map((s) => s.id));
  return (
    <nav aria-label="Primary" className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 md:bottom-auto md:top-5">
      <ul className="neon-border flex items-center gap-1 rounded-full bg-panel/80 p-1.5 shadow-[0_0_40px_-8px_rgba(59,139,255,.6)] backdrop-blur-xl">
        {SECTIONS.map(({ id, label, Icon }) => (
          <li key={id}>
            <a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }} aria-current={active === id ? "true" : undefined} aria-label={label} className={`relative flex h-11 items-center gap-2 rounded-full px-3.5 text-[13px] font-medium transition-colors md:px-4 ${active === id ? "text-white" : "text-dim hover:text-fg"}`}>
              {active === id && <motion.span layoutId="dock-pill" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-volt to-neon" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <Icon size={17} aria-hidden="true" />
              <span className={active === id ? "inline" : "hidden md:inline"}>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
