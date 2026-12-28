"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { graphHeight, skillLayout } from "@/data/skillLayout";

export type SkillGroup = { title: string; icon: LucideIcon; family: Family; skills: string[] };
export type Family = keyof typeof families;

const families = {
  ai: { label: "AI and data", color: "#7dd3fc" },
  engineering: { label: "Engineering", color: "#6ee7b7" },
  delivery: { label: "Governance and delivery", color: "#fcd34d" },
};

// x, y: resting centre. dx, dy: current offset from it. tx, ty: offset it is heading for.
type Node = {
  el: HTMLElement;
  w: number;
  h: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
};
type Edge = { from: string; to: string; group: number; related: boolean };

// Space kept clear at the top of the window for the site header.
const HEADER = 90;

/** Bubble position on phone, tablet and desktop, read by .graph-node and .graph-group in globals.css. */
const place = (id: string) =>
  Object.fromEntries(skillLayout[id].flatMap(([x, y], i) => [[`--x${i}`, x], [`--y${i}`, y]])) as React.CSSProperties;

/** Skills float around their group. Links follow them, and hovering or tapping lights up what connects. */
export default function SkillGraph({ groups, related }: { groups: SkillGroup[]; related: [string, string][] }) {
  const root = useRef<HTMLDivElement>(null);
  const captionBox = useRef<HTMLDivElement>(null);
  const nodes = useRef(new Map<string, Node>());
  const lines = useRef<(SVGPathElement | null)[]>([]);
  // How far each group's links have grown, 0 to 1. Kept in a ref so they grow only once.
  const grown = useRef<number[]>([]);
  const drag = useRef<{ id: string; x: number; y: number; startX: number; startY: number; moved: boolean } | null>(null);
  const inView = useInView(root);
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const focus = hovered ?? pinned;

  const groupOf = useMemo(
    () => new Map(groups.flatMap((group, i) => [group.title, ...group.skills].map((id) => [id, i] as const))),
    [groups],
  );
  const edges = useMemo<Edge[]>(
    () => [
      ...related.map(([from, to]) => ({ from, to, group: groupOf.get(from)!, related: true })),
      ...groups.flatMap((group, i) => group.skills.map((to) => ({ from: group.title, to, group: i, related: false }))),
    ],
    [groups, related, groupOf],
  );

  // Everything one step away from the focused node; a focused group also reaches through its skills.
  const lit = useMemo(() => {
    if (!focus) return null;
    const group = groups[groupOf.get(focus)!];
    const start = focus === group.title ? [focus, ...group.skills] : [focus];
    const on = new Set([group.title, ...start]);
    for (const { from, to, related: cross } of edges) {
      if (!cross) continue;
      if (start.includes(from)) on.add(to);
      if (start.includes(to)) on.add(from);
    }
    return { focus, on, start };
  }, [focus, groups, groupOf, edges]);

  const current = useRef(lit);
  const refresh = useRef<(() => void) | null>(null);

  const partners = lit ? Array.from(lit.on).filter((id) => groupOf.get(id) !== groupOf.get(focus!)) : [];
  const caption = !focus
    ? ""
    : partners.length
      ? `${focus} connects to ${partners.join(", ")}.`
      : `${focus} is part of ${groups[groupOf.get(focus)!].title}.`;

  useEffect(() => {
    current.current = lit;
    refresh.current?.();
  }, [lit]);

  // Clicking anywhere else, or Escape, clears the selection. `pointerup` does not fire for a touch scroll.
  useEffect(() => {
    if (!pinned) return;
    const away = (event: PointerEvent) => {
      if (!(event.target instanceof Element && event.target.closest("[data-node]"))) setPinned(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPinned(null);
      setHovered(null);
    };
    document.addEventListener("pointerup", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerup", away);
      document.removeEventListener("keydown", escape);
    };
  }, [pinned]);

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const map = nodes.current;

    // Resting centres. Current offsets are subtracted, so this is safe to run mid-motion.
    const measure = () => {
      const origin = container.getBoundingClientRect();
      container.querySelectorAll<HTMLElement>("[data-node]").forEach((el) => {
        const old = map.get(el.dataset.node!);
        const box = el.getBoundingClientRect();
        const [ox = 0, oy = 0] = (el.style.translate || "").split(" ").map((v) => parseFloat(v) || 0);
        map.set(el.dataset.node!, {
          el,
          w: el.offsetWidth,
          h: el.offsetHeight,
          x: box.left + box.width / 2 - origin.left - ox,
          y: box.top + box.height / 2 - origin.top - oy,
          dx: old?.dx ?? 0,
          dy: old?.dy ?? 0,
          vx: 0,
          vy: 0,
          tx: old?.tx ?? 0,
          ty: old?.ty ?? 0,
        });
      });
    };

    // Lit bubbles that are off screen fly in next to the others, so every connection is visible at once.
    const aim = () => {
      const lit = current.current;
      map.forEach((node, id) => {
        if (id !== lit?.focus) node.tx = node.ty = 0; // the focused one stays under the pointer
      });
      if (!lit) return;
      const { top, width } = container.getBoundingClientRect();
      const floor = window.innerHeight - 30 - (captionBox.current?.offsetHeight ?? 0) - top;
      const shown = Array.from(lit.on, (id) => ({ id, node: map.get(id)! })).map(({ id, node }) => ({
        node,
        fixed: id === lit.focus,
        x: node.x + node.tx,
        y: node.y + node.ty,
      }));
      type Shown = (typeof shown)[number];
      const inside = ({ node, y }: Shown) =>
        Math.min(floor - node.h / 2, Math.max(HEADER - top + node.h / 2, y));
      if (shown.every((s) => s.fixed || inside(s) === s.y)) return;

      for (let round = 0; round < 400; round++) {
        for (const s of shown) {
          if (s.fixed) continue;
          s.x = Math.min(width - s.node.w / 2, Math.max(s.node.w / 2, s.x));
          s.y = inside(s);
        }
        for (let i = 0; i < shown.length; i++) {
          for (let j = i + 1; j < shown.length; j++) {
            const [a, b] = [shown[i], shown[j]];
            const x = (a.node.w + b.node.w) / 2 + 10 - Math.abs(a.x - b.x);
            const y = (a.node.h + b.node.h) / 2 + 10 - Math.abs(a.y - b.y);
            if (x <= 0 || y <= 0) continue;
            // Push apart along the shorter way out, sideways only when both fit side by side. Taking the
            // longer way now and then frees bubbles stuck against an edge.
            const detour = round < 300 && (round + i + j) % 5 === 0;
            const axis = x < y !== detour && a.node.w + b.node.w + 10 < width ? "x" : "y";
            const push = ((axis === "x" ? x : y) / (a.fixed || b.fixed ? 1 : 2)) * (a[axis] < b[axis] ? 1 : -1);
            if (!a.fixed) a[axis] -= push;
            if (!b.fixed) b[axis] += push;
          }
        }
      }
      for (const { node, fixed, x, y } of shown) {
        if (fixed) continue;
        node.tx = x - node.x;
        node.ty = y - node.y;
      }
    };

    const clusters = Array.from(container.querySelectorAll<HTMLElement>("[data-enter]"));
    let last = 0;

    const draw = (time: number) => {
      const elapsed = last ? time - last : 0;
      const step = elapsed / 700;
      const frames = Math.min(3, elapsed / 16.7); // same speed on 60 Hz and 120 Hz screens
      last = time;
      clusters.forEach((cluster, i) => {
        const shown = grown.current[i] ?? 0;
        grown.current[i] = reduceMotion ? 1 : cluster.hasAttribute("data-entered") ? Math.min(1, shown + step) : shown;
      });
      const at = new Map<string, [number, number]>();
      let index = 0;
      map.forEach((node, id) => {
        const phase = index++ * 1.7;
        const held = drag.current?.id === id;
        if (reduceMotion) {
          node.dx = node.tx;
          node.dy = node.ty;
        } else if (!held) {
          const damping = 0.8 ** frames;
          node.vx = (node.vx + (node.tx - node.dx) * 0.05 * frames) * damping;
          node.vy = (node.vy + (node.ty - node.dy) * 0.05 * frames) * damping;
          node.dx += node.vx * frames;
          node.dy += node.vy * frames;
        }
        const x = node.dx + (reduceMotion || held ? 0 : Math.sin(time / 1700 + phase) * 3);
        const y = node.dy + (reduceMotion || held ? 0 : Math.cos(time / 2100 + phase * 1.3) * 3);
        node.el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
        at.set(id, [node.x + x, node.y + y]);
      });
      edges.forEach((edge, i) => {
        const a = at.get(edge.from);
        const b = at.get(edge.to);
        const line = lines.current[i];
        if (!a || !b || !line) return;
        if (edge.related) {
          const bend = (b[0] - a[0]) * 0.12;
          line.setAttribute("d", `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2 + (a[1] - b[1]) * 0.12} ${(a[1] + b[1]) / 2 + bend} ${b[0]} ${b[1]}`);
          line.style.opacity = grown.current[edge.group] === 1 && grown.current[groupOf.get(edge.to)!] === 1 ? "" : "0";
        } else {
          const g = grown.current[edge.group];
          line.setAttribute("d", `M${a[0]} ${a[1]}L${a[0] + (b[0] - a[0]) * g} ${a[1] + (b[1] - a[1]) * g}`);
        }
      });
    };

    refresh.current = () => {
      aim();
      if (reduceMotion) draw(performance.now());
    };
    const resize = new ResizeObserver(() => {
      measure();
      aim();
      draw(performance.now());
    });
    measure();
    draw(performance.now());
    resize.observe(container);
    if (reduceMotion || !inView) return () => resize.disconnect();

    let frame = requestAnimationFrame(function loop(time) {
      draw(time);
      frame = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [edges, groupOf, inView, reduceMotion]);

  // Dragging is for a mouse only: on touch it would fight with scrolling the page.
  const nodeEvents = (id: string) => ({
    "data-node": id,
    onPointerEnter: (event: React.PointerEvent) => event.pointerType === "mouse" && !drag.current && setHovered(id),
    onPointerLeave: () => !drag.current && setHovered(null),
    onPointerDown: (event: React.PointerEvent) => {
      const node = nodes.current.get(id);
      if (event.pointerType !== "mouse" || event.button !== 0 || reduceMotion || !node) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = {
        id,
        x: event.clientX - node.dx,
        y: event.clientY - node.dy,
        startX: event.clientX,
        startY: event.clientY,
        moved: false,
      };
    },
    onPointerMove: (event: React.PointerEvent) => {
      const node = nodes.current.get(id);
      if (drag.current?.id !== id || !node) return;
      node.dx = event.clientX - drag.current.x;
      node.dy = event.clientY - drag.current.y;
      if (Math.hypot(event.clientX - drag.current.startX, event.clientY - drag.current.startY) > 6) drag.current.moved = true;
    },
    onLostPointerCapture: () => {
      // Cleared after the click event, which must know whether this was a drag.
      const ended = drag.current;
      setTimeout(() => drag.current === ended && (drag.current = null));
      setHovered(null);
    },
    onClick: () => !drag.current?.moved && setPinned(pinned === id ? null : id),
  });

  const dim = (id: string) => (!lit ? "" : lit.on.has(id) ? "z-10" : "opacity-25");

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-slate-300">
          {Object.values(families).map(({ label, color }) => (
            <li key={label} className="flex items-center gap-2">
              <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
              {label}
            </li>
          ))}
        </ul>
        <p className="text-[var(--text-secondary)]">Hover or tap a bubble to see what connects.</p>
      </div>
      <div ref={root} className="graph relative mt-8" style={Object.fromEntries(graphHeight.map((h, i) => [`--h${i}`, `${h}px`])) as React.CSSProperties}>
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none">
          {edges.map((edge, i) => {
            const on = lit && (lit.start.includes(edge.from) || lit.start.includes(edge.to)) && lit.on.has(edge.from) && lit.on.has(edge.to);
            return (
              <path
                key={`${edge.from}-${edge.to}`}
                ref={(el) => {
                  lines.current[i] = el;
                }}
                stroke={edge.related && !on ? "#94a3b8" : families[groups[edge.group].family].color}
                strokeWidth={on ? 2 : 1.25}
                strokeDasharray={edge.related ? "3 6" : undefined}
                strokeOpacity={on ? 0.95 : lit ? 0.08 : edge.related ? 0.3 : 0.4}
                className={`transition-[stroke-opacity,opacity] duration-300 ${edge.related && !on ? "max-md:hidden" : ""}`}
              />
            );
          })}
        </svg>

        {groups.map((group, index) => {
          const Icon = group.icon;
          const color = families[group.family].color;
          const bubble =
            "graph-node cursor-pointer select-none rounded-full bg-[#0c1829] transition-opacity duration-300 will-change-[translate]";

          return (
            <div key={group.title} data-enter="graph" className="graph-group" style={place(group.title)}>
              <h3>
                <button
                  type="button"
                  aria-pressed={pinned === group.title}
                  onFocus={(event) => event.currentTarget.matches(":focus-visible") && setHovered(group.title)}
                  onBlur={() => setHovered(null)}
                  {...nodeEvents(group.title)}
                  style={{ ...place(group.title), "--order": index % 3, borderColor: color, color } as React.CSSProperties}
                  className={`${bubble} grid h-[5.75rem] w-[5.75rem] content-center justify-items-center gap-1 border-2 px-1 text-center md:h-24 md:w-24 ${dim(group.title)}`}
                >
                  <Icon size={18} aria-hidden />
                  <span className="text-[0.6875rem] font-semibold leading-[0.875rem] text-white">{group.title}</span>
                </button>
              </h3>
              <ul>
                {group.skills.map((skill, i) => (
                  <li
                    key={skill}
                    {...nodeEvents(skill)}
                    style={{ ...place(skill), "--order": (index % 3) + 1 + i, borderColor: `${color}59` } as React.CSSProperties}
                    className={`${bubble} whitespace-nowrap border px-2.5 py-1 text-xs leading-[1.0625rem] text-slate-100 ${dim(skill)}`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Stays on screen while the visitor explores a graph taller than the window. */}
      <div ref={captionBox} aria-live="polite" className="pointer-events-none sticky bottom-5 z-10 mt-6 flex min-h-12 items-end justify-center">
        {caption && (
          <p className="max-w-2xl rounded-2xl border border-white/15 bg-[#0c1829] px-4 py-2 text-center text-xs leading-5 sm:px-5 sm:py-3 sm:text-sm sm:leading-6 text-white shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
