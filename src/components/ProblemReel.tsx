"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ProblemScene from "@/components/ProblemScenes";
import { starScenarios } from "@/data/resumedata";

const steps = ["situation", "task", "action", "result"] as const;

export default function ProblemReel() {
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const [selected, setSelected] = useState(0);
  // Moves to the next problem by itself until the visitor clicks or taps the panel.
  const [auto, setAuto] = useState(true);
  const current = starScenarios[selected];

  // On phones the list is a sideways strip: keep the selected problem in sight.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[selected] as HTMLElement | undefined;
    if (item) list?.scrollTo({ left: item.offsetLeft - 20, behavior: "smooth" });
  }, [selected]);

  return (
    <div
      ref={ref}
      role="group"
      aria-label="Glimpse of problems solved"
      onPointerDown={() => setAuto(false)}
      className={`problem-reel surface-card gold-card rim-light overflow-hidden rounded-[2rem] lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] ${
        auto && inView ? "motion-on" : ""
      }`}
    >
      <div className="border-white/10 py-5 max-lg:border-b lg:border-r lg:px-3">
        <p className="px-5 pb-3 text-sm font-medium text-slate-200 sm:px-8 lg:px-3">Glimpse of problems solved</p>
        <motion.ul
          layoutScroll
          ref={listRef}
          className="relative flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:flex-wrap sm:px-8 lg:block lg:px-0"
        >
          {starScenarios.map((scenario, index) => {
            const active = index === selected;
            return (
              <li key={scenario.id} className="shrink-0">
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => {
                    setAuto(false);
                    setSelected(index);
                  }}
                  className={`relative min-h-11 w-full rounded-full border px-4 text-left transition lg:rounded-xl lg:border-transparent lg:px-3 lg:py-1.5 ${
                    active
                      ? "border-transparent text-amber-200"
                      : "border-white/10 text-slate-300 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="problem-highlight"
                      aria-hidden
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute -inset-px overflow-hidden rounded-[inherit] border border-amber-400/50 bg-amber-500/10"
                    >
                      {auto && (
                        <span
                          onAnimationEnd={() => setSelected((selected + 1) % starScenarios.length)}
                          className="reel-progress absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-amber-400"
                        />
                      )}
                    </motion.span>
                  )}
                  <span className="relative block whitespace-nowrap text-sm font-medium">{scenario.short}</span>
                  <span className={`relative hidden text-[0.8125rem] leading-5 lg:block ${active ? "text-amber-200" : "text-[var(--text-secondary)]"}`}>
                    {scenario.impact}
                    {scenario.note && `, ${scenario.note.toLowerCase()}`}
                  </span>
                </button>
              </li>
            );
          })}
        </motion.ul>
      </div>

      <div className="p-5 sm:p-8">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-sky-200 max-sm:flex max-sm:min-h-[2.5em] max-sm:items-end sm:text-4xl">
            {current.impact}
          </p>
          <h3 className="mt-2 text-lg font-medium leading-7 text-white max-sm:min-h-[5.25rem]">
            {current.title}{" "}
            {current.note && (
              <span className="inline-block rounded-full border border-amber-400/40 px-2.5 text-xs leading-6 text-amber-200">
                {current.note}
              </span>
            )}
          </h3>
        </motion.div>

        <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <motion.div
            key={current.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto w-full max-w-[34rem] self-center"
          >
            <ProblemScene id={current.id} label={`How it works: ${current.flow.join(", ")}`} playing={inView} />
          </motion.div>

          {/* All stories share one grid cell, so the panel height never changes between problems. */}
          <div className="grid" aria-live={auto ? "off" : "polite"}>
            {starScenarios.map((scenario, index) => (
              <dl
                key={scenario.id}
                className={`col-start-1 row-start-1 grid content-start gap-4 transition-opacity duration-500 sm:max-xl:grid-cols-2 sm:max-xl:gap-x-8 ${
                  index === selected ? "opacity-100" : "invisible opacity-0 !duration-0"
                }`}
              >
                {steps.map((name) => (
                  <div key={name}>
                    <dt className={`text-sm font-semibold capitalize ${name === "result" ? "text-sky-200" : "text-white"}`}>{name}</dt>
                    <dd className="mt-1 text-[0.9375rem] leading-6 text-slate-300">{scenario[name]}</dd>
                  </div>
                ))}
              </dl>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
