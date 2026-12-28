"use client";

import { createContext, useContext, type ReactNode } from "react";
import { motion, useReducedMotion, type SVGMotionProps } from "framer-motion";

/* One drawing per problem, keyed by scenario id. Every part runs on the same loop, and `t` gives
   the moments (0 to 1) of its keyframes. The last keyframe is what a still scene shows. */
const LOOP = 8;
const SKY = "#7dd3fc";
const AMBER = "#fbbf24";
const DIM = "rgba(255,255,255,0.22)";
const PANEL = "#0f1d30";

const Playing = createContext(false);

type Frames = Record<string, (number | string)[]>;
type Timed = { t: number[]; to: Frames };

function useFrames({ t, to }: Timed) {
  const playing = useContext(Playing);
  const pick = (index: number) => Object.fromEntries(Object.entries(to).map(([key, frames]) => [key, frames.at(index)!]));
  return {
    // `initial={false}` would jump to the last keyframe and skip the loop.
    initial: playing ? pick(0) : (false as const),
    animate: playing ? to : pick(-1),
    transition: playing ? { duration: LOOP, times: t, repeat: Infinity, ease: "easeInOut" as const } : { duration: 0 },
  };
}

function G({ t, to, ...props }: Timed & Omit<SVGMotionProps<SVGGElement>, "to">) {
  return <motion.g {...useFrames({ t, to })} {...props} />;
}

function Path({ t, to, ...props }: Timed & Omit<SVGMotionProps<SVGPathElement>, "to">) {
  return <motion.path fill="none" {...useFrames({ t, to })} {...props} />;
}

/** Appears at moment `at` and stays. */
function Show({ at, children }: { at: number; children: ReactNode }) {
  return (
    <G t={[0, at, at + 0.05, 1]} to={{ opacity: [0, 0, 1, 1], scale: [0.7, 0.7, 1, 1] }}>
      {children}
    </G>
  );
}

function Label({ x, y, children, fill = "#cbd5e1", anchor = "middle", size = 13 }: {
  x: number; y: number; children: ReactNode; fill?: string; anchor?: "start" | "middle" | "end"; size?: number;
}) {
  return (
    <text x={x} y={y} fill={fill} textAnchor={anchor} fontSize={size} fontWeight={500}>
      {children}
    </text>
  );
}

const box = { fill: PANEL, stroke: DIM, strokeWidth: 1.5 };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** A scan reads the document, fields fly into the mainframe, and a mismatch stops for a person. */
function InsuranceCase() {
  const widths = [70, 52, 64, 44];
  return (
    <>
      <rect x="10" y="8" width="104" height="142" rx="8" {...box} />
      {widths.map((w, i) => (
        <rect key={i} x="24" y={30 + i * 28} width={w} height="8" rx="4" fill={DIM} />
      ))}
      <G t={[0, 0.04, 0.3, 0.33, 1]} to={{ y: [0, 0, 126, 126, 126], opacity: [0, 1, 1, 0, 0] }}>
        <rect x="4" y="12" width="116" height="3" rx="1.5" fill={SKY} />
        <rect x="10" y="0" width="104" height="12" fill={SKY} opacity="0.18" />
      </G>
      <Label x={62} y={172}>Document</Label>

      <rect x="196" y="8" width="154" height="116" rx="8" fill="#04110d" stroke={DIM} strokeWidth="1.5" />
      <Label x={208} y={27} anchor="start" size={12} fill="#86efac">MAINFRAME</Label>
      {widths.map((w, i) => {
        const start = 0.08 + i * 0.07;
        const mismatch = i === 3;
        return (
          <g key={i}>
            <G
              t={[0, start, start + 0.18, start + 0.2, 1]}
              to={{ x: [0, 0, 184, 184, 184], y: [0, 0, 10 - i * 7, 10 - i * 7, 10 - i * 7], opacity: [0, 1, 1, 0, 0] }}
            >
              <rect x="24" y={30 + i * 28} width={w} height="8" rx="4" fill={SKY} />
            </G>
            <G t={[0, start + 0.19, start + 0.27, 1]} to={{ scaleX: [0, 0, 1, 1] }} style={{ originX: 0 }}>
              <rect x="208" y={40 + i * 21} width={w + 30} height="8" rx="2" fill={mismatch ? AMBER : "#4ade80"} />
            </G>
          </g>
        );
      })}
      <Show at={0.64}>
        <rect x="196" y="138" width="154" height="34" rx="17" fill="#3a2705" stroke={AMBER} strokeWidth="1.5" />
        <Label x={273} y={160} fill="#fde68a">Human review</Label>
      </Show>
    </>
  );
}

