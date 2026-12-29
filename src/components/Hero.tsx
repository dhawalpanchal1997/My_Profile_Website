"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Sparkles,
} from "lucide-react";
import ProblemReel from "@/components/ProblemReel";
import { hero, site } from "@/data/resumedata";

export default function Hero() {
  return (
    <section className="relative px-6 pb-20 pt-14 sm:px-8 lg:px-10 lg:pb-28">
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-28 h-48 w-full max-w-2xl rounded-full bg-amber-500/15 blur-[120px]"
        />
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative"
        >
          <div className="pill-label inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-sky-100">
            <Sparkles size={16} className="text-sky-300" />
            Production-grade AI engineer with full-stack depth
          </div>

          <p className="mt-6 text-sm uppercase tracking-[0.26em] text-[var(--text-secondary)]">
            {site.location}
          </p>

          <h2 className="mt-5 text-5xl font-semibold tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl [font-family:var(--font-display)]">
            Building modern AI products that are fast, useful, and ready for
            production.
          </h2>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-8">
            <p className="max-w-xl text-lg leading-8 text-[var(--text-secondary)]">
              {hero.subheadline}
            </p>

            <div className="flex flex-wrap gap-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-sky-300 to-cyan-200 px-3.5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_14px_30px_rgba(56,189,248,0.24)] transition hover:from-sky-200 hover:to-cyan-100 hover:text-slate-950 focus-visible:text-slate-950"
              >
                Explore Projects
                <ArrowUpRight size={16} />
              </a>
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.12] bg-white/[0.06] px-3.5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.10]"
              >
                Open Resume
                <ArrowUpRight size={16} />
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 px-3.5 py-2.5 text-sm text-white transition hover:bg-white/[0.08]"
              >
                <Github size={16} />
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 px-3.5 py-2.5 text-sm text-white transition hover:bg-white/[0.08]"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
          className="relative"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -inset-6">
            <div className="absolute left-0 top-0 h-2/3 w-1/2 rounded-full bg-amber-500/10 blur-[100px]" />
            <div className="absolute bottom-0 right-0 h-2/3 w-1/2 rounded-full bg-sky-400/10 blur-[100px]" />
          </div>
          <ProblemReel />
        </motion.div>
      </div>
    </section>
  );
}
