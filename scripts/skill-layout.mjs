// Places the Capabilities bubbles and writes src/data/skillLayout.ts.
// Run after changing a skill, group or link in Skills.tsx: node scripts/skill-layout.mjs
import { readFileSync, writeFileSync } from "node:fs";

const source = readFileSync("src/components/Skills.tsx", "utf8");
const groups = [...source.matchAll(/title: "([^"]+)",\s+icon: \w+,\s+family: "(\w+)",\s+skills: \[([^\]]+)\]/g)].map(
  ([, title, family, skills]) => ({ title, family, skills: [...skills.matchAll(/"([^"]+)"/g)].map((m) => m[1]) }),
);
const related = [...source.matchAll(/^  \["([^"]+)", "([^"]+)"\],$/gm)].map((m) => [m[1], m[2]]);

// Width is the narrowest the graph gets in that layout. Positions are stored as a share of it.
const layouts = {
  phone: { width: 272, height: 2440, hub: 92, cols: 1, apart: 270, seeds: 150 },
  tablet: { width: 704, height: 1120, hub: 96, cols: 2, apart: 270, seeds: 250 },
  desktop: { width: 1152, height: 740, hub: 96, cols: 4, apart: 330, seeds: 500 },
};
const GAP = 9; // room for two neighbours to float towards each other

// Bubble width at 12px Inter, a little generous, plus padding and border.
const wide = (label) =>
  [...label].reduce((sum, c) => sum + (/[A-Z&]/.test(c) ? 8.3 : /[mw]/.test(c) ? 10 : /[ijlft.,/ ]/.test(c) ? 3.9 : 7), 24);

const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

function solve({ width, height, hub, cols, apart }, seed) {
  const rand = random(seed);
  const rows = Math.ceil(groups.length / cols);
  const nodes = [];
  // Phones keep the groups in reading order; wider layouts shuffle them.
  const slots = groups.map((_, i) => i);
  if (cols > 1) slots.sort(() => rand() - 0.5);
  groups.forEach((group, g) => {
    const x = ((slots[g] % cols) + 0.15 + rand() * 0.7) * (width / cols);
    const y = (Math.floor(slots[g] / cols) + 0.15 + rand() * 0.7) * (height / rows);
    nodes.push({ id: group.title, g, hub: true, w: hub, h: hub, x, y });
    const turn = rand() * 6.28;
    const order = group.skills.map((id) => [rand(), id]).sort((a, b) => a[0] - b[0]);
    order.forEach(([, id], i) => {
      const angle = turn + (i / order.length) * 6.28;
      nodes.push({ id, g, w: wide(id), h: 27, x: x + Math.cos(angle) * 90, y: y + Math.sin(angle) * 90 });
    });
  });
  const by = new Map(nodes.map((n) => [n.id, n]));
  const pull = (a, b, rest, k) => {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = ((d - rest) / d) * k;
    a.x += dx * f; a.y += dy * f; b.x -= dx * f; b.y -= dy * f;
  };
  const steps = cols === 1 ? 1600 : 700;
  const stubborn = cols === 1 ? 0.2 : 0; // only the narrow layout jams
  for (let s = 0; s < steps; s++) {
    const heat = Math.max(0, 1 - s / (steps * 0.6));
    if (heat) {
      for (const n of nodes) if (!n.hub) pull(by.get(groups[n.g].title), n, hub / 2 + 42, 0.1 * heat);
      for (const [a, b] of related) pull(by.get(a), by.get(b), 120, 0.006 * heat);
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          if (a.hub && b.hub) {
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < apart) pull(a, b, apart, 0.03 * heat);
          } else if (a.g === b.g && !a.hub) {
            // Spread a group's skills around it.
            if (Math.hypot(a.x - b.x, a.y - b.y) < 150) pull(a, b, 150, 0.05 * heat);
          } else if (a.g !== b.g && Math.hypot(a.x - b.x, a.y - b.y) < 140) pull(a, b, 140, 0.03 * heat);
        }
    }
    for (let i = 0; i < nodes.length; i++)
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const ox = (a.w + b.w) / 2 + GAP - Math.abs(a.x - b.x), oy = (a.h + b.h) / 2 + GAP - Math.abs(a.y - b.y);
        if (ox <= 0 || oy <= 0) continue;
        // Now and then take the longer way out, or bubbles jam against the edges.
        if (ox < oy !== (rand() < stubborn && s < steps * 0.85) && a.w + b.w + 2 * GAP < width) { const p = (ox / 2) * (a.x < b.x ? 1 : -1) * 0.7; a.x -= p; b.x += p; }
        else { const p = (oy / 2) * (a.y < b.y ? 1 : -1) * 0.7; a.y -= p; b.y += p; }
      }
    for (const n of nodes) {
      n.x = Math.min(width - n.w / 2 - 3, Math.max(n.w / 2 + 3, n.x));
      n.y = Math.min(height - n.h / 2, Math.max(n.h / 2, n.y));
    }
  }
  // Lower is better: overlaps, long links, links that run behind another bubble, and bubbles sharing a line.
  let cost = 0, overlaps = 0, behind = 0, aligned = 0;
  for (let i = 0; i < nodes.length; i++)
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const ox = (a.w + b.w) / 2 + 6 - Math.abs(a.x - b.x), oy = (a.h + b.h) / 2 + 6 - Math.abs(a.y - b.y);
      if (ox > 0 && oy > 0) overlaps++;
      if (a.g === b.g && !a.hub && Math.abs(a.x - b.x) < 12) aligned++;
      if (a.g === b.g && !a.hub && Math.abs(a.y - b.y) < 6) aligned++;
    }
  for (const n of nodes) {
    if (n.hub) continue;
    const h = by.get(groups[n.g].title);
    cost += Math.hypot(h.x - n.x, h.y - n.y);
    for (const o of nodes) {
      if (o === n || o === h) continue;
      for (let t = 0.1; t < 1; t += 0.1)
        if (Math.abs(h.x + (n.x - h.x) * t - o.x) < o.w / 2 && Math.abs(h.y + (n.y - h.y) * t - o.y) < o.h / 2) { behind++; break; }
    }
  }
  for (const [a, b] of related) cost += 0.25 * Math.hypot(by.get(a).x - by.get(b).x, by.get(a).y - by.get(b).y);
  return { nodes, overlaps, behind, aligned, cost: cost + overlaps * 5000 + behind * 250 + aligned * 60 };
}