/** Two weeks of days empty out while the dossier assembles itself. */
function AccountDossier() {
  const parts = ["Research", "Plan", "Strategy", "Next actions"];
  return (
    <>
      <path d="M10 18a8 8 0 0 1 8-8h134a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H34l-14 12V50h-2a8 8 0 0 1-8-8z" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.5" />
      <Label x={85} y={35} fill="#e0e7ff">Research this account</Label>
      {range(10).map((i) => (
        <g key={i}>
          <rect x={10 + (i % 5) * 31} y={82 + Math.floor(i / 5) * 31} width="25" height="25" rx="5" fill="none" stroke={DIM} strokeWidth="1.5" />
          <G t={[0, 0.14 + i * 0.05, 0.19 + i * 0.05, 1]} to={{ opacity: [1, 1, 0, 0], scale: [1, 1, 0.3, 0.3] }}>
            <rect x={10 + (i % 5) * 31} y={82 + Math.floor(i / 5) * 31} width="25" height="25" rx="5" fill={AMBER} />
          </G>
        </g>
      ))}
      <Label x={85} y={164}>1–2 weeks by hand</Label>

      <rect x="212" y="8" width="136" height="138" rx="8" fill="#eaf4fb" />
      {parts.map((part, i) => (
        <G
          key={part}
          t={[0, 0.14 + i * 0.13, 0.26 + i * 0.13, 1]}
          to={{ x: [-120, -120, 0, 0], y: [20 - i * 24, 20 - i * 24, 0, 0], opacity: [0, 0, 1, 1], rotate: [-14, -14, 0, 0] }}
        >
          <rect x="221" y={17 + i * 31} width="118" height="26" rx="5" fill={["#bae6fd", "#a5d8f3", "#8ecbec", "#7dd3fc"][i]} />
          <Label x={230} y={35 + i * 31} anchor="start" fill="#0c2a40">{part}</Label>
        </G>
      ))}
      <Label x={280} y={170}>SharePoint</Label>
    </>
  );
}

