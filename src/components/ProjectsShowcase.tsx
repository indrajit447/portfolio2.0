"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { PROJECTS } from "@/data/portfolio";

// Rich poster art gradients & decorative motifs per project
const POSTER_THEMES: Record<
  string,
  { bg: string; glow: string; subtitle: string; code: string }
> = {
  "emotiq-2": {
    bg: "linear-gradient(160deg, #1b2806 0%, #090d06 55%, #192b07 100%)",
    glow: "radial-gradient(circle at 50% 35%, rgba(190,242,100,0.55), transparent 65%)",
    subtitle: "AI MOOD ENGINE",
    code: "01 // EMOTIQ",
  },
  "fullstack-chat": {
    bg: "linear-gradient(160deg, #062533 0%, #050b14 55%, #072235 100%)",
    glow: "radial-gradient(circle at 50% 35%, rgba(34,211,238,0.55), transparent 65%)",
    subtitle: "SOCKET.IO MATRIX",
    code: "02 // CHAT",
  },
  "docs-mini": {
    bg: "linear-gradient(160deg, #270e3f 0%, #090612 55%, #230d38 100%)",
    glow: "radial-gradient(circle at 50% 35%, rgba(168,85,247,0.55), transparent 65%)",
    subtitle: "FRAMER PHYSICS",
    code: "03 // DOCS",
  },
  "blogging-app": {
    bg: "linear-gradient(160deg, #3b081b 0%, #0d0509 55%, #2d0716 100%)",
    glow: "radial-gradient(circle at 50% 35%, rgba(255,42,95,0.55), transparent 65%)",
    subtitle: "EDITORIAL STACK",
    code: "04 // BLOG",
  },
  "realtime-tracker": {
    bg: "linear-gradient(160deg, #362004 0%, #0c0904 55%, #2b1803 100%)",
    glow: "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.55), transparent 65%)",
    subtitle: "GPS TELEMETRY",
    code: "05 // TRACK",
  },
  "rn-scanner": {
    bg: "linear-gradient(160deg, #042e22 0%, #050c0a 55%, #05261b 100%)",
    glow: "radial-gradient(circle at 50% 35%, rgba(16,185,129,0.55), transparent 65%)",
    subtitle: "MOBILE VISION",
    code: "06 // SCAN",
  },
};

