"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { PROJECTS } from "@/data/portfolio";

export default function ProjectsShowcase() {
  const runwayRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [endorsedIds, setEndorsedIds] = useState<Record<string, boolean>>({});
  const [manualLock, setManualLock] = useState(false);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (manualLock) return;
    const total = PROJECTS.length;
    const idx = Math.min(total - 1, Math.max(0, Math.floor(latest * total)));
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const selectCard = (idx: number) => {
    setManualLock(true);
    setActiveIndex(idx);
    setTimeout(() => setManualLock(false), 900);
  };

  const toggleEndorse = (id: string) => {
    setEndorsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="builds"
      ref={runwayRef}
      className="relative min-h-[190vh] md:min-h-[260vh] overflow-x-clip px-4 sm:px-6"
    >
      {/* Sticky Stage Frame */}
      <div className="sticky top-[58px] sm:top-[68px] flex min-h-[calc(100vh-72px)] flex-col justify-between py-6 sm:py-10 mx-auto max-w-7xl">
        {/* Dynamic Ambient Glow matching active project card */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[340px] w-[340px] sm:h-[520px] sm:w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-colors duration-700"
          style={{ backgroundColor: `${activeProject.accent}24` }}
        />

        {/* Top Header Row */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#a855f7]">
              <span>04 // PROJECT DECK</span>
              <span className="text-slate-500">·</span>
              <span style={{ color: activeProject.accent }}>
                CARD 0{activeIndex + 1} / 0{PROJECTS.length}
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              SCROLL THE <span style={{ color: activeProject.accent }}>BUILD DECK.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0c0c16]/90 p-1 backdrop-blur">
              <button
                type="button"
                aria-label="Previous project card"
                onClick={() =>
                  selectCard((activeIndex - 1 + PROJECTS.length) % PROJECTS.length)
                }
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono text-[11px] font-bold text-white">
                0{activeIndex + 1}/0{PROJECTS.length}
              </span>
              <button
                type="button"
                aria-label="Next project card"
                onClick={() => selectCard((activeIndex + 1) % PROJECTS.length)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <a
              href="https://github.com/indrajit447?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs font-semibold text-slate-200 transition hover:border-[#bef264] hover:text-[#bef264]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>ALL 28+ REPOS</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Center: Active Spotlight Project Card (Verdiqt Stage Card) */}
        <div className="my-4 sm:my-6 [perspective:1200px]">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject.id}
              initial={{ opacity: 0, y: 28, rotateX: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              exit={{ opacity: 0, y: -22, rotateX: -6, scale: 0.96 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] border border-white/15 bg-[#0b0b15]/95 p-5 sm:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.75)] backdrop-blur-xl"
            >
              {/* Top Accent Strip */}
              <div
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ backgroundColor: activeProject.accent }}
              />

              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                {/* Left Column: Core Narrative */}
                <div className="min-w-0 lg:col-span-7">
                  <div className="mb-3 flex flex-wrap items-center gap-2.5">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider"
                      style={{
                        color: activeProject.accent,
                        borderColor: `${activeProject.accent}55`,
                        backgroundColor: `${activeProject.accent}18`,
                      }}
                    >
                      <Sparkles className="h-3 w-3" />
                      {activeProject.badge}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] sm:text-[11px] text-slate-300">
                      {activeProject.metrics}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-syne)] text-2xl sm:text-4xl font-extrabold text-white">
                    {activeProject.title}
                  </h3>
                  <div
                    className="mt-1 font-mono text-xs sm:text-sm font-semibold"
                    style={{ color: activeProject.accent }}
                  >
                    {activeProject.tagline}
                  </div>

                  <p className="mt-3 sm:mt-4 text-xs sm:text-base leading-relaxed text-slate-300">
                    {activeProject.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] sm:text-[11px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Highlights + Tactile Actions */}
                <div className="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black/45 p-4 sm:p-5">
                  <div>
                    <div className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      ARCHITECTURE &amp; HIGHLIGHTS
                    </div>
                    <ul className="space-y-2">
                      {activeProject.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: activeProject.accent }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/10">
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:border-white/35 hover:bg-white/10"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>SOURCE</span>
                    </a>

                    {activeProject.demo && (
                      <a
                        href={activeProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 font-mono text-xs font-bold text-black transition hover:opacity-90"
                        style={{ backgroundColor: activeProject.accent }}
                      >
                        <span>LIVE DEMO</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleEndorse(activeProject.id)}
                      className={`inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 font-mono text-[11px] font-bold transition ${
                        endorsedIds[activeProject.id]
                          ? "border-[#bef264] bg-[#bef264] text-black"
                          : "border-white/15 bg-white/[0.03] text-slate-300 hover:border-[#bef264] hover:text-[#bef264]"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>
                        {endorsedIds[activeProject.id] ? "SEALED" : "STAMP"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Bottom: Verdiqt-style Fanned 3D Card Hand */}
        <div className="pt-1">
          {/* Desktop Fanned Arc Hand */}
          <div className="hidden md:flex items-end justify-center gap-2.5 py-2">
            {PROJECTS.map((proj, idx) => {
              const isSelected = idx === activeIndex;
              const centerOffset = idx - (PROJECTS.length - 1) / 2;
              const fanRotate = isSelected ? 0 : centerOffset * 3.4;
              const fanY = isSelected ? -14 : Math.abs(centerOffset) * 5;

              return (
                <motion.button
                  key={proj.id}
                  type="button"
                  onClick={() => selectCard(idx)}
                  animate={{
                    rotate: fanRotate,
                    y: fanY,
                    scale: isSelected ? 1.07 : 0.96,
                  }}
                  whileHover={{ y: isSelected ? -18 : -8, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`group relative flex w-40 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-left transition-colors ${
                    isSelected
                      ? "z-20 border-[#bef264] bg-[#131324] shadow-[0_14px_40px_rgba(190,242,100,0.22)]"
                      : "z-10 border-white/12 bg-[#0c0c16]/90 hover:border-white/30"
                  }`}
                >
                  <div
                    className="mb-2 h-1 w-full rounded-full"
                    style={{ backgroundColor: proj.accent }}
                  />
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <span>0{idx + 1}</span>
                    {endorsedIds[proj.id] && (
                      <span className="text-[#bef264]">★</span>
                    )}
                  </div>
                  <div className="mt-1 truncate font-[family-name:var(--font-syne)] text-sm font-bold text-white">
                    {proj.title}
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[10px] text-slate-400">
                    {proj.badge}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Mobile Compact Swipeable Card Strip */}
          <div className="no-scrollbar flex md:hidden items-center gap-2 overflow-x-auto pb-1">
            {PROJECTS.map((proj, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => selectCard(idx)}
                  className={`shrink-0 cursor-pointer rounded-2xl border px-3.5 py-2.5 text-left transition ${
                    isSelected
                      ? "border-[#bef264] bg-[#131324] text-white"
                      : "border-white/10 bg-[#0c0c16]/85 text-slate-400"
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-[10px]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: proj.accent }}
                    />
                    <span>0{idx + 1}</span>
                    <span className="font-bold text-white">{proj.title}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
