"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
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

const LORE_TAGS = [
  "React",
  "Next.js",
  "React Native",
  "Node.js",
  "PHP",
  "MySQL",
  "MongoDB",
  "SEO",
];

function ScrollAnimatedLoreAvatar({
  cursorDownward,
}: {
  cursorDownward: boolean | null;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [autoSmile, setAutoSmile] = useState(false);
  const [tapSmile, setTapSmile] = useState<boolean | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setAutoSmile((prev) => !prev);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const isSmiling =
    tapSmile !== null
      ? tapSmile
      : cursorDownward !== null
      ? cursorDownward
      : autoSmile;

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 24,
    restDelta: 0.001,
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const hoverRotX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 200,
    damping: 22,
  });
  const hoverRotY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 200,
    damping: 22,
  });

  const cardRotateX = useTransform(smooth, [0, 0.5, 1], [10, 0, -8]);
  const cardRotateY = useTransform(smooth, [0, 0.5, 1], [-10, 0, 8]);
  const cardScale = useTransform(smooth, [0, 0.5, 1], [0.93, 1.02, 0.96]);
  const imageY = useTransform(smooth, [0, 1], [-10, 10]);
  const imageScale = useTransform(smooth, [0, 0.5, 1], [1.08, 1.01, 1.06]);
  const badgeParallax = useTransform(smooth, [0, 1], [8, -8]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetMove = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={resetMove}
      onClick={() => setTapSmile((prev) => (prev === null ? !isSmiling : !prev))}
      className="cursor-pointer [perspective:1150px]"
    >
      <motion.div
        style={{
          rotateX: cardRotateX,
          rotateY: cardRotateY,
          scale: cardScale,
          transformStyle: "preserve-3d",
        }}
      >
        <motion.div
          style={{
            rotateX: hoverRotX,
            rotateY: hoverRotY,
            transformStyle: "preserve-3d",
          }}
          className="group relative overflow-hidden rounded-3xl p-[1.5px] shadow-[0_24px_75px_rgba(168,85,247,0.24)]"
        >
          {/* Rotating Conic Neon Frame */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-[55%] bg-[conic-gradient(from_0deg,#bef264_0deg,#22d3ee_120deg,#a855f7_240deg,#ff2a5f_320deg,#bef264_360deg)] opacity-65"
            />
          </div>

          <div className="relative h-[380px] sm:h-[435px] w-full overflow-hidden rounded-[22px] bg-[#0c0c16]">
            {/* Normal Studio Portrait */}
            <motion.div
              style={{ y: imageY, scale: imageScale }}
              animate={{ opacity: isSmiling ? 0 : 1 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={PROFILE.avatars.boss}
                alt="Indrajit Naskar Studio Portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-[50%_18%]"
              />
            </motion.div>

            {/* Smiling Studio Portrait (auto-cycles & activates when cursor moves downward) */}
            <motion.div
              style={{ y: imageY, scale: imageScale }}
              animate={{ opacity: isSmiling ? 1 : 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={PROFILE.avatars.bossSmile}
                alt="Indrajit Naskar Smiling Studio Portrait"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-[50%_18%]"
              />
            </motion.div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0c0c16] via-[#0c0c16]/85 to-transparent" />

            {/* Subtle Continuous Ambient Shimmer Sweep */}
            <motion.div
              animate={{ y: ["-30%", "135%"] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                repeatDelay: 2.8,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-x-0 h-14 bg-gradient-to-b from-transparent via-[#22d3ee]/16 to-transparent"
            />

            <motion.div
              style={{ y: badgeParallax }}
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-4 top-4 rounded-full border border-[#bef264]/45 bg-black/75 px-3 py-1 font-mono text-[10px] sm:text-[11px] font-bold text-[#bef264] backdrop-blur"
            >
              KOLKATA → GLOBAL
            </motion.div>
            <motion.div
              style={{ y: badgeParallax }}
              animate={{ x: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute right-4 top-4 rounded-full border px-3 py-1 font-mono text-[10px] sm:text-[11px] font-bold backdrop-blur transition-colors duration-300 ${
                isSmiling
                  ? "border-[#bef264]/60 bg-[#bef264]/20 text-[#bef264]"
                  : "border-white/15 bg-black/75 text-slate-200"
              }`}
            >
              {isSmiling ? "MOOD // SMILING" : "B.TECH CSE '24"}
            </motion.div>

            <div className="absolute inset-x-5 bottom-4">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#22d3ee]">
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#bef264]" />
                <span>@indrajit447 · ZYCON INFOTECH PVT LTD.</span>
              </div>
              <div className="mt-1 font-[family-name:var(--font-syne)] text-lg sm:text-xl font-bold leading-snug text-white">
                Turning Complex Ideas Into Snappy Products.
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function AboutLoreSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lastClientYRef = useRef<number | null>(null);
  const [cursorDownward, setCursorDownward] = useState<boolean | null>(null);
  const [activeCommit, setActiveCommit] = useState(0);
  const [hoveredCommit, setHoveredCommit] = useState<number | null>(null);

  useEffect(() => {
    if (hoveredCommit !== null) return;
    const timer = setInterval(() => {
      setActiveCommit((prev) => (prev + 1) % PROFILE.gitLog.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [hoveredCommit]);

  const handleSectionPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    if (lastClientYRef.current !== null) {
      const dy = e.clientY - lastClientYRef.current;
      if (dy > 1.5) {
        setCursorDownward(true);
      } else if (dy < -2) {
        setCursorDownward(false);
      }
    }
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const relY = (e.clientY - rect.top) / rect.height;
      if (relY > 0.45) {
        setCursorDownward(true);
      }
    }
    lastClientYRef.current = e.clientY;
  };

  const handleSectionPointerLeave = () => {
    lastClientYRef.current = null;
    setCursorDownward(null);
  };

  const currentCommit = hoveredCommit !== null ? hoveredCommit : activeCommit;

  return (
    <section
      id="lore"
      ref={sectionRef}
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className="relative overflow-x-clip py-16 sm:py-24 px-4 sm:px-6"
    >
      {/* Subtle Ambient Floating Orb */}
      <motion.div
        animate={{
          x: [0, 35, 0],
          y: [0, -25, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-[#a855f7]/12 blur-[110px]"
      />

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
          {/* Scroll + Cursor Animated 3D Portrait Bento Card */}
          <ScrollLayer
            layer={1}
            direction="left"
            className="min-w-0 lg:col-span-5"
          >
            <ScrollAnimatedLoreAvatar cursorDownward={cursorDownward} />
          </ScrollLayer>

          {/* Animated Live Git Log Career Feed */}
          <ScrollLayer
            layer={2}
            direction="right"
            className="min-w-0 flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0c0c16]/95 p-6 sm:p-8 lg:col-span-7 shadow-[0_20px_70px_rgba(0,0,0,0.45)]"
          >
            <div>
              <div className="mb-6 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                  <motion.span
                    animate={{ rotate: [0, 180, 360] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  >
                    <GitCommit className="h-4 w-4 text-[#bef264]" />
                  </motion.span>
                  <span>git log --oneline --indrajit</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#bef264]/30 bg-[#bef264]/10 px-2.5 py-1 font-mono text-[10px] font-bold text-[#bef264]">
                  <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#bef264]" />
                  MAIN BRANCH
                </span>
              </div>

              {/* Animated Timeline Feed */}
              <div className="relative space-y-3 sm:space-y-3.5">
                {/* Vertical Git Graph Spine */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute left-[22px] top-6 bottom-6 w-[1.5px] origin-top bg-gradient-to-b from-[#bef264]/60 via-[#a855f7]/50 to-[#ff2a5f]/50"
                />

                {PROFILE.gitLog.map((entry, idx) => {
                  const isActive = idx === currentCommit;
                  return (
                    <motion.div
                      key={entry.hash}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.1 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => setHoveredCommit(idx)}
                      onMouseLeave={() => setHoveredCommit(null)}
                      onClick={() => setActiveCommit(idx)}
                      className="relative flex cursor-pointer items-start gap-4 rounded-2xl p-4"
                    >
                      {isActive && (
                        <motion.div
                          layoutId="git-active-highlight"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-2xl border border-white/15 bg-gradient-to-r from-white/[0.07] via-white/[0.03] to-transparent shadow-[0_0_25px_rgba(168,85,247,0.14)]"
                        />
                      )}

                      {!isActive && (
                        <div className="absolute inset-0 rounded-2xl border border-white/5 bg-white/[0.015]" />
                      )}

                      <div className="relative z-10 mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                        {isActive && (
                          <motion.span
                            animate={{ scale: [1, 1.9, 1], opacity: [0.7, 0, 0.7] }}
                            transition={{ duration: 1.8, repeat: Infinity }}
                            className="absolute h-4 w-4 rounded-full"
                            style={{ backgroundColor: entry.color }}
                          />
                        )}
                        <div
                          className="h-3 w-3 rounded-full shadow-[0_0_12px_currentColor]"
                          style={{ backgroundColor: entry.color, color: entry.color }}
                        />
                      </div>

                      <div className="relative z-10 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <span className="text-[#a855f7]">{entry.hash}</span>
                          <span className="text-slate-500">·</span>
                          <span style={{ color: entry.color }}>{entry.date}</span>
                        </div>
                        <p
                          className={`mt-1 text-sm font-medium transition-colors ${
                            isActive ? "text-white" : "text-slate-300"
                          }`}
                        >
                          {entry.message}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/10">
              {LORE_TAGS.map((tag, idx) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: "spring",
                    stiffness: 340,
                    damping: 22,
                    delay: idx * 0.04,
                  }}
                  whileHover={{
                    scale: 1.09,
                    y: -2,
                    borderColor: "#bef264",
                    color: "#bef264",
                  }}
                  className="cursor-default rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300 transition-colors"
                >
                  #{tag}
                </motion.span>
              ))}
            </div>
          </ScrollLayer>
        </div>

        {/* Layer 3: Animated 4 Core Pillars */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <ScrollLayer key={p.title} layer={idx} direction="depth">
                <motion.div
                  whileHover={{ y: -7, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c16] p-6 transition-colors hover:border-white/25"
                >
                  {/* Animated Top Accent Line */}
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    style={{ backgroundColor: p.color }}
                  />
                  {/* Hover Radial Glow */}
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                    style={{ backgroundColor: p.color }}
                  />

                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.12 }}
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
                    style={{ color: p.color }}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>
                  <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#bef264]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {p.desc}
                  </p>
                </motion.div>
              </ScrollLayer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