/** The supervisor's dial turns to the right expert, or to a person. */
function AssistantRouter() {
  const spots = range(6).map((i) => {
    const angle = ((i * 60 - 90) * Math.PI) / 180;
    return [92 + Math.round(66 * Math.cos(angle)), 90 + Math.round(66 * Math.sin(angle))];
  });
  return (
    <>
      <circle cx="92" cy="90" r="66" fill="none" stroke={DIM} strokeWidth="1.5" strokeDasharray="3 6" />
      <G t={[0, 0.08, 0.26, 0.5, 0.68, 1]} to={{ rotate: [0, 0, 420, 420, 840, 840] }}>
        <circle cx="92" cy="90" r="60" fill="transparent" />
        <path d="M86 90L92 42l6 48z" fill={SKY} />
      </G>
      <circle cx="92" cy="90" r="15" fill={PANEL} stroke={SKY} strokeWidth="2" />
      {spots.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="13" fill={PANEL} stroke={i === 2 ? AMBER : SKY} strokeWidth="1.5" />
          {i === 2 ? (
            <path d={`M${x - 6} ${y + 7}a6 6 0 0 1 12 0zM${x - 3} ${y - 3}a3 3 0 1 0 6 0a3 3 0 1 0-6 0`} fill={AMBER} />
          ) : (
            <rect x={x - 4} y={y - 4} width="8" height="8" rx="2" fill={SKY} />
          )}
        </g>
      ))}
      <G t={[0, 0.26, 0.3, 0.44, 0.5, 1]} to={{ opacity: [0, 0, 1, 1, 0, 0], scale: [0.6, 0.6, 1.25, 1.25, 1, 1] }}>
        <circle cx={spots[1][0]} cy={spots[1][1]} r="16" fill="none" stroke={SKY} strokeWidth="4" />
      </G>
      <G t={[0, 0.68, 0.72, 1]} to={{ opacity: [0, 0, 1, 1], scale: [0.6, 0.6, 1.25, 1.25] }}>
        <circle cx={spots[2][0]} cy={spots[2][1]} r="16" fill="none" stroke={AMBER} strokeWidth="4" />
      </G>
      <Show at={0.32}>
        <rect x="196" y="22" width="154" height="58" rx="10" fill="#0c3049" stroke={SKY} strokeWidth="1.5" />
        <Label x={210} y={46} anchor="start" fill="#fff">Answer</Label>
        <Label x={210} y={66} anchor="start">with evidence</Label>
      </Show>
      <Show at={0.74}>
        <rect x="196" y="98" width="154" height="58" rx="10" fill="#3a2705" stroke={AMBER} strokeWidth="1.5" />
        <Label x={210} y={122} anchor="start" fill="#fff">Not sure?</Label>
        <Label x={210} y={142} anchor="start" fill="#fde68a">Goes to an expert</Label>
      </Show>
    </>
  );
}

/** HR moves the rubric sliders, and the candidate's shape follows. */
function HiringRubric() {
  const names = ["Skills", "Experience", "Social", "CV match"];
  const t = [0, 0.15, 0.35, 0.55, 0.75, 1];
  // One row per moment, one value (0 to 1) per name. The shape is illustrative.
  const levels = [
    [0.3, 0.3, 0.3, 0.3],
    [0.9, 0.3, 0.3, 0.3],
    [0.9, 0.75, 0.3, 0.3],
    [0.9, 0.75, 0.6, 0.3],
    [0.9, 0.75, 0.6, 0.85],
    [0.9, 0.75, 0.6, 0.85],
  ];
  const shape = ([a, b, c, d]: number[]) =>
    `M84 ${90 - 72 * a}L${84 + 72 * b} 90L84 ${90 + 72 * c}L${84 - 72 * d} 90Z`;
  return (
    <>
      {[1, 0.66, 0.33].map((r) => (
        <path key={r} d={shape([r, r, r, r])} fill="none" stroke={DIM} strokeWidth="1.5" />
      ))}
      <path d="M84 18V162M12 90H156" stroke={DIM} strokeWidth="1" />
      <Path t={t} to={{ d: levels.map(shape) }} fill="rgba(125,211,252,0.35)" stroke={SKY} strokeWidth="3" strokeLinejoin="round" />
      {names.map((name, i) => (
        <g key={name}>
          <Label x={196} y={22 + i * 42} anchor="start">{name}</Label>
          <rect x="196" y={32 + i * 42} width="154" height="4" rx="2" fill={DIM} />
          <G t={t} to={{ x: levels.map((row) => row[i] * 140) }}>
            <circle cx="203" cy={34 + i * 42} r="7" fill="#fff" stroke={SKY} strokeWidth="3" />
          </G>
        </g>
      ))}
    </>
  );
}

