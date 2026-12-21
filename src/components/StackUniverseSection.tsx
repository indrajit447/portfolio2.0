"use client";

import { useEffect, useRef, useState } from "react";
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
  { key: "Languages & Tools", label: "PUMP" },
] as const;

export default function StackUniverseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeAssembly, setActiveAssembly] =
    useState<(typeof ASSEMBLIES)[number]["key"]>("ALL");
  const [exploded, setExploded] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [turntable, setTurntable] = useState(true);
  const [playingLog, setPlayingLog] = useState(false);
  const [tilt, setTilt] = useState({ pitch: 0.23, roll: -1.07 });

  const selectedSkill: SkillNode = SKILLS[selectedIndex] ?? SKILLS[0];

  useEffect(() => {
    if (!playingLog) return;
    const timer = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % SKILLS.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [playingLog]);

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
      className="relative overflow-x-clip bg-[#efeeeb] py-16 sm:py-24 px-3 sm:px-6 text-[#181c24]"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollLayer layer={0} direction="depth">
          {/* MEDUSA JF-4 LIGHT LAB TERMINAL SHELL */}
          <div className="overflow-hidden rounded-[26px] sm:rounded-[32px] border border-[#dce2e4] bg-[#f5f7f7] text-[#181c24] shadow-[0_30px_90px_rgba(15,23,42,0.12)]">
            {/* TOP MEDUSA HEADER BAR */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#e4e8ea] bg-white">
              {/* Left Brand & Title */}
              <div className="flex items-stretch lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#e4e8ea]">
                <div className="flex w-16 sm:w-20 shrink-0 flex-col items-center justify-center bg-[#e94e34] text-white p-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="h-6 w-6"
                  >
                    <path d="M5 12a7 7 0 0 1 14 0H5Z" />
                    <path d="M8 12v6M12 12v8M16 12v6" strokeLinecap="round" />
                  </svg>
                  <span className="mt-1 font-mono text-[9px] font-bold tracking-wider">
                    JF-4
                  </span>
                </div>
                <div className="flex flex-col justify-center px-4 py-3 min-w-0">
                  <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-[#7c8594]">
                    ROBOTIC STACK SIMULATOR / TECH EXPLORER
                  </div>
                  <h2 className="truncate font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-extrabold tracking-tight text-[#181c24]">
                    Medusa Stack<span className="text-[#e94e34]">/</span>
                  </h2>
                  <div className="truncate font-mono text-[9px] sm:text-[10px] text-[#7c8594]">
                    {selectedSkill.name.toUpperCase()} · {selectedSkill.tagline.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* Center Segmented Load Bar */}
              <div className="hidden sm:flex flex-col justify-center px-5 py-3 lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#e4e8ea]">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] font-bold text-[#7c8594]">
                  <span>STACK LOAD</span>
                  <span className="text-[#181c24]">{selectedSkill.level}%</span>
                </div>
                <div className="grid grid-cols-20 gap-[2px]">
                  {Array.from({ length: 20 }).map((_, i) => {
                    const active = i < Math.round(selectedSkill.level / 5);
                    return (
                      <div
                        key={i}
                        className={`h-3 rounded-[1px] transition-colors ${
                          active ? "bg-[#181c24]" : "bg-[#e6eaec]"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Right Telemetry Counters */}
              <div className="grid grid-cols-3 lg:col-span-4 divide-x divide-[#e4e8ea] font-mono text-[10px]">
                <div className="px-3.5 py-2.5 sm:py-3">
                  <div className="text-[9px] text-[#8b94a3]">UNIT ID</div>
                  <div className="mt-0.5 font-bold text-[#181c24]">IND-447</div>
                </div>
                <div className="px-3.5 py-2.5 sm:py-3">
                  <div className="text-[9px] text-[#8b94a3]">STATUS</div>
                  <div className="mt-0.5 flex items-center gap-1 font-bold text-[#e94e34]">
                    <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#e94e34]" />
                    <span>{exploded ? "SPLIT" : "LOCKED"}</span>
                  </div>
                </div>
                <div className="px-3.5 py-2.5 sm:py-3">
                  <div className="text-[9px] text-[#8b94a3]">OPERATOR</div>
                  <div className="mt-0.5 truncate font-bold text-[#181c24]">INDRAJIT</div>
                </div>
              </div>
            </div>

            {/* MAIN 3-COLUMN MEDUSA WORKSPACE */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT DATA PANELS (01, 02, 03) */}
              <div className="order-2 lg:order-1 lg:col-span-3 space-y-3 p-3 sm:p-4 border-t lg:border-t-0 lg:border-r border-[#e4e8ea] bg-[#eff3f3]">
                {/* 01 | ACTIVE NODE */}
                <div className="rounded-2xl border border-[#e4e8ea] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#8b94a3]">
                    <span>| ACTIVE NODE</span>
                    <span>01</span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <div>
                      <div className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-[#181c24]">
                        {selectedSkill.level}
                        <span className="ml-1 font-mono text-xs font-semibold text-[#8b94a3]">
                          %
                        </span>
                      </div>
                      <div className="font-mono text-[9.5px] uppercase text-[#8b94a3]">
                        {selectedSkill.name}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#181c24]">
                        {selectedSkill.experience}
                      </div>
                      <div className="font-mono text-[9px] uppercase text-[#8b94a3]">
                        TENURE
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-[2px] flex-1 bg-[#e8ecee] overflow-hidden">
                      <motion.div
                        animate={{ width: `${selectedSkill.level}%` }}
                        className="h-full bg-[#e94e34]"
                      />
                    </div>
                    <span className="h-2 w-2 rounded-full bg-[#e94e34]" />
                  </div>
                </div>

                {/* 02 | CORE POWER */}
                <div className="rounded-2xl border border-[#e4e8ea] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#8b94a3]">
                    <span>| CORE POWER</span>
                    <span>02</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-[#181c24]">
                        92<span className="text-xs text-[#8b94a3]">%</span>
                      </div>
                      <div className="font-mono text-[9px] text-[#8b94a3]">STACK SYNC</div>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-5 w-2 rounded-[2px] ${
                            i >= powerBlocks
                              ? "bg-[#e8ecee]"
                              : i < 3
                              ? "bg-[#e94e34]"
                              : "bg-[#4fd1c5]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#f1f4f5] pt-2.5 font-mono text-[9.5px]">
                    <div>
                      <div className="text-[#8b94a3]">UI</div>
                      <div className="font-bold text-[#181c24]">92%</div>
                    </div>
                    <div>
                      <div className="text-[#8b94a3]">API</div>
                      <div className="font-bold text-[#181c24]">88%</div>
                    </div>
                    <div>
                      <div className="text-[#8b94a3]">3D/AI</div>
                      <div className="font-bold text-[#181c24]">85%</div>
                    </div>
                  </div>
                </div>

                {/* 03 | STACK COIL */}
                <div className="rounded-2xl border border-[#e4e8ea] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-[#8b94a3]">
                    <span>| STACK COIL</span>
                    <span className="rounded bg-[#4fd1c5]/20 px-1.5 py-0.5 text-[9px] text-[#0d9488]">
                      COILING
                    </span>
                  </div>
                  <div className="space-y-2">
                    {SKILLS.slice(0, 8).map((s, idx) => {
                      const active = idx === selectedIndex;
                      return (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          className="flex w-full cursor-pointer items-center gap-2 text-left group"
                        >
                          <span
                            className={`w-16 truncate font-mono text-[9.5px] font-bold ${
                              active
                                ? "text-[#e94e34]"
                                : "text-[#64748b] group-hover:text-[#181c24]"
                            }`}
                          >
                            {s.name}
                          </span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eef2f3]">
                            <div
                              className={`h-full rounded-full transition-all ${
                                active ? "bg-[#0d9488]" : "bg-[#e94e34]"
                              }`}
                              style={{ width: `${s.level}%` }}
                            />
                          </div>
                          <span className="w-7 text-right font-mono text-[9.5px] font-bold text-[#334155]">
                            {s.level}%
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* CENTER 3D MEDUSA JELLYFISH VIEWPORT */}
              <div className="order-1 lg:order-2 relative lg:col-span-6 flex flex-col justify-between bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#f1f6f6_68%,#e6efef_100%)]">
                <div className="flex items-center justify-between px-4 pt-3 font-mono text-[9.5px] text-[#8b94a3]">
                  <span>MODEL JF-4 // REV 8</span>
                  <span>{exploded ? "EXPLODED VIEW" : "ASSEMBLED CORE"}</span>
                </div>

                <TechConstellation3D
                  selectedSkill={selectedSkill}
                  exploded={exploded}
                  showLabels={showLabels}
                  turntable={turntable}
                  activePart={activeAssembly}
                  pointerRef={pointerRef}
                />

                <div className="flex items-end justify-between px-4 pb-3">
                  <div>
                    <div className="font-mono text-[9px] uppercase text-[#8b94a3]">
                      ACTIVE MODULE
                    </div>
                    <div className="font-[family-name:var(--font-syne)] text-lg sm:text-xl font-extrabold uppercase text-[#e94e34]">
                      {selectedSkill.name}
                    </div>
                  </div>
                  <div className="font-mono text-[9.5px] text-[#7c8594]">
                    MOVE CURSOR TO STEER · {selectedSkill.category.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* RIGHT CONTROL PANELS (04, 05, 06, 07) */}
              <div className="order-3 lg:col-span-3 space-y-3 p-3 sm:p-4 border-t lg:border-t-0 lg:border-l border-[#e4e8ea] bg-[#eff3f3]">
                {/* 04 | DEPTH & TILT LIVE HORIZON GAUGE */}
                <div className="rounded-2xl border border-[#e4e8ea] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#8b94a3]">
                    <span>| DEPTH &amp; TILT</span>
                    <span>04</span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-4">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#dce2e4] bg-gradient-to-b from-white to-[#4fd1c5]/25">
                      <div
                        className="absolute inset-x-[-20%] top-1/2 h-[1.5px] bg-[#e94e34] transition-transform duration-75"
                        style={{
                          transform: `translateY(${-tilt.pitch * 1.1}px) rotate(${tilt.roll}deg)`,
                        }}
                      />
                      <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e94e34]" />
                    </div>
                    <div className="flex-1 space-y-1 font-mono text-[9.5px]">
                      <div className="flex justify-between">
                        <span className="text-[#8b94a3]">PITCH</span>
                        <span className="font-bold text-[#181c24]">{tilt.pitch}°</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8b94a3]">ROLL</span>
                        <span className="font-bold text-[#181c24]">{tilt.roll}°</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8b94a3]">SYNC</span>
                        <span className="font-bold text-[#0d9488]">{selectedSkill.level}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 05 | ASSEMBLIES */}
                <div className="rounded-2xl border border-[#e4e8ea] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-[#8b94a3]">
                    <span>| ASSEMBLIES</span>
                    <span>05</span>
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
                              ? "border-[#e94e34] bg-[#e94e34] text-white"
                              : "border-[#e2e7e9] bg-[#f8fafa] text-[#475569] hover:border-[#94a3b8]"
                          }`}
                        >
                          {a.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 06 | DISPLAY */}
                <div className="rounded-2xl border border-[#e4e8ea] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-[#8b94a3]">
                    <span>| DISPLAY</span>
                    <span>06</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setShowLabels((prev) => !prev)}
                      className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                        showLabels
                          ? "border-[#e94e34] bg-[#e94e34] text-white"
                          : "border-[#e2e7e9] bg-[#f8fafa] text-[#475569]"
                      }`}
                    >
                      LABELS
                    </button>
                    <button
                      type="button"
                      onClick={() => setExploded((prev) => !prev)}
                      className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                        exploded
                          ? "border-[#0d9488] bg-[#4fd1c5]/20 text-[#0f766e]"
                          : "border-[#e2e7e9] bg-[#f8fafa] text-[#475569]"
                      }`}
                    >
                      EXPLODED
                    </button>
                    <button
                      type="button"
                      onClick={() => setTurntable((prev) => !prev)}
                      className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                        turntable
                          ? "border-[#181c24] bg-[#181c24] text-white"
                          : "border-[#e2e7e9] bg-[#f8fafa] text-[#475569]"
                      }`}
                    >
                      TURNTABLE
                    </button>
                  </div>
                </div>

                {/* 07 | SUBSYSTEMS */}
                <div className="rounded-2xl border border-[#e4e8ea] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold text-[#8b94a3]">
                    <span>| SUBSYSTEMS</span>
                    <span>07</span>
                  </div>
                  <div className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
                    {filteredSkills.map((skill) => {
                      const idx = SKILLS.findIndex((s) => s.name === skill.name);
                      const isSel = idx === selectedIndex;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-2.5 py-1.5 text-left transition ${
                            isSel
                              ? "border-[#e94e34] bg-[#fff5f3]"
                              : "border-[#eef2f3] bg-[#f8fafa] hover:border-[#cbd5e1]"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="truncate font-mono text-[10px] font-bold text-[#181c24]">
                              {skill.name}
                            </div>
                            <div className="truncate font-mono text-[8.5px] text-[#8b94a3]">
                              {skill.experience}
                            </div>
                          </div>
                          <span
                            className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                              isSel
                                ? "bg-[#e94e34] text-white"
                                : "bg-[#4fd1c5]/20 text-[#0f766e]"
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
            <div className="flex flex-wrap items-center gap-3 border-t border-[#e4e8ea] bg-white px-4 py-3">
              <button
                type="button"
                onClick={() => setPlayingLog((prev) => !prev)}
                aria-label={playingLog ? "Pause skill cycle" : "Play skill cycle"}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#e94e34] text-white shadow-sm transition hover:scale-105"
              >
                {playingLog ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>

              <div className="flex-1 min-w-[180px]">
                <div className="mb-1 flex items-center justify-between font-mono text-[9px] text-[#8b94a3]">
                  <span>OPERATION LOG // CYCLE STACK</span>
                  <span className="font-bold text-[#181c24]">
                    0{selectedIndex + 1} / {SKILLS.length}
                  </span>
                </div>
                <div className="relative h-1.5 w-full rounded-full bg-[#e6eaec]">
                  <div
                    className="h-full rounded-full bg-[#e94e34] transition-all duration-300"
                    style={{
                      width: `${((selectedIndex + 1) / SKILLS.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <span className="hidden sm:inline font-mono text-[9.5px] text-[#7c8594]">
                MEDUSA JF-4 · INDRAJIT NASKAR
              </span>
            </div>
          </div>
        </ScrollLayer>
      </div>
    </section>
  );
}
