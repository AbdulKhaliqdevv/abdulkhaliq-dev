import { STACK } from "../data/content.js";

// Layout of the skills map. Pure maths, so it can be checked without a browser.
export const W = 1530;
export const H = 880;
export const NODE_R = 15;
export const LABEL_SIZE = 13;
const CHAR = 0.58; // average letter width as a fraction of the font size

// One hub per group: three on top, two below.
const HUBS = [[720, 270], [1195, 270], [1000, 690], [440, 690], [245, 270]];
const SHORT = { "Facebook and Instagram integration": "Meta integration" };
export const shortName = (n) => SHORT[n] || n;

// Rings around a hub. A big group uses two rings (alternating) so neighbouring labels never meet.
function rings(n) {
  if (n <= 5) return [122];
  if (n <= 8) return [128, 176];
  return [146, 204];
}

export function layout() {
  return STACK.map((g, gi) => {
    const [hx, hy] = HUBS[gi % HUBS.length];
    const rs = rings(g.items.length);
    const hubW = Math.max(100, g.group.length * 8.4 + 30);
    const nodes = g.items.map((item, i) => {
      const t = -Math.PI / 2 + (i / g.items.length) * Math.PI * 2 + (gi % 2 ? Math.PI / g.items.length : 0);
      const r = rs[i % rs.length];
      const x = hx + Math.cos(t) * r, y = hy + Math.sin(t) * r;
      const c = Math.cos(t), s = Math.sin(t);
      const text = shortName(item);
      const w = text.length * LABEL_SIZE * CHAR;
      let anchor = "middle", lx = x, ly = y;
      if (c > 0.4) { anchor = "start"; lx = x + NODE_R + 7; ly = y + 4.5; }
      else if (c < -0.4) { anchor = "end"; lx = x - NODE_R - 7; ly = y + 4.5; }
      else if (s < 0) { ly = y - NODE_R - 9; }
      else { ly = y + NODE_R + 19; }
      const x0 = anchor === "start" ? lx : anchor === "end" ? lx - w : lx - w / 2;
      return { id: `${g.group}:${item}`, item, text, x, y, anchor, lx, ly, box: [x0, ly - LABEL_SIZE + 2, x0 + w, ly + 3] };
    });
    return { ...g, index: gi, hub: { x: hx, y: hy, w: hubW }, nodes, glow: Math.max(...rs) + 70 };
  });
}

// Every pair of things that must not overlap: labels, node circles and hub pills.
export function collisions(groups = layout(), pad = 0) {
  const boxes = [];
  groups.forEach((g) => {
    boxes.push({ name: `hub ${g.group}`, b: [g.hub.x - g.hub.w / 2, g.hub.y - 15, g.hub.x + g.hub.w / 2, g.hub.y + 15] });
    g.nodes.forEach((n) => {
      boxes.push({ name: `label ${n.item}`, b: n.box });
      boxes.push({ name: `node ${n.item}`, b: [n.x - NODE_R, n.y - NODE_R, n.x + NODE_R, n.y + NODE_R] });
    });
  });
  const h = pad / 2;
  const hit = (a, b) => a[0] - h < b[2] + h && b[0] - h < a[2] + h && a[1] - h < b[3] + h && b[1] - h < a[3] + h;
  const out = [];
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a.name.startsWith("node") && b.name.startsWith("node")) { if (hit(a.b, b.b)) out.push([a.name, b.name]); continue; }
    if (a.name.slice(0, 4) === b.name.slice(0, 4) && a.name.startsWith("label") === false && a.name.startsWith("hub")) continue;
    if (a.name.replace(/^(label|node) /, "") === b.name.replace(/^(label|node) /, "")) continue; // a node and its own label touch on purpose
    if (hit(a.b, b.b)) out.push([a.name, b.name]);
  }
  const outside = boxes.filter(({ b }) => b[0] < 16 || b[1] < 16 || b[2] > W - 16 || b[3] > H - 16).map((x) => x.name);
  return { overlaps: out, outside };
}