/** Files break into chunks, chunks scatter by meaning, and a query pulls out the nearest ones. */
function RagRetrieval() {
  const files = ["PDF", "Word", "Excel", "Git"];
  const near = [[262, 76], [288, 92], [258, 106], [284, 64]];
  const far = [[168, 34], [196, 60], [160, 92], [206, 128], [176, 150], [238, 24], [322, 30], [340, 72], [330, 128], [298, 152], [240, 156], [212, 92]];
  const chunks = [...near, ...far];
  return (
    <>
      {files.map((file, i) => (
        <g key={file}>
          <path d={`M10 ${12 + i * 41}h44l12 12v20H10z`} {...box} />
          <Label x={36} y={35 + i * 41} size={12}>{file}</Label>
        </g>
      ))}
      {chunks.map(([x, y], i) => {
        const start = 0.05 + i * 0.018;
        const fromY = 28 + (i % 4) * 41;
        const hit = i < near.length;
        return (
          <G
            key={i}
            t={[0, start, start + 0.2, 0.62, 0.68, 1]}
            to={{
              x: [40 - x, 40 - x, 0, 0, 0, 0],
              y: [fromY - y, fromY - y, 0, 0, 0, 0],
              opacity: [0, 1, 1, 1, hit ? 1 : 0.35, hit ? 1 : 0.35],
              scale: [1, 1, 1, 1, hit ? 1.5 : 1, hit ? 1.5 : 1],
            }}
          >
            <rect x={x - 5} y={y - 5} width="10" height="10" rx="2.5" fill={hit ? SKY : "#64748b"} />
          </G>
        );
      })}
      <G t={[0, 0.46, 0.62, 1]} to={{ scale: [0, 0, 1, 1], opacity: [0, 1, 1, 1] }}>
        <circle cx="272" cy="85" r="42" fill="rgba(251,191,36,0.1)" stroke={AMBER} strokeWidth="2" />
      </G>
      {near.map(([x, y], i) => (
        <Path key={i} d={`M272 85L${x} ${y}`} t={[0, 0.62, 0.7, 1]} to={{ pathLength: [0, 0, 1, 1], opacity: [0, 0, 1, 1] }} stroke={AMBER} strokeWidth="2" />
      ))}
      <Show at={0.44}>
        <circle cx="272" cy="85" r="5" fill={AMBER} />
        <Label x={272} y={144} fill="#fde68a">Query</Label>
      </Show>
    </>
  );
}

/** One story fans out, all lanes run at once, and coverage climbs. */
function ParallelTests() {
  const lanes = [20, 54, 88, 122, 156];
  return (
    <>
      <rect x="6" y="66" width="62" height="46" rx="8" {...box} />
      <Label x={37} y={86}>User</Label>
      <Label x={37} y={102}>story</Label>
      {lanes.map((y, i) => (
        <g key={y}>
          <Path d={`M68 89C96 89 88 ${y} 116 ${y}`} t={[0, 0.06, 0.2, 1]} to={{ pathLength: [0, 0, 1, 1] }} stroke={SKY} strokeWidth="2" />
          <rect x="116" y={y - 8} width="120" height="16" rx="5" fill={PANEL} stroke={DIM} strokeWidth="1.5" />
          <G t={[0, 0.2, 0.5 + (i % 3) * 0.05, 1]} to={{ scaleX: [0, 0, 1, 1] }} style={{ originX: 0 }}>
            <rect x="118" y={y - 6} width="116" height="12" rx="4" fill={SKY} />
          </G>
          <Show at={0.5 + (i % 3) * 0.05}>
            <path d={`M170 ${y}l5 5l9-10`} fill="none" stroke="#082f49" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </Show>
          <Path d={`M236 ${y}C262 ${y} 254 89 278 89`} t={[0, 0.5, 0.62, 1]} to={{ pathLength: [0, 0, 1, 1], opacity: [0, 0, 1, 1] }} stroke={SKY} strokeWidth="2" />
        </g>
      ))}
      <rect x="284" y="18" width="62" height="118" rx="8" {...box} />
      <G t={[0, 0.58, 0.82, 1]} to={{ scaleY: [0.4, 0.4, 1, 1] }} style={{ originY: 1 }}>
        <rect x="287" y="33" width="56" height="100" rx="6" fill="#0284c7" />
      </G>
      <Show at={0.8}><Label x={315} y={88} fill="#fff" size={14}>85–90%</Label></Show>
      <Label x={315} y={158}>Coverage</Label>
    </>
  );
}