const best = Object.entries(layouts).map(([name, layout]) => {
  let top;
  for (let seed = 1; seed <= layout.seeds; seed++) {
    const result = solve(layout, seed);
    if (!top || result.cost < top.cost) top = result;
  }
  console.log(name, { overlaps: top.overlaps, behind: top.behind, aligned: top.aligned, cost: Math.round(top.cost) });
  if (top.overlaps) process.exitCode = 1;
  // Trim empty space above and below.
  const up = Math.min(...top.nodes.map((n) => n.y - n.h / 2)) - 4;
  for (const n of top.nodes) n.y -= up;
  const height = Math.ceil(Math.max(...top.nodes.map((n) => n.y + n.h / 2)) + 4);
  return { ...layout, height, at: new Map(top.nodes.map((n) => [n.id, n])) };
});

const lines = groups.flatMap((group) => [group.title, ...group.skills]).map(
  (id) => `  ${JSON.stringify(id)}: [${best.map((l) => `[${((l.at.get(id).x / l.width) * 100).toFixed(1)}, ${Math.round(l.at.get(id).y)}]`).join(", ")}],`,
);
writeFileSync(
  "src/data/skillLayout.ts",
  `// Generated by scripts/skill-layout.mjs. Do not edit by hand.
// Height of the graph on phone, tablet and desktop.
export const graphHeight = [${best.map((l) => l.height).join(", ")}];

// Centre of each bubble on phone, tablet and desktop: [% from the left, px from the top].
export const skillLayout: Record<string, [number, number][]> = {
${lines.join("\n")}
};
`,
);
