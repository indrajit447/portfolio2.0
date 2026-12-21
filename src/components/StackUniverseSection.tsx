"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Activity, Cpu, Layers } from "lucide-react";
import { SKILLS, SkillNode } from "@/data/portfolio";
import { ScrollLayer, ParallaxLayer } from "@/components/MotionLayer";

const TechConstellation3D = dynamic(
  () => import("@/components/three/TechConstellation3D"),
  { ssr: false }
);

const CATEGORIES = [
  "ALL",
  "Frontend",
  "Backend & AI",
  "Data & Cloud",
  "Languages & Tools",
] as const;

export default function StackUniverseSection() {
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILLS[0]);
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("ALL");

  const visibleSkills =
    activeCategory === "ALL"
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="stack" className="relative overflow-x-clip py-16 sm:py-24 px-4 sm:px-6">
      {/* Subtle Aqua Deep-Sea Ambient Glow */}
      <div className="pointer-events-none absolute right-0 top-24 -z-10 h-80 w-80 rounded-full bg-[#22d3ee]/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl">
        {/* Layer 1: Medusa Header */}
        <ScrollLayer layer={0} direction="up">
          <div className="mb-8 sm:mb-12 flex flex-col gap-3 sm:gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#22d3ee]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#22d3ee]" />
                <span>03 // MEDUSA 3D TECH EXPLORER</span>
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-5xl">
                MEDUSA <span className="text-[#22d3ee]">STACK</span>{" "}
                <span className="text-[#bef264]">CORE.</span>
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-slate-400">
              An interactive split-part 3D robot jellyfish explorer—move your cursor to steer, toggle <strong className="text-[#22d3ee]">SPLIT PARTS</strong>, or click any telemetry node to inspect skills.
            </p>
          </div>
        </ScrollLayer>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-start">
          {/* Layer 2: Interactive 3D Medusa Robot Jellyfish */}
          <ScrollLayer
            layer={1}
            direction="depth"
            className="min-w-0 w-full lg:col-span-6"
          >
            <ParallaxLayer distance={14}>
              <TechConstellation3D
                selectedSkill={selectedSkill}
                onSelectSkill={setSelectedSkill}
              />
            </ParallaxLayer>
          </ScrollLayer>

          {/* Layer 3: Medusa White & Aqua Inspired Data Panels */}
          <ScrollLayer
            layer={2}
            direction="right"
            className="min-w-0 w-full lg:col-span-6 flex flex-col gap-4 sm:gap-5"
          >
            {/* Active Telemetry Data Panel (Crisp Aqua & Frost HUD) */}
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#22d3ee]/30 bg-gradient-to-br from-[#0b1824]/95 via-[#09101a]/95 to-[#0c0c16] p-5 sm:p-6 shadow-[0_20px_65px_rgba(34,211,238,0.14)]">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#22d3ee] via-white to-[#bef264]" />

              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-cyan-200/80">
                    <Cpu className="h-3.5 w-3.5 shrink-0 text-[#22d3ee]" />
                    <span>{selectedSkill.category}</span>
                    <span>·</span>
                    <span className="rounded bg-[#22d3ee]/15 px-1.5 py-0.5 text-[#22d3ee]">
                      {selectedSkill.experience}
                    </span>
                  </div>
                  <h3 className="mt-1.5 truncate font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-extrabold text-white">
                    {selectedSkill.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300">
                    {selectedSkill.tagline}
                  </p>
                </div>

                <div className="shrink-0 rounded-2xl border border-[#22d3ee]/30 bg-black/45 px-3.5 py-2 text-right">
                  <div
                    className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-extrabold"
                    style={{ color: selectedSkill.color }}
                  >
                    {selectedSkill.level}%
                  </div>
                  <div className="flex items-center justify-end gap-1 font-mono text-[9px] uppercase text-[#a5f3fc]">
                    <Activity className="h-2.5 w-2.5" />
                    <span>SYNC</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 sm:mt-5 h-2 sm:h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={false}
                  animate={{ width: `${selectedSkill.level}%` }}
                  transition={{ type: "spring", stiffness: 180, damping: 24 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, #22d3ee, #f8fafc, ${selectedSkill.color})`,
                  }}
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold transition ${
                    activeCategory === cat
                      ? "border-[#22d3ee] bg-[#22d3ee] text-black shadow-[0_0_18px_rgba(34,211,238,0.4)]"
                      : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-[#22d3ee]/45 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Aqua Telemetry Skill Matrix */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 sm:grid-cols-3">
              {visibleSkills.map((skill, idx) => {
                const active = selectedSkill.name === skill.name;
                return (
                  <motion.button
                    key={skill.name}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.35, delay: idx * 0.025 }}
                    whileHover={{ y: -2 }}
                    onClick={() => setSelectedSkill(skill)}
                    className={`group min-w-0 cursor-pointer rounded-2xl border p-3 sm:p-3.5 text-left transition ${
                      active
                        ? "border-[#22d3ee] bg-[#0b1f2c] shadow-[0_0_22px_rgba(34,211,238,0.2)]"
                        : "border-white/10 bg-[#0a1019]/90 hover:border-[#22d3ee]/40 hover:bg-[#0c1622]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="truncate text-xs sm:text-sm font-bold text-white group-hover:text-[#a5f3fc]">
                        {skill.name}
                      </span>
                      <Layers
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: active ? "#22d3ee" : skill.color }}
                      />
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-1 font-mono text-[9.5px] sm:text-[10px] text-slate-400">
                      <span className="truncate">{skill.experience}</span>
                      <span className="shrink-0 text-[#a5f3fc]">{skill.level}%</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </ScrollLayer>
        </div>
      </div>
    </section>
  );
}