/** Adoption spreads from one tester through the crowd while manual work shrinks. */
function TesterAdoption() {
  return (
    <>
      {range(50).map((i) => {
        const col = i % 10;
        const row = Math.floor(i / 10);
        const start = 0.05 + Math.hypot(col - 2, row - 2) * 0.075;
        const x = 20 + col * 35.5;
        const y = 14 + row * 24;
        const person = `M${x - 4} ${y - 4}a4 4 0 1 0 8 0a4 4 0 1 0-8 0M${x - 8} ${y + 9}a8 7 0 0 1 16 0z`;
        return (
          <g key={i}>
            <path d={person} fill="#334155" />
            <G t={[0, start, start + 0.04, start + 0.08, 1]} to={{ opacity: [0, 0, 1, 1, 1], scale: [1, 1, 1.5, 1, 1] }}>
              <path d={person} fill={SKY} />
            </G>
          </g>
        );
      })}
      <Label x={10} y={148} anchor="start">Manual artifact prep</Label>
      <Label x={350} y={148} anchor="end" fill="#fde68a">40–50% less</Label>
      <rect x="10" y="158" width="340" height="10" rx="5" fill="#334155" />
      <G t={[0, 0.15, 0.75, 1]} to={{ scaleX: [1, 1, 0.55, 0.55] }} style={{ originX: 0 }}>
        <rect x="10" y="158" width="340" height="10" rx="5" fill={AMBER} />
      </G>
    </>
  );
}

/** Many endpoints stream records at once into one store that fills up. */
function RecordStream() {
  return (
    <>
      {range(7).map((i) => {
        const y = 16 + i * 22;
        const d = `M34 ${y}H120C190 ${y} 176 ${66 + i * 6} 254 ${66 + i * 6}`;
        const distance = -(720 + (i % 3) * 240);
        return (
          <g key={i}>
            <circle cx="22" cy={y} r="7" fill={PANEL} stroke={SKY} strokeWidth="2" />
            <path d={d} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="6" />
            <Path d={d} t={[0, 1]} to={{ strokeDashoffset: [0, distance] }} stroke={i % 2 ? "#38bdf8" : "#bae6fd"} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 11 8 20" />
          </g>
        );
      })}
      <rect x="258" y="30" width="88" height="106" fill={PANEL} />
      <G t={[0, 0.05, 0.88, 1]} to={{ scaleY: [0.05, 0.05, 1, 1] }} style={{ originY: 1 }}>
        <rect x="258" y="44" width="88" height="92" fill="#0284c7" />
      </G>
      <ellipse cx="302" cy="136" rx="44" ry="10" fill="#0284c7" />
      <path d="M258 30V136a44 10 0 0 0 88 0V30" fill="none" stroke={SKY} strokeWidth="2" />
      <ellipse cx="302" cy="30" rx="44" ry="10" fill={PANEL} stroke={SKY} strokeWidth="2" />
      <Label x={302} y={92} fill="#fff" size={18}>1–2M</Label>
      <Label x={302} y={168}>Records</Label>
      <Label x={16} y={174} anchor="start">5–10 endpoints</Label>
    </>
  );
}

