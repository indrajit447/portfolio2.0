"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { GitCommit, Code2, Cpu, Rocket, SearchCheck } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ScrollLayer } from "@/components/MotionLayer";

const PILLARS = [
  {
    icon: Code2,
    title: "Full-Stack Architecture",
    desc: "Next.js App Router, React, Node.js, Express, MongoDB & PostgreSQL built for production scale.",
    color: "#22d3ee",
  },
  {
    icon: Cpu,
    title: "AI & Real-Time Systems",
    desc: "Multi-AI recommendation pipelines (EMOTIQ-2.0) & low-latency Socket.IO telemetry.",
    color: "#bef264",
  },
  {
    icon: Rocket,
    title: "3D Spatial & Motion UI",
    desc: "Three.js WebGL scenes + Framer Motion spring physics that turn visitors into fans.",
    color: "#a855f7",
  },
  {
    icon: SearchCheck,
    title: "SEO & Core Web Vitals",
    desc: "Semantic markup, structured metadata, and 20%+ load-time optimizations in real client work.",
    color: "#ff2a5f",
  },
];

function ScrollAnimatedLoreAvatar() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 24,
    restDelta: 0.001,
  });

  const cardRotateX = useTransform(smooth, [0, 0.5, 1], [11, 0, -9]);
  const cardRotateY = useTransform(smooth, [0, 0.5, 1], [-12, 0, 10]);
  const cardScale = useTransform(smooth, [0, 0.5, 1], [0.92, 1.03, 0.95]);
  const imageY = useTransform(smooth, [0, 1], [-18, 18]);
  const imageScale = useTransform(smooth, [0, 0.5, 1], [1.14, 1.03, 1.12]);
  const scanTop = useTransform(smooth, [0.15, 0.85], ["-15%", "115%"]);
  const badgeParallax = useTransform(smooth, [0, 1], [12, -12]);

  return (
    <div ref={stageRef} className="[perspective:1100px]">
      <motion.div
        style={{
          rotateX: cardRotateX,
          rotateY: cardRotateY,
          scale: cardScale,
          transformStyle: "preserve-3d",
        }}
        className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#0c0c16] shadow-[0_24px_75px_rgba(168,85,247,0.2)]"
      >
        <div className="relative h-80 sm:h-96 w-full overflow-hidden">
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="absolute inset-0"
          >
            <Image
              src={PROFILE.avatars.boss}
              alt="Indrajit Naskar Studio Portrait"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-top"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c16] via-[#0c0c16]/30 to-transparent" />

          {/* Scroll-driven Neon Holographic Scan Beam */}
          <motion.div
            style={{ top: scanTop }}
            className="pointer-events-none absolute inset-x-0 h-14 bg-gradient-to-b from-transparent via-[#bef264]/35 to-transparent"
          />

          <motion.div
            style={{ y: badgeParallax }}
            className="absolute left-4 top-4 rounded-full border border-[#bef264]/40 bg-black/75 px-3 py-1 font-mono text-[11px] font-bold text-[#bef264] backdrop-blur"
          >
            KOLKATA → GLOBAL
          </motion.div>
          <motion.div
            style={{ y: badgeParallax }}
            className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[11px] text-slate-200 backdrop-blur"
          >
            B.TECH CSE &apos;24
          </motion.div>

          <div className="absolute inset-x-5 bottom-5">
            <div className="font-mono text-xs text-[#22d3ee]">
              @indrajit447 · ZYCON INFOTECH PVT LTD.
            </div>
            <div className="mt-1 font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
              Turning Complex Ideas Into Snappy Products.
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function AboutLoreSection() {
  return (
    <section id="lore" className="relative overflow-x-clip py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Layer 1: Section Header */}
        <ScrollLayer layer={0} direction="up">
          <div className="mb-10 sm:mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-2 font-mono text-xs uppercase tracking-widest text-[#bef264]">
                02 // THE ORIGIN LORE
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-5xl">
                NOT YOUR AVERAGE <span className="text-[#a855f7]">DEV BIO.</span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {PROFILE.bioLead}
            </p>
          </div>
        </ScrollLayer>

        {/* Layer 2: Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Scroll-Animated 3D Portrait Bento Card */}
          <ScrollLayer
            layer={1}
            direction="left"
            className="min-w-0 lg:col-span-5"
          >
            <ScrollAnimatedLoreAvatar />
          </ScrollLayer>

          {/* Git Log Career Feed */}
          <ScrollLayer
            layer={2}
            direction="right"
            className="min-w-0 flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0c0c16] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                  <GitCommit className="h-4 w-4 text-[#bef264]" />
                  <span>git log --oneline --indrajit</span>
                </div>
                <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-400">
                  MAIN BRANCH
                </span>
              </div>

              <div className="space-y-3.5 sm:space-y-4">
                {PROFILE.gitLog.map((entry, idx) => (
                  <motion.div
                    key={entry.hash}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.14 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition hover:border-white/15 hover:bg-white/[0.04]"
                  >
                    <div
                      className="mt-1 h-3 w-3 shrink-0 rounded-full shadow-[0_0_12px_currentColor]"
                      style={{ backgroundColor: entry.color, color: entry.color }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <span className="text-[#a855f7]">{entry.hash}</span>
                        <span className="text-slate-500">·</span>
                        <span style={{ color: entry.color }}>{entry.date}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-slate-200">
                        {entry.message}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/10">
              {["React", "Next.js", "React Native", "Node.js", "PHP", "MySQL", "MongoDB", "SEO"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300"
                  >
                    #{tag}
                  </span>
                )
              )}
            </div>
          </ScrollLayer>
        </div>

        {/* Layer 3: 4 Core Pillars */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <ScrollLayer
                key={p.title}
                layer={idx}
                direction="depth"
                className="group rounded-3xl border border-white/10 bg-[#0c0c16] p-6 transition hover:-translate-y-1 hover:border-white/25"
              >
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition group-hover:scale-110"
                  style={{ color: p.color }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {p.desc}
                </p>
              </ScrollLayer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
