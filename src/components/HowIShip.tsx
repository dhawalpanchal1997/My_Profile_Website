"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Section from "@/components/Section";
import { hero } from "@/data/resumedata";

// Order follows hero.optimizeFor in resumedata.ts.
const [delivery, grounded, adoption, outcomes, safe, tools] = hero.optimizeFor;

// scale: the after bar as a percentage of the before bar.
const meters = [
  { label: "Insurance case, proof of concept", before: "1 hour", after: "5–7 min", scale: 10 },
  { label: "Test generation, parallel LLM calls", before: "20 min", after: "2 min", scale: 10 },
  { label: "Tokens per LLM call", before: "8K", after: "2K", scale: 25 },
];

const loopNodes = [
  [180, 80],
  [250, 150],
  [180, 220],
  [110, 150],
];

const cardClass =
  "ship-card relative grid content-start gap-6 rounded-[2rem] border border-white/10 bg-slate-950/50 p-4 sm:p-5";
const wideClass = `${cardClass} lg:col-span-2 lg:grid-cols-2 lg:items-center lg:gap-10`;
const panelClass =
  "grid min-h-64 place-items-center rounded-[1.5rem] border border-white/10 bg-white/[0.04] bg-[radial-gradient(circle_at_12%_0,rgba(125,211,252,0.16),transparent_60%)] p-3 sm:p-6 lg:min-h-[23rem]";
const svgClass = "h-auto w-full max-w-[27rem] overflow-visible font-mono";
const labelClass = "fill-white text-[17px] font-medium sm:text-[14.5px]";
const subClass = "fill-[var(--text-secondary)] text-[17px] sm:text-[14.5px]";
const stepClass = "flow-step relative rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3";

