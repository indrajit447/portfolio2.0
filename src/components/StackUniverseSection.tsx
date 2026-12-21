"use client";

import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { SKILLS, SkillNode } from "@/data/portfolio";
import { ScrollLayer } from "@/components/MotionLayer";

const TechConstellation3D = dynamic(
  () => import("@/components/three/TechConstellation3D"),
  { ssr: false }
);

const ASSEMBLIES = [
  { key: "ALL", label: "ALL" },
  { key: "Frontend", label: "FRONTEND" },
  { key: "Backend & AI", label: "BACKEND" },
  { key: "Data & Cloud", label: "CLOUD" },
  { key: "Languages & Tools", label: "CORE" },
] as const;

export default function StackUniverseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeAssembly, setActiveAssembly] =
    useState<(typeof ASSEMBLIES)[number]["key"]>("ALL");
  const [autoSequence, setAutoSequence] = useState(true);
  const [phaseLabel, setPhaseLabel] = useState("PHASE 01 // BRAIN SEALED");
  const [exploded, setExploded] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [turntable, setTurntable] = useState(true);
  const [tilt, setTilt] = useState({ pitch: 0.23, roll: -1.07 });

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
      pitch: Number((ny * 12).toFixed(2)),
      roll: Number((nx * 14).toFixed(2)),
    });
  };

  const handleSectionPointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    setTilt({ pitch: 0.23, roll: -1.07 });
  };

  const filteredSkills =
    activeAssembly === "ALL"
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeAssembly);

  const handleSelectAssembly = (key: (typeof ASSEMBLIES)[number]["key"]) => {
    setActiveAssembly(key);
    if (key !== "ALL") {
      const idx = SKILLS.findIndex((s) => s.category === key);
      if (idx !== -1) setSelectedIndex(idx);
    }
  };

  const powerBlocks = Math.round(selectedSkill.level / 10);

  return (
    <section
      id="stack"
      ref={sectionRef}
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className="relative overflow-x-clip bg-[#06060b] py-16 sm:py-24 px-3 sm:px-6 text-slate-100"
    >
      {/* Ambient Violet & Cyan Glow matching site theme */}
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#a855f7]/12 blur-[140px]" />

      <div className="mx-auto max-w-7xl">
        <ScrollLayer layer={0} direction="depth">
          {/* DARK GEN-Z CYBER OCTOPUS TELEMETRY SHELL */}
          <div className="overflow-hidden rounded-[26px] sm:rounded-[32px] border border-white/12 bg-[#090a12] shadow-[0_30px_100px_rgba(168,85,247,0.18)]">
            {/* TOP HEADER BAR */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/10 bg-[#0d0e1a]/95">
              {/* Left Brand & Title */}
              <div className="flex items-stretch lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="flex w-16 sm:w-20 shrink-0 flex-col items-center justify-center bg-gradient-to-br from-[#ff2a5f] to-[#a855f7] text-white p-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="h-6 w-6"
                  >
                    <circle cx="12" cy="9" r="5" />
                    <path
                      d="M7 13c-1.5 2.5-2 5-1 7M10 14c-.5 2.5-.5 5 .5 7M14 14c.5 2.5.5 5-.5 7M17 13c1.5 2.5 2 5 1 7"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="mt-1 font-mono text-[9px] font-bold tracking-wider">
                    OCTO-8
                  </span>
                </div>
                <div className="flex flex-col justify-center px-4 py-3 min-w-0">
                  <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-[#22d3ee]">
                    03 // ROBOTIC OCTOPUS STACK EXPLORER
                  </div>
                  <h2 className="truncate font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                    Octo Stack<span className="text-[#bef264]">/</span>
                  </h2>
                  <div className="truncate font-mono text-[9px] sm:text-[10px] text-slate-400">
                    {selectedSkill.name.toUpperCase()} · {selectedSkill.tagline.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* Center Segmented Load Bar */}
              <div className="hidden sm:flex flex-col justify-center px-5 py-3 lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] font-bold text-slate-400">
                  <span>STACK LOAD</span>
                  <span className="text-[#bef264]">{selectedSkill.level}%</span>
                </div>
                <div className="grid grid-cols-20 gap-[2px]">
                  {Array.from({ length: 20 }).map((_, i) => {
                    const active = i < Math.round(selectedSkill.level / 5);
                    return (
                      <div
                        key={i}
                        className={`h-3 rounded-[1px] transition-colors ${
                          active ? "bg-[#bef264]" : "bg-white/10"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Right Telemetry Counters */}
              <div className="grid grid-cols-3 lg:col-span-4 divide-x divide-white/10 font-mono text-[10px]">
                <div className="px-3.5 py-2.5 sm:py-3">
                  <div className="text-[9px] text-slate-500">UNIT ID</div>
                  <div className="mt-0.5 font-bold text-white">IND-447</div>
                </div>
                <div className="px-3.5 py-2.5 sm:py-3">
                  <div className="text-[9px] text-slate-500">STATUS</div>
                  <div className="mt-0.5 flex items-center gap-1 font-bold text-[#ff2a5f]">
                    <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#ff2a5f]" />
                    <span>{exploded ? "SPLIT" : "LOCKED"}</span>
                  </div>
                </div>
                <div className="px-3.5 py-2.5 sm:py-3">
                  <div className="text-[9px] text-slate-500">OPERATOR</div>
                  <div className="mt-0.5 truncate font-bold text-[#22d3ee]">INDRAJIT</div>
                </div>
              </div>
            </div>

            {/* MAIN 3-COLUMN WORKSPACE */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT DATA PANELS (01, 02, 03) */}
              <div className="order-2 lg:order-1 lg:col-span-3 space-y-3 p-3 sm:p-4 border-t lg:border-t-0 lg:border-r border-white/10 bg-[#080911]">
                {/* 01 | ACTIVE NODE */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>| ACTIVE NODE</span>
                    <span className="text-[#a855f7]">01</span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <div>
                      <div className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-white">
                        {selectedSkill.level}
                        <span className="ml-1 font-mono text-xs font-semibold text-slate-400">
                          %
                        </span>
                      </div>
                      <div className="font-mono text-[9.5px] uppercase text-[#bef264]">
                        {selectedSkill.name}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#22d3ee]">
                        {selectedSkill.experience}
                      </div>
                      <div className="font-mono text-[9px] uppercase text-slate-400">
                        TENURE
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-[2px] flex-1 bg-white/10 overflow-hidden">
                      <motion.div
                        animate={{ width: `${selectedSkill.level}%` }}
                        className="h-full bg-gradient-to-r from-[#a855f7] to-[#ff2a5f]"
                      />
                    </div>
                    <span className="h-2 w-2 rounded-full bg-[#ff2a5f]" />
                  </div>
                </div>

                {/* 02 | CORE POWER */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>| CORE POWER</span>
                    <span className="text-[#22d3ee]">02</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-white">
                        92<span className="text-xs text-slate-400">%</span>
                      </div>
                      <div className="font-mono text-[9px] text-slate-400">STACK SYNC</div>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-5 w-2 rounded-[2px] ${
                            i >= powerBlocks
                              ? "bg-white/10"
                              : i < 3
                              ? "bg-[#ff2a5f]"
                              : "bg-[#22d3ee]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-2.5 font-mono text-[9.5px]">
                    <div>
                      <div className="text-slate-500">UI</div>
                      <div className="font-bold text-white">92%</div>
                    </div>
                    <div>
                      <div className="text-slate-500">API</div>
                      <div className="font-bold text-white">88%</div>
                    </div>
                    <div>
                      <div className="text-slate-500">3D/AI</div>
                      <div className="font-bold text-[#bef264]">85%</div>
                    </div>
                  </div>
                </div>

                {/* 03 | ARM COIL */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>| ARM COIL (8 ARMS)</span>
                    <span className="rounded bg-[#bef264]/15 px-1.5 py-0.5 text-[9px] text-[#bef264]">
                      ACTIVE
                    </span>
                  </div>
                  <div className="space-y-2">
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
                          className="flex w-full cursor-pointer items-center gap-2 text-left group"
                        >
                          <span
                            className={`w-16 truncate font-mono text-[9.5px] font-bold ${
                              active
                                ? "text-[#bef264]"
                                : "text-slate-400 group-hover:text-white"
                            }`}
                          >
                            {s.name}
                          </span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                            <div
                              className={`h-full rounded-full transition-all ${
                                active ? "bg-[#bef264]" : "bg-[#ff2a5f]"
                              }`}
                              style={{ width: `${s.level}%` }}
                            />
                          </div>
                          <span className="w-7 text-right font-mono text-[9.5px] font-bold text-slate-300">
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
                  <span>MODEL OCTO-8 // REV 4</span>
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
                  activePart={activeAssembly}
                  pointerRef={pointerRef}
                  onSequenceUpdate={handleSequenceUpdate}
                />

                <div className="relative z-10 flex items-end justify-between px-4 pb-3">
                  <div>
                    <div className="font-mono text-[9px] uppercase text-slate-400">
                      ACTIVE MODULE
                    </div>
                    <div className="font-[family-name:var(--font-syne)] text-lg sm:text-xl font-extrabold uppercase text-[#bef264]">
                      {selectedSkill.name}
                    </div>
                  </div>
                  <div className="font-mono text-[9.5px] text-slate-400">
                    MOVE CURSOR TO STEER · {selectedSkill.category.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* RIGHT CONTROL PANELS (04, 05, 06, 07) */}
              <div className="order-3 lg:col-span-3 space-y-3 p-3 sm:p-4 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#080911]">
                {/* 04 | DEPTH & TILT LIVE HORIZON GAUGE */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>| DEPTH &amp; TILT</span>
                    <span className="text-[#bef264]">04</span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-4">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/15 bg-gradient-to-b from-[#0a0c16] to-[#22d3ee]/20">
                      <div
                        className="absolute inset-x-[-20%] top-1/2 h-[1.5px] bg-[#ff2a5f] transition-transform duration-75"
                        style={{
                          transform: `translateY(${-tilt.pitch * 1.1}px) rotate(${tilt.roll}deg)`,
                        }}
                      />
                      <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#bef264]" />
                    </div>
                    <div className="flex-1 space-y-1 font-mono text-[9.5px]">
                      <div className="flex justify-between">
                        <span className="text-slate-400">PITCH</span>
                        <span className="font-bold text-white">{tilt.pitch}°</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">ROLL</span>
                        <span className="font-bold text-white">{tilt.roll}°</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">SYNC</span>
                        <span className="font-bold text-[#22d3ee]">{selectedSkill.level}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 05 | ASSEMBLIES */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>| ASSEMBLIES</span>
                    <span className="text-[#a855f7]">05</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ASSEMBLIES.map((a) => {
                      const active = activeAssembly === a.key;
                      return (
                        <button
                          key={a.key}
                          type="button"
                          onClick={() => handleSelectAssembly(a.key)}
                          className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                            active
                              ? "border-[#ff2a5f] bg-[#ff2a5f] text-white"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/30"
                          }`}
                        >
                          {a.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 06 | DISPLAY */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>| DISPLAY</span>
                    <span className="text-[#22d3ee]">06</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setShowLabels((prev) => !prev)}
                      className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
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
                      className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                        autoSequence
                          ? "border-[#22d3ee] bg-[#22d3ee]/20 text-[#22d3ee]"
                          : "border-white/10 bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      AUTO SHOW
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAutoSequence(false);
                        setExploded((prev) => !prev);
                      }}
                      className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                        !autoSequence && exploded
                          ? "border-[#a855f7] bg-[#a855f7]/25 text-white"
                          : "border-white/10 bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      BRAIN OPEN
                    </button>
                    <button
                      type="button"
                      onClick={() => setTurntable((prev) => !prev)}
                      className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                        turntable
                          ? "border-[#bef264] bg-[#bef264] text-black"
                          : "border-white/10 bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      TURNTABLE
                    </button>
                  </div>
                </div>

                {/* 07 | SUBSYSTEMS */}
                <div className="rounded-2xl border border-white/10 bg-[#0e101c] p-4">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-slate-400">
                    <span>| SUBSYSTEMS</span>
                    <span className="text-[#bef264]">07</span>
                  </div>
                  <div className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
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
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-2.5 py-1.5 text-left transition ${
                            isSel
                              ? "border-[#bef264] bg-[#bef264]/10"
                              : "border-white/10 bg-white/[0.02] hover:border-white/25"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="truncate font-mono text-[10px] font-bold text-white">
                              {skill.name}
                            </div>
                            <div className="truncate font-mono text-[8.5px] text-slate-400">
                              {skill.experience}
                            </div>
                          </div>
                          <span
                            className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${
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

            {/* BOTTOM OPERATION LOG BAR */}
            <div className="flex flex-wrap items-center gap-3 border-t border-white/10 bg-[#0d0e1a] px-4 py-3">
              <button
                type="button"
                onClick={() => setAutoSequence((prev) => !prev)}
                aria-label={autoSequence ? "Pause octopus sequence" : "Play octopus sequence"}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#ff2a5f] text-white shadow-sm transition hover:scale-105"
              >
                {autoSequence ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>

              <div className="flex-1 min-w-[180px]">
                <div className="mb-1 flex items-center justify-between font-mono text-[9px] text-slate-400">
                  <span>OPERATION LOG // CYCLE STACK</span>
                  <span className="font-bold text-[#bef264]">
                    0{selectedIndex + 1} / {SKILLS.length}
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
                OCTO-8 · INDRAJIT NASKAR
              </span>
            </div>
          </div>
        </ScrollLayer>
      </div>
    </section>
  );
}