export default function ProjectsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(2); // Center card spotlighted initially
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [manualLock, setManualLock] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-driven deck fan unfold (0 = stacked slightly, 0.35..0.7 = full fanned arc)
  const fanSpread = useTransform(scrollYProgress, [0.05, 0.35], [0.35, 1]);
  const [spreadMultiplier, setSpreadMultiplier] = useState(1);

  useMotionValueEvent(fanSpread, "change", (v) => {
    setSpreadMultiplier(v);
  });

  // While scrolling through the middle zone, step active card gently if not manually clicked
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (manualLock || hoveredIndex !== null) return;
    if (latest > 0.2 && latest < 0.8) {
      const normalized = (latest - 0.2) / 0.6;
      const idx = Math.min(
        PROJECTS.length - 1,
        Math.max(0, Math.floor(normalized * PROJECTS.length))
      );
      if (idx !== activeIndex) {
        setActiveIndex(idx);
      }
    }
  });

  const selectCard = (idx: number) => {
    setManualLock(true);
    setActiveIndex(idx);
    setTimeout(() => setManualLock(false), 1200);
  };

  const spotlightIdx = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const activeProject = PROJECTS[spotlightIdx];

  return (
    <section
      id="builds"
      ref={sectionRef}
      className="relative overflow-x-clip py-20 sm:py-28 px-4 sm:px-6"
    >
      {/* Halftone Dot-Grid Texture matching Verdiqt reference */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 145, 115, 0.28) 1.4px, transparent 1.4px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Dynamic Ambient Spotlight Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[360px] w-[360px] sm:h-[520px] sm:w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: `${activeProject.accent}24` }}
      />

      {/* Diagonal Tilted Ribbon Banner behind the Fanned Deck */}
      <div className="pointer-events-none absolute inset-x-[-10%] top-[40%] sm:top-[38%] -z-0 -rotate-6 overflow-hidden border-y border-black/20 bg-[#ffb4a2] py-2 text-[#140d0b] shadow-2xl">
        <div className="animate-marquee flex items-center gap-6 font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-widest">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="flex items-center gap-5 whitespace-nowrap">
              <Star className="h-3.5 w-3.5 fill-[#22d3ee] text-[#140d0b]" />
              <span>SHIPPED BUILDS</span>
              <span>·</span>
              <span>{activeProject.badge}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top Header */}
        <div className="mb-10 sm:mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#a855f7]">
              <span>04 // PROJECT DECK</span>
              <span className="text-slate-500">·</span>
              <span style={{ color: activeProject.accent }}>
                CARD 0{spotlightIdx + 1} / 0{PROJECTS.length}
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-5xl">
              PICK A <span style={{ color: activeProject.accent }}>BUILD CARD.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#0c0c16]/90 p-1 backdrop-blur">
              <button
                type="button"
                aria-label="Previous build card"
                onClick={() =>
                  selectCard((spotlightIdx - 1 + PROJECTS.length) % PROJECTS.length)
                }
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-200 transition hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono text-[11px] font-bold text-white">
                0{spotlightIdx + 1}/0{PROJECTS.length}
              </span>
              <button
                type="button"
                aria-label="Next build card"
                onClick={() => selectCard((spotlightIdx + 1) % PROJECTS.length)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-200 transition hover:bg-white/10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <a
              href="https://github.com/indrajit447?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0c0c16]/85 px-4 py-2 font-mono text-xs font-semibold text-slate-200 backdrop-blur transition hover:border-[#bef264] hover:text-[#bef264]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>ALL 28+ REPOS</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* VERDIQT-STYLE OVERLAPPING FANNED POSTER DECK (Desktop & Tablet) */}
        <div className="hidden md:flex items-center justify-center pt-6 pb-10 [perspective:1400px]">
          <div className="flex items-end justify-center">
            {PROJECTS.map((proj, idx) => {
              const theme = POSTER_THEMES[proj.id] ?? POSTER_THEMES["emotiq-2"];
              const isSpotlight = idx === spotlightIdx;
              const centerOffset = idx - (PROJECTS.length - 1) / 2;
              const baseRotate = centerOffset * 4.5 * spreadMultiplier;
              const baseY = Math.abs(centerOffset) * 9 * spreadMultiplier;

              return (
                <motion.button
                  key={proj.id}
                  type="button"
                  onClick={() => selectCard(idx)}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  animate={{
                    rotate: isSpotlight ? 0 : baseRotate,
                    y: isSpotlight ? -26 : baseY,
                    scale: isSpotlight ? 1.09 : 0.96,
                    zIndex: isSpotlight ? 30 : 10 + idx,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className={`group relative ${
                    idx === 0 ? "" : "-ml-10 lg:-ml-8"
                  } flex aspect-[3/4.3] w-[170px] lg:w-[205px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border-[3px] text-left shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-colors ${
                    isSpotlight
                      ? "border-[#ffffff] shadow-[0_25px_75px_rgba(190,242,100,0.3)]"
                      : "border-[#f8ebe7]/90 hover:border-white"
                  }`}
                  style={{ background: theme.bg }}
                >
                  {/* Poster Atmospheric Radial & Cyber Grid */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{ background: theme.glow }}
                  />
                  <div className="cyber-grid pointer-events-none absolute inset-0 opacity-45" />

                  {/* Decorative Poster Crest */}
                  <div className="relative z-10 flex items-center justify-between p-3">
                    <span className="rounded bg-black/55 px-2 py-0.5 font-mono text-[9px] font-bold text-slate-200 backdrop-blur">
                      {theme.code}
                    </span>
                    <Sparkles
                      className="h-4 w-4"
                      style={{ color: proj.accent }}
                    />
                  </div>

                  {/* Center Dramatic Poster Typography */}
                  <div className="relative z-10 my-auto px-3.5 text-center">
                    <div
                      className="mx-auto mb-3 h-16 w-16 rounded-2xl border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                      style={{ boxShadow: `0 0 28px ${proj.accent}40` }}
                    >
                      <span
                        className="font-[family-name:var(--font-syne)] text-2xl font-extrabold"
                        style={{ color: proj.accent }}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="font-mono text-[9px] tracking-widest text-slate-300">
                      {theme.subtitle}
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-syne)] text-lg lg:text-xl font-extrabold leading-tight text-white drop-shadow">
                      {proj.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap justify-center gap-1">
                      {proj.technologies.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-[8.5px] text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Verdiqt-Style Colored Bottom Card Strip */}
                  <div
                    className="relative z-10 flex items-center justify-between px-3 py-1.5 font-mono text-[9.5px] font-extrabold uppercase tracking-wider text-[#0e0908]"
                    style={{
                      backgroundColor: isSpotlight ? proj.accent : "#ffd6cc",
                    }}
                  >
                    <span>{proj.badge}</span>
                    <span>↗</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* MOBILE FANNED / SWIPEABLE POSTER DECK (< md) */}
        <div className="md:hidden pb-6 pt-2">
          <div className="no-scrollbar flex items-center gap-0 overflow-x-auto px-4 py-6 snap-x snap-mandatory">
            {PROJECTS.map((proj, idx) => {
              const theme = POSTER_THEMES[proj.id] ?? POSTER_THEMES["emotiq-2"];
              const isSpotlight = idx === spotlightIdx;
              const tilt = idx % 2 === 0 ? -3 : 3;

              return (
                <motion.button
                  key={proj.id}
                  type="button"
                  onClick={() => selectCard(idx)}
                  animate={{
                    rotate: isSpotlight ? 0 : tilt,
                    y: isSpotlight ? -10 : 4,
                    scale: isSpotlight ? 1.05 : 0.94,
                    zIndex: isSpotlight ? 20 : 10,
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`relative ${
                    idx === 0 ? "" : "-ml-4"
                  } snap-center flex aspect-[3/4.2] w-[156px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border-[2.5px] text-left shadow-[0_18px_45px_rgba(0,0,0,0.85)] ${
                    isSpotlight ? "border-white" : "border-[#f8ebe7]/80"
                  }`}
                  style={{ background: theme.bg }}
                >
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{ background: theme.glow }}
                  />
                  <div className="cyber-grid pointer-events-none absolute inset-0 opacity-40" />

                  <div className="relative z-10 flex items-center justify-between p-2.5">
                    <span className="rounded bg-black/55 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-slate-200">
                      0{idx + 1}
                    </span>
                    <Sparkles
                      className="h-3.5 w-3.5"
                      style={{ color: proj.accent }}
                    />
                  </div>

                  <div className="relative z-10 my-auto px-2.5 text-center">
                    <div className="font-mono text-[8.5px] tracking-widest text-slate-300">
                      {theme.subtitle}
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-syne)] text-base font-extrabold leading-tight text-white">
                      {proj.title}
                    </h3>
                  </div>

                  <div
                    className="relative z-10 flex items-center justify-between px-2.5 py-1.5 font-mono text-[8.5px] font-extrabold uppercase tracking-wider text-[#0e0908]"
                    style={{
                      backgroundColor: isSpotlight ? proj.accent : "#ffd6cc",
                    }}
                  >
                    <span className="truncate">{proj.badge}</span>
                    <span>↗</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Card Details Bar beneath the Fanned Hand */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="mx-auto max-w-4xl rounded-3xl border border-white/15 bg-[#0a0a14]/90 p-5 sm:p-7 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.65)]"
          >
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] sm:text-xs">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-bold text-black"
                    style={{ backgroundColor: activeProject.accent }}
                  >
                    {activeProject.badge}
                  </span>
                  <span className="text-slate-400">{activeProject.metrics}</span>
                </div>

                <h3 className="mt-2 font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-extrabold text-white">
                  {activeProject.title}{" "}
                  <span className="font-mono text-xs sm:text-sm font-normal text-slate-400">
                    — {activeProject.tagline}
                  </span>
                </h3>

                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {activeProject.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-row sm:flex-col gap-2.5 md:w-44">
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
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
