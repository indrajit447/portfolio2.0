"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Cpu, Layers } from "lucide-react";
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
      <div className="mx-auto max-w-7xl">
        {/* Layer 1: Header */}
        <ScrollLayer layer={0} direction="up">
          <div className="mb-8 sm:mb-12 flex flex-col gap-3 sm:gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#22d3ee]">
                03 // 3D TECH CONSTELLATION
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-5xl">
                SPIN THE <span className="text-[#bef264]">STACK UNIVERSE.</span>
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-slate-400">
              Move your cursor across the 3D WebGL orb cluster or tap any floating node to inspect real-world mastery and production context.
            </p>
          </div>
        </ScrollLayer>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-start">
          {/* Layer 2: Interactive 3D WebGL Constellation */}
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

          {/* Layer 3: Active Node Inspector + Filterable Matrix */}
          <ScrollLayer
            layer={2}
            direction="right"
            className="min-w-0 w-full lg:col-span-6 flex flex-col gap-4 sm:gap-5"
          >
            {/* Active Node Inspector Card */}
            <div className="rounded-2xl sm:rounded-3xl border border-white/15 bg-[#0c0c16] p-4 sm:p-6 shadow-[0_20px_60px_rgba(34,211,238,0.12)]">
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400">
                    <Cpu className="h-3.5 w-3.5 shrink-0 text-[#bef264]" />
                    <span>{selectedSkill.category}</span>
                    <span>·</span>
                    <span className="text-[#22d3ee]">{selectedSkill.experience}</span>
                  </div>
                  <h3 className="mt-1 truncate font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-extrabold text-white">
                    {selectedSkill.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300">
                    {selectedSkill.tagline}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <div
                    className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-extrabold"
                    style={{ color: selectedSkill.color }}
                  >
                    {selectedSkill.level}%
                  </div>
                  <div className="font-mono text-[9px] sm:text-[10px] uppercase text-slate-400">
                    PROFICIENCY
                  </div>
                </div>
              </div>

              <div className="mt-4 sm:mt-5 h-2 sm:h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${selectedSkill.level}%`,
                    background: `linear-gradient(90deg, #a855f7, ${selectedSkill.color})`,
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
                      ? "border-[#bef264] bg-[#bef264] text-black"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Bento Skill Grid */}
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
                    onClick={() => setSelectedSkill(skill)}
                    className={`group min-w-0 cursor-pointer rounded-2xl border p-3 sm:p-3.5 text-left transition ${
                      active
                        ? "border-[#bef264] bg-[#bef264]/10"
                        : "border-white/10 bg-[#0c0c16] hover:border-white/25 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="truncate text-xs sm:text-sm font-bold text-white group-hover:text-[#bef264]">
                        {skill.name}
                      </span>
                      <Layers
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: skill.color }}
                      />
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-1 font-mono text-[9.5px] sm:text-[10px] text-slate-400">
                      <span className="truncate">{skill.experience}</span>
                      <span className="shrink-0 text-slate-200">{skill.level}%</span>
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
