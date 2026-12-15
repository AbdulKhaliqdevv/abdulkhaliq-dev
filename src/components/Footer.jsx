import { ArrowUp, Download, Facebook, Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import XIcon from "./XIcon.jsx";
import LinktreeIcon from "./LinktreeIcon.jsx";
import { PROFILE } from "../data/content.js";

const EXPLORE = [["top", "Home"], ["skills", "Skills"], ["work", "Work"], ["log", "Career"], ["contact", "Contact"]];
const ONLINE = [
  [Github, "GitHub", PROFILE.github], [Linkedin, "LinkedIn", PROFILE.linkedin], [Instagram, "Instagram", PROFILE.instagram],
  [Facebook, "Facebook", PROFILE.facebook], [XIcon, "X", PROFILE.x], [LinktreeIcon, "All my links", PROFILE.linktree],
];
const HEAD = "font-mono text-[11px] uppercase tracking-[0.24em] text-dim";
const LINK = "inline-flex items-center gap-2.5 py-1.5 text-[15px] text-fg/85 transition-colors hover:text-glow";

export default function Footer({ go }) {
  return (
    <footer className="relative border-t border-white/10 bg-panel/30 px-5 pb-[5.25rem] pt-16 md:px-12 md:pb-10">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/70 to-transparent" />
      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
          <div>
            <img src="/brand/logo-on-dark.png" width="1400" height="277" alt="AK Dev" className="h-9 w-auto" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-dim">Web developer building business web and mobile applications end to end, from the interface to the API and the database.</p>
          </div>

          <nav aria-label="Footer">
            <h2 className={HEAD}>Explore</h2>
            <ul className="mt-4">
              {EXPLORE.map(([id, label]) => (
                <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }} className={LINK}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={HEAD}>Contact</h2>
            <ul className="mt-4">
              <li><a href={`mailto:${PROFILE.email}`} className={`${LINK} break-all`}><Mail size={16} aria-hidden="true" /> {PROFILE.email}</a></li>
              <li><a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${PROFILE.phone}`} className={LINK}><MessageCircle size={16} aria-hidden="true" /> {PROFILE.phone}</a></li>
              <li><a href={PROFILE.cv} download className={LINK}><Download size={16} aria-hidden="true" /> Download my CV</a></li>
            </ul>
          </div>

          <div>
            <h2 className={HEAD}>Elsewhere</h2>
            <ul className="mt-4">
              {ONLINE.map(([Icon, label, href]) => (
                <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className={LINK}><Icon size={16} aria-hidden="true" /> {label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:pr-20">
          <p className="font-mono text-[11px] text-dim sm:text-[12px]">&copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <button type="button" onClick={() => go("top")} className="order-first inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-panel/60 font-mono text-[12px] uppercase tracking-[0.16em] sm:order-none sm:h-auto sm:min-h-11 sm:w-auto sm:px-5 sm:py-2 transition-colors hover:border-neon hover:text-glow">
            <ArrowUp size={16} aria-hidden="true" /> <span className="sr-only sm:not-sr-only">Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
