"use client";

import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { CheckCircle2, Code2, Pause, Play, Sparkles } from "lucide-react";
import { SKILLS, SkillNode } from "@/data/portfolio";
import { ScrollLayer } from "@/components/MotionLayer";

const TechConstellation3D = dynamic(
  () => import("@/components/three/TechConstellation3D"),
  { ssr: false }
);

const DOMAINS = [
  { key: "ALL", label: "ALL" },
  { key: "Frontend", label: "FRONTEND" },
  { key: "Backend & AI", label: "BACKEND & AI" },
  { key: "Data & Cloud", label: "CLOUD & DB" },
  { key: "Languages & Tools", label: "LANGUAGES" },
] as const;

const DOMAIN_SUMMARY = [
  { label: "Frontend & UI", pct: 92, color: "#22d3ee" },
  { label: "Backend & APIs", pct: 88, color: "#a855f7" },
  { label: "Cloud & Databases", pct: 82, color: "#bef264" },
  { label: "DSA & Languages", pct: 88, color: "#ff2a5f" },
];

export default function StackUniverseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeDomain, setActiveDomain] =
    useState<(typeof DOMAINS)[number]["key"]>("ALL");
  const [autoSequence, setAutoSequence] = useState(true);
  const [phaseLabel, setPhaseLabel] = useState("PHASE 01 // BRAIN SEALED");
  const [exploded, setExploded] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [turntable, setTurntable] = useState(true);
  const [tilt, setTilt] = useState({ pitch: 0.2, roll: -1.1 });

  const selectedSkill: SkillNode = SKILLS[selectedIndex] ?? SKILLS[0];

  const handleSequenceUpdate = useCallback(
    (phase: string, nodeIdx: number | null) => {
      setPhaseLabel(phase);
      if (nodeIdx !== null) {
        setSelectedIndex(nodeIdx);
      }
    },
    []
  );

  const handleSectionPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, -(((e.clientY - rect.top) / rect.height) * 2 - 1)));
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    setTilt({
      pitch: Number((ny * 12).toFixed(1)),
      roll: Number((nx * 14).toFixed(1)),
    });
  };

  const handleSectionPointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    setTilt({ pitch: 0.2, roll: -1.1 });
  };

  const filteredSkills =
    activeDomain === "ALL"
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeDomain);

  const handleSelectDomain = (key: (typeof DOMAINS)[number]["key"]) => {
    setActiveDomain(key);
    setAutoSequence(false);
    if (key !== "ALL") {
      const idx = SKILLS.findIndex((s) => s.category === key);
      if (idx !== -1) setSelectedIndex(idx);
    }
  };

  return (
    <section
      id="stack"
      ref={sectionRef}
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className="relative overflow-x-clip bg-[#06060b] py-16 sm:py-24 px-3 sm:px-6 text-slate-100"
    >
      {/* Ambient Violet & Cyan Glow */}
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#a855f7]/12 blur-[140px]" />

      <div className="mx-auto max-w-7xl">
        <ScrollLayer layer={0} direction="depth">
          {/* PROFESSIONAL HR-READY 3D TECHNICAL STACK WORKSPACE */}
          <div className="overflow-hidden rounded-[26px] sm:rounded-[32px] border border-white/12 bg-[#090a12] shadow-[0_30px_100px_rgba(168,85,247,0.18)]">
            {/* TOP TELEMETRY HEADER BAR */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/10 bg-[#0d0e1a]/95">
              {/* Left Title Block */}
              <div className="flex items-stretch lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="flex w-16 sm:w-20 shrink-0 flex-col items-center justify-center bg-gradient-to-br from-[#ff2a5f] to-[#a855f7] text-white p-2">
                  <Code2 className="h-6 w-6" />
                  <span className="mt-1 font-mono text-[9px] font-bold tracking-wider">
                    STACK
                  </span>
                </div>
                <div className="flex flex-col justify-center px-4 py-3.5 min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#22d3ee]">
                    03 // TECHNICAL SKILLS &amp; ARCHITECTURE
                  </div>
                  <h2 className="truncate font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                    Engineering Stack<span className="text-[#bef264]">.</span>
                  </h2>
                  <p className="truncate text-xs text-slate-400">
                    Interactive 3D skill &amp; language map — click any node to inspect depth.
                  </p>
                </div>
              </div>

              {/* Center Segmented Mastery Meter */}
              <div className="hidden sm:flex flex-col justify-center px-5 py-3.5 lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                  <span>ACTIVE SKILL MASTERY</span>
                  <span className="tabular-nums text-[#bef264]">{selectedSkill.level}%</span>
                </div>
                <div className="grid grid-cols-20 gap-[2px]">
                  {Array.from({ length: 20 }).map((_, i) => {
                    const active = i < Math.round(selectedSkill.level / 5);
                    return (
                      <div
                        key={i}
                        className={`h-2.5 rounded-[1px] transition-colors ${
                          active ? "bg-[#bef264]" : "bg-white/10"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Right Recruiter Summary Metrics */}
              <div className="grid grid-cols-3 lg:col-span-4 divide-x divide-white/10 font-mono text-[10px]">
                <div className="px-3.5 py-3">
                  <div className="text-[9px] text-slate-500">EXPERIENCE</div>
                  <div className="mt-0.5 font-bold text-white">1+ Yrs Prod</div>
                </div>
                <div className="px-3.5 py-3">
                  <div className="text-[9px] text-slate-500">CORE STACK</div>
                  <div className="mt-0.5 truncate font-bold text-[#22d3ee]">Next · MERN</div>
                </div>
                <div className="px-3.5 py-3">
                  <div className="text-[9px] text-slate-500">STATUS</div>
                  <div className="mt-0.5 flex items-center gap-1 font-bold text-[#bef264]">
                    <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#bef264]" />
                    <span className="truncate">OPEN TO WORK</span>
                  </div>
                </div>
              </div>
            </div>

            {/* MAIN 3-COLUMN WORKSPACE */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT PANELS (01 Selected Skill, 02 Domain Breakdown, 03 Core Proficiency) */}
              <div className="order-2 lg:order-1 lg:col-span-3 space-y-3.5 p-3.5 sm:p-4 border-t lg:border-t-0 lg:border-r border-white/10 bg-[#080911]">
                {/* 01 | SELECTED SKILL */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>SELECTED SKILL</span>
                    <span className="text-[#a855f7]">01</span>
                  </div>

                  <div className="mt-2.5 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-lg font-bold text-white">
                        {selectedSkill.name}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-400">
                        {selectedSkill.tagline}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-2xl font-extrabold tabular-nums text-[#bef264]">
                        {selectedSkill.level}%
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[#22d3ee]">
                      {selectedSkill.category}
                    </span>
                    <span className="flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      {selectedSkill.experience}
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{ width: `${selectedSkill.level}%` }}
                      transition={{ duration: 0.35 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#22d3ee] via-[#a855f7] to-[#bef264]"
                    />
                  </div>
                </div>

                {/* 02 | ENGINEERING PROFILE */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>ENGINEERING PROFILE</span>
                    <span className="text-[#22d3ee]">02</span>
                  </div>
                  <div className="space-y-2.5">
                    {DOMAIN_SUMMARY.map((item) => (
                      <div key={item.label}>
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="text-slate-300">{item.label}</span>
                          <span className="font-mono text-[11px] font-bold tabular-nums text-white">
                            {item.pct}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${item.pct}%`,
                              backgroundColor: item.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 03 | CORE PROFICIENCY */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>CORE PROFICIENCY</span>
                    <span className="rounded bg-[#bef264]/15 px-1.5 py-0.5 text-[9px] text-[#bef264]">
                      VERIFIED
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {SKILLS.slice(0, 8).map((s, idx) => {
                      const active = idx === selectedIndex;
                      return (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => {
                            setAutoSequence(false);
                            setSelectedIndex(idx);
                          }}
                          className="flex w-full cursor-pointer items-center gap-2.5 text-left group"
                        >
                          <span
                            className={`w-28 shrink-0 truncate text-xs font-medium transition-colors ${
                              active
                                ? "font-semibold text-[#bef264]"
                                : "text-slate-300 group-hover:text-white"
                            }`}
                          >
                            {s.name}
                          </span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                            <div
                              className={`h-full rounded-full transition-all ${
                                active ? "bg-[#bef264]" : "bg-[#a855f7]"
                              }`}
                              style={{ width: `${s.level}%` }}
                            />
                          </div>
                          <span className="w-8 shrink-0 text-right font-mono text-[10px] font-bold tabular-nums text-slate-300">
                            {s.level}%
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* CENTER 3D ROBOTIC OCTOPUS VIEWPORT */}
              <div className="order-1 lg:order-2 relative lg:col-span-6 flex flex-col justify-between bg-[radial-gradient(circle_at_50%_45%,rgba(168,85,247,0.14)_0%,rgba(34,211,238,0.06)_45%,#06060b_100%)]">
                <div className="cyber-grid pointer-events-none absolute inset-0 opacity-45" />

                <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-3 font-mono text-[9.5px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-[#22d3ee]" />
                    3D SKILL NEURAL MAP
                  </span>
                  <span className="truncate rounded-full border border-[#22d3ee]/35 bg-[#0b1322]/90 px-2.5 py-0.5 text-[#bef264]">
                    {phaseLabel}
                  </span>
                </div>

                <TechConstellation3D
                  selectedSkill={selectedSkill}
                  onSelectSkill={(skill) => {
                    setAutoSequence(false);
                    const idx = SKILLS.findIndex((s) => s.name === skill.name);
                    if (idx !== -1) setSelectedIndex(idx);
                  }}
                  autoSequence={autoSequence}
                  exploded={exploded}
                  showLabels={showLabels}
                  turntable={turntable}
                  activePart={activeAssemblyKey(activeDomain)}
                  pointerRef={pointerRef}
                  onSequenceUpdate={handleSequenceUpdate}
                />

                <div className="relative z-10 flex flex-wrap items-end justify-between gap-2 px-4 pb-3">
                  <div>
                    <div className="font-mono text-[9px] uppercase text-slate-400">
                      FOCUSED TECHNOLOGY
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-[family-name:var(--font-syne)] text-lg sm:text-xl font-extrabold text-[#bef264]">
                        {selectedSkill.name}
                      </span>
                      <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-200">
                        {selectedSkill.experience}
                      </span>
                    </div>
                  </div>
                  <div className="font-mono text-[9.5px] text-slate-400">
                    MOVE CURSOR TO STEER · CLICK NODE TO INSPECT
                  </div>
                </div>
              </div>

              {/* RIGHT PANELS (04 3D Inspector, 05 Domain Filter, 06 3D Controls, 07 Full Directory) */}
              <div className="order-3 lg:col-span-3 space-y-3.5 p-3.5 sm:p-4 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#080911]">
                {/* 04 | 3D VIEWPORT INSPECTOR */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>3D VIEWPORT TELEMETRY</span>
                    <span className="text-[#bef264]">04</span>
                  </div>
                  <div className="mt-3 flex items-center gap-4">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/15 bg-gradient-to-b from-[#0a0c16] to-[#22d3ee]/20">
                      <div
                        className="absolute inset-x-[-20%] top-1/2 h-[1.5px] bg-[#ff2a5f] transition-transform duration-75"
                        style={{
                          transform: `translateY(${-tilt.pitch * 1.1}px) rotate(${tilt.roll}deg)`,
                        }}
                      />
                      <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#bef264]" />
                    </div>
                    <div className="flex-1 space-y-1 font-mono text-[10px]">
                      <div className="flex justify-between">
                        <span className="text-slate-400">SKILLS MAPPED</span>
                        <span className="font-bold text-white">{SKILLS.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">DOMAINS</span>
                        <span className="font-bold text-white">4 Core</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">CAMERA TILT</span>
                        <span className="font-bold tabular-nums text-[#22d3ee]">
                          {tilt.pitch}° / {tilt.roll}°
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 05 | DOMAIN FILTER */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>DOMAIN FILTER</span>
                    <span className="text-[#a855f7]">05</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {DOMAINS.map((d) => {
                      const active = activeDomain === d.key;
                      return (
                        <button
                          key={d.key}
                          type="button"
                          onClick={() => handleSelectDomain(d.key)}
                          className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                            active
                              ? "border-[#ff2a5f] bg-[#ff2a5f] text-white"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {d.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 06 | 3D CONTROLS */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>3D CONTROLS</span>
                    <span className="text-[#22d3ee]">06</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setShowLabels((prev) => !prev)}
                      className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                        showLabels
                          ? "border-[#ff2a5f] bg-[#ff2a5f] text-white"
                          : "border-white/10 bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      LABELS
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutoSequence((prev) => !prev)}
                      className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                        autoSequence
                          ? "border-[#22d3ee] bg-[#22d3ee]/20 text-[#22d3ee]"
                          : "border-white/10 bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      AUTO TOUR
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAutoSequence(false);
                        setExploded((prev) => !prev);
                      }}
                      className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                        !autoSequence && exploded
                          ? "border-[#a855f7] bg-[#a855f7]/25 text-white"
                          : "border-white/10 bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      OPEN BRAIN
                    </button>
                    <button
                      type="button"
                      onClick={() => setTurntable((prev) => !prev)}
                      className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                        turntable
                          ? "border-[#bef264] bg-[#bef264] text-black"
                          : "border-white/10 bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      SPIN
                    </button>
                  </div>
                </div>

                {/* 07 | TECH DIRECTORY */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>TECH DIRECTORY ({filteredSkills.length})</span>
                    <span className="text-[#bef264]">07</span>
                  </div>
                  <div className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
                    {filteredSkills.map((skill) => {
                      const idx = SKILLS.findIndex((s) => s.name === skill.name);
                      const isSel = idx === selectedIndex;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => {
                            setAutoSequence(false);
                            setSelectedIndex(idx);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition ${
                            isSel
                              ? "border-[#bef264] bg-[#bef264]/10"
                              : "border-white/10 bg-white/[0.02] hover:border-white/25"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold text-white">
                              {skill.name}
                            </div>
                            <div className="truncate font-mono text-[9px] text-slate-400">
                              {skill.tagline}
                            </div>
                          </div>
                          <span
                            className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold tabular-nums ${
                              isSel
                                ? "bg-[#bef264] text-black"
                                : "bg-[#22d3ee]/15 text-[#22d3ee]"
                            }`}
                          >
                            {skill.level}%
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* BOTTOM TOUR TIMELINE BAR */}
            <div className="flex flex-wrap items-center gap-3 border-t border-white/10 bg-[#0d0e1a] px-4 py-3">
              <button
                type="button"
                onClick={() => setAutoSequence((prev) => !prev)}
                aria-label={autoSequence ? "Pause skill tour" : "Play skill tour"}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#ff2a5f] text-white shadow-sm transition hover:scale-105"
              >
                {autoSequence ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>

              <div className="flex-1 min-w-[180px]">
                <div className="mb-1 flex items-center justify-between font-mono text-[9.5px] text-slate-400">
                  <span>GUIDED SKILL TOUR // {selectedSkill.name.toUpperCase()}</span>
                  <span className="font-bold tabular-nums text-[#bef264]">
                    {String(selectedIndex + 1).padStart(2, "0")} / {SKILLS.length}
                  </span>
                </div>
                <div className="relative h-1.5 w-full rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#a855f7] via-[#ff2a5f] to-[#bef264] transition-all duration-300"
                    style={{
                      width: `${((selectedIndex + 1) / SKILLS.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <span className="hidden sm:inline font-mono text-[9.5px] text-slate-400">
                16 VERIFIED TECHNOLOGIES · B.TECH CSE &apos;24
              </span>
            </div>
          </div>
        </ScrollLayer>
      </div>
    </section>
  );
}

function activeAssemblyKey(domain: string) {
  return domain === "Languages & Tools" ? "CORE" : domain.toUpperCase();
}