/** A new hire walks a path; a wrong quiz answer is corrected before moving on. */
function OnboardingPath() {
  const stops: [number, number, string][] = [[30, 134, "Role"], [120, 82, "Learn"], [210, 134, "Ask"], [300, 82, "Quiz"]];
  const t = [0, 0.05, 0.18, 0.25, 0.38, 0.45, 0.58, 1];
  return (
    <>
      <path d="M30 134L120 82L210 134L300 82" fill="none" stroke={DIM} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 11" />
      <Path
        d="M30 134L120 82L210 134L300 82"
        t={t}
        to={{ pathLength: [0, 0, 0.333, 0.333, 0.667, 0.667, 1, 1] }}
        stroke={SKY} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
      />
      {stops.map(([x, y, name], i) => (
        <g key={name}>
          <circle cx={x} cy={y} r="11" fill={PANEL} stroke={SKY} strokeWidth="2" />
          <Label x={x} y={y + 32}>{name}</Label>
          <Show at={[0.05, 0.25, 0.45, 0.82][i]}>
            <circle cx={x} cy={y} r="6" fill={SKY} />
          </Show>
        </g>
      ))}
      <G t={t} to={{ x: [0, 0, 90, 90, 180, 180, 270, 270], y: [0, 0, -52, -52, 0, 0, -52, -52] }}>
        <circle cx="30" cy="101" r="7" fill="#fff" />
        <path d="M18 122a12 11 0 0 1 24 0z" fill="#fff" />
      </G>
      <G t={[0, 0.6, 0.64, 0.74, 0.78, 1]} to={{ opacity: [0, 0, 1, 1, 0, 0], x: [0, 0, 0, 0, 0, 0] }}>
        <rect x="196" y="6" width="80" height="34" rx="8" fill="#3a2705" stroke={AMBER} strokeWidth="1.5" />
        <path d="M230 17l12 12M242 17l-12 12" stroke={AMBER} strokeWidth="3" strokeLinecap="round" />
      </G>
      <Show at={0.78}>
        <rect x="178" y="6" width="98" height="34" rx="8" fill="#0c3049" stroke={SKY} strokeWidth="1.5" />
        <Label x={227} y={28} fill="#fff">Corrected</Label>
      </Show>
    </>
  );
}

/** A check sweeps the week, flags bad hours, then each team's report fills. */
function TimesheetCheck() {
  const flagged = [7, 14];
  return (
    <>
      {["M", "T", "W", "T", "F"].map((day, col) => (
        <Label key={col} x={29 + col * 36} y={18}>{day}</Label>
      ))}
      {range(20).map((i) => {
        const col = i % 5;
        const x = 13 + col * 36;
        const y = 28 + Math.floor(i / 5) * 34;
        const bad = flagged.includes(i);
        const start = 0.08 + col * 0.09;
        return (
          <g key={i}>
            <rect x={x} y={y} width="32" height="28" rx="5" {...box} />
            <G t={[0, start, start + 0.06, 1]} to={{ opacity: [0, 0, 1, 1] }}>
              <rect x={x} y={y} width="32" height="28" rx="5" fill={bad ? "#7a4a06" : "#0c4a6e"} stroke={bad ? AMBER : "none"} strokeWidth="2" />
              {bad ? (
                <Label x={x + 16} y={y + 20} fill="#fde68a" size={16}>!</Label>
              ) : (
                <path d={`M${x + 10} ${y + 14}l4 5l8-9`} fill="none" stroke={SKY} strokeWidth="2.5" strokeLinecap="round" />
              )}
            </G>
          </g>
        );
      })}
      <G t={[0, 0.06, 0.52, 0.56, 1]} to={{ x: [0, 0, 180, 180, 180], opacity: [0, 1, 1, 0, 0] }}>
        <rect x="8" y="24" width="4" height="140" rx="2" fill="#fff" />
      </G>
      {["Finance", "Leads", "PMs"].map((team, i) => (
        <g key={team}>
          <rect x="222" y={10 + i * 55} width="128" height="47" rx="8" {...box} />
          <Label x={232} y={38 + i * 55} anchor="start">{team}</Label>
          {[14, 24, 18, 30].map((h, bar) => (
            <G key={bar} t={[0, 0.58 + i * 0.07, 0.68 + i * 0.07 + bar * 0.01, 1]} to={{ scaleY: [0, 0, 1, 1] }} style={{ originY: 1 }}>
              <rect x={292 + bar * 13} y={49 - h + i * 55} width="9" height={h} rx="2" fill={SKY} />
            </G>
          ))}
        </g>
      ))}
    </>
  );
}