const card = {
  hidden: { opacity: 0, y: 56, scale: 0.96 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
};
const reveal = {
  variants: card,
  initial: "hidden",
  whileInView: "shown",
  viewport: { once: true, amount: 0.15 },
};

function Copy({ title, body }: { title: string; body: string[] }) {
  return (
    <div className="px-3 pb-3 lg:pr-6">
      <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">{title}</h3>
      {body.map((text) => (
        <p key={text} className="mt-3 max-w-xl text-base leading-7 text-[var(--text-secondary)]">
          {text}
        </p>
      ))}
    </div>
  );
}

export default function HowIShip() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.05 });
  const reduceMotion = useReducedMotion();

  // Feeds the light that follows the pointer across all four cards.
  const trackPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    for (const card of Array.from(event.currentTarget.querySelectorAll<HTMLElement>(".ship-card"))) {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    }
  };

  // MotionConfig only stops transforms, so line drawing needs its own reduced-motion case.
  const line = {
    hidden: { pathLength: 0 },
    shown: {
      pathLength: 1,
      transition: reduceMotion
        ? { duration: 0 }
        : { duration: 1.2, delay: 0.3, ease: "easeOut" as const },
    },
  };

  return (
    <Section id="how-i-ship" eyebrow="Approach" title="How I ship agentic systems.">
      <div
        ref={ref}
        onPointerMove={trackPointer}
        className={`ship-grid grid gap-4 lg:grid-cols-2 ${inView ? "motion-on" : ""}`}
      >
        <motion.article {...reveal} className={wideClass}>
          <div className={panelClass}>
            <svg
              viewBox="0 0 360 300"
              role="img"
              aria-label="A four-step loop: discover with users, prototype fast, evaluate with guardrails, integrate with existing tools. Measure sits at the center."
              className={svgClass}
              textAnchor="middle"
            >
              {loopNodes.map(([x, y], index) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="56" className="loop-orbit fill-none stroke-white/10" style={{ "--i": index } as React.CSSProperties} />
              ))}
              <motion.path
                variants={line}
                d="M180 80 250 150 180 220 110 150Z"
                className="fill-none stroke-sky-300/70"
                strokeWidth="1.5"
              />
              {loopNodes.map(([x, y], index) => (
                <circle
                  key={`${x}-${y}`}
                  cx={x}
                  cy={y}
                  r="6"
                  className="loop-node fill-[#020617] stroke-sky-200"
                  style={{ "--i": index } as React.CSSProperties}
                  strokeWidth="1.5"
                />
              ))}
              <circle cx="180" cy="80" r="5" className="loop-token fill-white" />
              <text x="180" y="38" className={labelClass}>Discover</text>
              <text x="180" y="57" className={subClass}>with users</text>
              <text x="308" y="146" className={labelClass}>Prototype</text>
              <text x="308" y="165" className={subClass}>fast</text>
              <text x="180" y="250" className={labelClass}>Evaluate</text>
              <text x="180" y="269" className={subClass}>+ guardrails</text>
              <text x="52" y="146" className={labelClass}>Integrate</text>
              <text x="52" y="165" className={subClass}>with tools</text>
              <text x="180" y="155" className={labelClass}>Measure</text>
            </svg>
          </div>
          <Copy title={adoption.title} body={[adoption.body, delivery.body]} />
        </motion.article>

        <motion.article {...reveal} className={cardClass}>
          <div className={panelClass}>
            <svg
              viewBox="0 0 360 230"
              role="img"
              aria-label="A case goes to the agent. If the agent is sure, the case is submitted. If it is unsure, a person reviews it."
              className={svgClass}
              textAnchor="middle"
              strokeWidth="1.5"
            >
              <g className="fill-none">
                <motion.path variants={line} d="M88 115H132" className="stroke-slate-400" />
                <motion.path variants={line} d="M208 115H230V55H248" className="stroke-sky-300" />
                <motion.path variants={line} d="M208 115H230V175H248" className="stroke-amber-400" />
              </g>
              <circle r="6" className="token-sure fill-sky-300" />
              <circle r="6" className="token-unsure fill-amber-400" />
              <g className="fill-[#0a1220]">
                <rect x="8" y="93" width="80" height="44" rx="10" className="stroke-slate-400" />
                <rect x="132" y="86" width="76" height="58" rx="10" className="stroke-slate-400" />
                <rect x="248" y="30" width="106" height="50" rx="10" className="box-sure stroke-sky-300" />
                <rect x="248" y="150" width="106" height="50" rx="10" className="box-unsure stroke-amber-400" />
              </g>
              <text x="48" y="120" className={labelClass}>Case</text>
              <text x="170" y="120" className={labelClass}>Agent</text>
              <text x="301" y="51" className={labelClass}>Sure</text>
              <text x="301" y="70" className={subClass}>submit</text>
              <text x="301" y="171" className={labelClass}>Unsure</text>
              <text x="301" y="190" className={subClass}>a person</text>
            </svg>
          </div>
          <Copy title={safe.title} body={[safe.body]} />
        </motion.article>

        <motion.article {...reveal} className={cardClass}>
          <div className={panelClass}>
            <div className="grid w-full gap-5 px-2">
              {meters.map((meter) => (
                <div key={meter.label}>
                  <p className="mb-2 text-sm font-medium text-white">{meter.label}</p>
                  {[
                    { name: "Before", text: meter.before, width: 100, color: "bg-amber-400" },
                    { name: "After", text: meter.after, width: meter.scale, color: "bg-sky-300" },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="grid grid-cols-[1fr_5rem] items-center gap-3 font-mono text-sm leading-6 text-slate-100"
                    >
                      <span
                        aria-hidden
                        className="block h-2 overflow-hidden rounded-full"
                        style={{ width: `${row.width}%` }}
                      >
                        <span
                          className={`race-bar block h-full rounded-full ${row.color}`}
                          style={{ width: `${10000 / row.width}%` }}
                        />
                      </span>
                      <span>
                        <span className="sr-only">{row.name}: </span>
                        {row.text}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
              <p className="text-xs text-[var(--text-secondary)]">
                Before, then after. Each pair is drawn to scale.
              </p>
            </div>
          </div>
          <Copy title={outcomes.title} body={[outcomes.body]} />
        </motion.article>

        <motion.article {...reveal} className={wideClass}>
          <div className={`${panelClass} lg:order-2`}>
            <ol className="grid w-full max-w-[27rem] gap-2 font-mono text-sm text-white">
              <li style={{ "--i": 0 } as React.CSSProperties} className={stepClass}>Teams request</li>
              <li style={{ "--i": 1 } as React.CSSProperties} className={stepClass}>
                Supervisor agent
                <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[var(--text-secondary)]">
                  <li>Company overview</li>
                  <li>IT landscape</li>
                  <li>AI agenda</li>
                  <li>Executive signals</li>
                </ul>
              </li>
              <li style={{ "--i": 2 } as React.CSSProperties} className={stepClass}>Dossier synthesis + PII guardrails</li>
              <li style={{ "--i": 3 } as React.CSSProperties} className="flow-step relative rounded-xl border border-sky-300/70 bg-slate-950/60 px-4 py-3">
                SharePoint document
              </li>
            </ol>
          </div>
          <Copy title={tools.title} body={[tools.body, grounded.body]} />
        </motion.article>
      </div>
    </Section>
  );
}
