"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Cpu, Layers } from "lucide-react";
import { SKILLS, SkillNode } from "@/data/portfolio";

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
    <section id="stack" className="relative py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 font-mono text-xs uppercase tracking-widest text-[#22d3ee]">
              03 // 3D TECH CONSTELLATION
            </div>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-5xl">
              SPIN THE <span className="text-[#bef264]">STACK UNIVERSE.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Drag the 3D WebGL orb cluster or click any floating node to inspect real-world mastery and production context.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left: Interactive 3D WebGL Constellation */}
          <div className="lg:col-span-6">
            <TechConstellation3D
              selectedSkill={selectedSkill}
              onSelectSkill={setSelectedSkill}
            />
          </div>

          {/* Right: Active Node Inspector + Filterable Matrix */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* Active Node Inspector Card */}
            <div className="rounded-3xl border border-white/15 bg-[#0c0c16] p-6 shadow-[0_20px_60px_rgba(34,211,238,0.12)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    <Cpu className="h-3.5 w-3.5 text-[#bef264]" />
                    <span>{selectedSkill.category}</span>
                    <span>·</span>
                    <span className="text-[#22d3ee]">{selectedSkill.experience}</span>
                  </div>
                  <h3 className="mt-1 font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white">
                    {selectedSkill.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    {selectedSkill.tagline}
                  </p>
                </div>

                <div className="text-right">
                  <div
                    className="font-[family-name:var(--font-syne)] text-3xl font-extrabold"
                    style={{ color: selectedSkill.color }}
                  >
                    {selectedSkill.level}%
                  </div>
                  <div className="font-mono text-[10px] uppercase text-slate-400">
                    PROFICIENCY
                  </div>
                </div>
              </div>

              <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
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
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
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
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {visibleSkills.map((skill) => {
                const active = selectedSkill.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className={`group cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? "border-[#bef264] bg-[#bef264]/10"
                        : "border-white/10 bg-[#0c0c16] hover:border-white/25 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white group-hover:text-[#bef264]">
                        {skill.name}
                      </span>
                      <Layers
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: skill.color }}
                      />
                    </div>
                    <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-slate-400">
                      <span>{skill.experience}</span>
                      <span className="text-slate-200">{skill.level}%</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
