import { BookOpen, Database, Hash, Network } from "lucide-react";
import {
  siBootstrap, siCss, siDocker, siDotnet, siGit, siGithub, siHtml5, siInstagram, siJavascript, siJsonwebtokens, siMongodb, siMysql,
  siN8n, siModelcontextprotocol, siNextdotjs, siPostgresql, siPostman, siReact, siRedis, siRedux, siStripe, siTailwindcss,
  siThreedotjs, siTypescript, siVercel, siVite, siWhatsapp,
} from "simple-icons";

// One icon per skill: brand glyphs from simple-icons, a neutral lucide icon where no brand glyph exists (C#, SQL Server, REST, RAG).
const BRAND = {
  HTML: siHtml5, CSS: siCss, JavaScript: siJavascript, TypeScript: siTypescript, React: siReact, "Next.js": siNextdotjs, Redux: siRedux, Vite: siVite,
  "Tailwind CSS": siTailwindcss, Bootstrap: siBootstrap, "Three.js": siThreedotjs, "ASP.NET Core": siDotnet, "Entity Framework": siDotnet, SignalR: siDotnet,
  JWT: siJsonwebtokens, Stripe: siStripe, PostgreSQL: siPostgresql, MySQL: siMysql, MongoDB: siMongodb, Redis: siRedis, n8n: siN8n, MCP: siModelcontextprotocol,
  WhatsApp: siWhatsapp, "Facebook and Instagram integration": siInstagram, Git: siGit, GitHub: siGithub, Docker: siDocker, Postman: siPostman, Vercel: siVercel,
};
const FALLBACK = { "C#": Hash, "REST APIs": Network, "SQL Server": Database, RAG: BookOpen };

// Inside an <svg>, centred on (cx, cy).
export function NodeIcon({ name, cx, cy, size = 16, color = "currentColor" }) {
  const b = BRAND[name];
  if (b) return <path d={b.path} fill={color} transform={`translate(${cx - size / 2} ${cy - size / 2}) scale(${size / 24})`} />;
  const Icon = FALLBACK[name] || Hash;
  return <Icon x={cx - size / 2} y={cy - size / 2} width={size} height={size} color={color} aria-hidden="true" />;
}

// In normal HTML (the cards on small screens).
export function SkillIcon({ name, size = 18, className = "" }) {
  const b = BRAND[name];
  if (b) return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false" className={className}><path d={b.path} /></svg>;
  const Icon = FALLBACK[name] || Hash;
  return <Icon size={size} aria-hidden="true" className={className} />;
}