/** Noisy fields drop out of both payloads; the ones that matter line up and link. */
function PayloadCleanup() {
  const rows = [
    { keep: 0, l: 18, r: 4 }, { keep: -1, l: 38, r: 26 }, { keep: 1, l: 6, r: 34 },
    { keep: -1, l: 30, r: 0 }, { keep: -1, l: 12, r: 20 }, { keep: 2, l: 34, r: 12 },
  ];
  return (
    <>
      <Label x={72} y={16}>Zephyr</Label>
      <Label x={288} y={16}>Jira</Label>
      {rows.map((row, i) =>
        [0, 1].map((side) => {
          const x = side ? 218 + row.r : 8 + row.l;
          const y = 28 + i * 25;
          const kept = row.keep >= 0;
          const dx = (side ? 236 : 20) - x;
          const dy = 40 + row.keep * 46 - y;
          return (
            <G
              key={`${i}-${side}`}
              t={[0, 0.1 + i * 0.03, 0.28 + i * 0.03, 0.46, 0.62, 1]}
              to={
                kept
                  ? { x: [0, 0, 0, 0, dx, dx], y: [0, 0, 0, 0, dy, dy] }
                  : { y: [0, 0, 60, 60, 60, 60], opacity: [1, 1, 0, 0, 0, 0], rotate: [0, 0, side ? 18 : -18, 0, 0, 0] }
              }
            >
              <rect x={x} y={y} width={kept ? 104 : 84} height="18" rx="5" fill={kept ? "#0369a1" : "#334155"} />
              <rect x={x + 8} y={y + 7} width={kept ? 46 : 30} height="4" rx="2" fill={kept ? "#e0f2fe" : "#94a3b8"} />
            </G>
          );
        }),
      )}
      {range(3).map((i) => (
        <g key={i}>
          <Path d={`M126 ${49 + i * 46}H234`} t={[0, 0.62 + i * 0.05, 0.72 + i * 0.05, 1]} to={{ pathLength: [0, 0, 1, 1], opacity: [0, 0, 1, 1] }} stroke={SKY} strokeWidth="3" />
          <Show at={0.7 + i * 0.05}>
            <circle cx="180" cy={49 + i * 46} r="9" fill={PANEL} stroke={SKY} strokeWidth="2" />
            <path d={`M176 ${49 + i * 46}l3 4l6-7`} fill="none" stroke={SKY} strokeWidth="2" strokeLinecap="round" />
          </Show>
        </g>
      ))}
    </>
  );
}

const scenes: Record<string, () => ReactNode> = {
  "01": InsuranceCase,
  "02": AccountDossier,
  "03": AssistantRouter,
  "04": HiringRubric,
  "05": RagRetrieval,
  "06": ParallelTests,
  "07": TesterAdoption,
  "08": RecordStream,
  "09": OnboardingPath,
  "10": TimesheetCheck,
  "11": PayloadCleanup,
};

export default function ProblemScene({ id, label, playing }: { id: string; label: string; playing: boolean }) {
  const reduceMotion = useReducedMotion();
  const moving = playing && !reduceMotion;
  const Scene = scenes[id];
  return (
    <svg viewBox="0 0 360 180" role="img" aria-label={label} className="problem-scene block w-full overflow-visible">
      <Playing.Provider value={moving}>
        {/* The fade hides the jump back to the start of the loop. */}
        <motion.g
          key={String(moving)}
          initial={moving ? { opacity: 0 } : false}
          animate={{ opacity: moving ? [0, 1, 1, 0] : 1 }}
          transition={moving ? { duration: LOOP, times: [0, 0.03, 0.97, 1], repeat: Infinity } : { duration: 0 }}
        >
          <Scene />
        </motion.g>
      </Playing.Provider>
    </svg>
  );
}
