"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Calendar,
  MapPin,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Droplets,
  Eye,
} from "lucide-react";
import { EXPERIENCES, EDUCATION, CERTIFICATIONS } from "@/data/portfolio";
import { ScrollLayer } from "@/components/MotionLayer";

type OrbitCategory = "ALL" | "EXPERIENCE" | "DEGREE" | "CREDENTIALS";

interface JourneyItem {
  id: string;
  category: Exclude<OrbitCategory, "ALL">;
  badge: string;
  title: string;
  org: string;
  duration: string;
  location: string;
  status: string;
  summary: string;
  bullets: string[];
  tags: string[];
  accent: string;
}

const JOURNEY_ITEMS: JourneyItem[] = [
  ...EXPERIENCES.map((exp, idx) => ({
    id: `exp-${idx}`,
    category: "EXPERIENCE" as const,
    badge: exp.status === "ACTIVE" ? "ACTIVE ROLE" : "INTERNSHIP",
    title: exp.role,
    org: exp.company,
    duration: exp.duration,
    location: `${exp.location} · ${exp.type}`,
    status: exp.status,
    summary: exp.description,
    bullets: exp.achievements,
    tags: exp.technologies,
    accent: exp.accent,
  })),
  ...EDUCATION.map((edu, idx) => ({
    id: `edu-${idx}`,
    category: "DEGREE" as const,
    badge: edu.badge,
    title: edu.degree,
    org: edu.institution,
    duration: edu.duration,
    location: edu.campus,
    status: "COMPLETED",
    summary: `Academic foundation at ${edu.campus}.`,
    bullets: edu.highlights,
    tags: ["CSE", "Algorithms", "Web Systems"],
    accent: edu.accent,
  })),
  ...CERTIFICATIONS.map((cert, idx) => ({
    id: `cert-${idx}`,
    category: "CREDENTIALS" as const,
    badge: "VERIFIED CERT",
    title: cert.title,
    org: cert.issuer,
    duration: cert.date,
    location: `Credential ID: ${cert.credentialId}`,
    status: "VERIFIED",
    summary: `Industry-recognized certification issued by ${cert.issuer}.`,
    bullets: [
      `Credential ID: ${cert.credentialId}`,
      `Validated skills: ${cert.skills.join(", ")}`,
    ],
    tags: cert.skills,
    accent: cert.accent,
  })),
];

interface InkMaskDrop {
  xPct: number;
  yPct: number;
  radius: number;
  targetRadius: number;
  life: number;
  maxLife: number;
}

interface InkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  color: string;
  alpha: number;
  decay: number;
}

const INK_PALETTE = ["#22d3ee", "#a855f7", "#3b82f6", "#bef264", "#ff2a5f"];

export default function JourneySection() {
  const [filter, setFilter] = useState<OrbitCategory>("ALL");
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealAll, setRevealAll] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inkCanvasRef = useRef<HTMLCanvasElement>(null);
  const revealLayerRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  const maskDropsRef = useRef<InkMaskDrop[]>([
    { xPct: 28, yPct: 36, radius: 4, targetRadius: 24, life: 0, maxLife: 9999 },
    { xPct: 68, yPct: 58, radius: 4, targetRadius: 22, life: 0, maxLife: 9999 },
  ]);
  const particlesRef = useRef<InkParticle[]>([]);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const scrollTargetRef = useRef(0);
  const lastScrollSpawnRef = useRef(0);

  const activeItem = JOURNEY_ITEMS[activeIndex] ?? JOURNEY_ITEMS[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (val) => {
      scrollTargetRef.current = val;
    });
  }, [scrollYProgress]);

  const spawnInkAt = useCallback(
    (clientX: number, clientY: number, accentColor: string, burst = false) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const lx = clientX - rect.left;
      const ly = clientY - rect.top;
      const xPct = Math.max(0, Math.min(100, (lx / rect.width) * 100));
      const yPct = Math.max(0, Math.min(100, (ly / rect.height) * 100));

      const drops = maskDropsRef.current;
      const last = drops[drops.length - 1];
      const movedEnough =
        !last || Math.hypot(xPct - last.xPct, yPct - last.yPct) > 4.2 || burst;

      if (movedEnough) {
        drops.push({
          xPct,
          yPct,
          radius: burst ? 8 : 5,
          targetRadius: burst ? 36 : 22 + Math.random() * 11,
          life: 0,
          maxLife: 14,
        });
        if (drops.length > 22) {
          drops.shift();
        }
      }

      const count = burst ? 18 : 5;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (burst ? 1.8 : 0.65) + Math.random() * 1.4;
        particlesRef.current.push({
          x: lx + (Math.random() - 0.5) * 14,
          y: ly + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 4 + Math.random() * 8,
          maxRadius: (burst ? 52 : 30) + Math.random() * 24,
          color:
            i % 3 === 0
              ? accentColor
              : INK_PALETTE[(i + Math.floor(Math.random() * 4)) % INK_PALETTE.length],
          alpha: burst ? 0.55 : 0.34,
          decay: burst ? 0.012 : 0.018,
        });
      }
      if (particlesRef.current.length > 140) {
        particlesRef.current.splice(0, particlesRef.current.length - 140);
      }

      if (cursorRingRef.current) {
        cursorRingRef.current.style.opacity = "1";
        cursorRingRef.current.style.transform = `translate3d(${lx.toFixed(
          1
        )}px, ${ly.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
    },
    []
  );

  const triggerInkSplashTransition = useCallback((accent: string) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    spawnInkAt(
      rect.left + rect.width * (0.35 + Math.random() * 0.3),
      rect.top + rect.height * (0.35 + Math.random() * 0.3),
      accent,
      true
    );
  }, [spawnInkAt]);

  const handleResetInk = () => {
    setRevealAll(false);
    maskDropsRef.current = [
      { xPct: 50, yPct: 48, radius: 4, targetRadius: 18, life: 0, maxLife: 16 },
    ];
    particlesRef.current = [];
  };

  // 60fps Fluid Abyssal Ink Canvas + Dynamic Reveal Mask loop
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const stage = stageRef.current;
      const canvas = inkCanvasRef.current;
      const revealLayer = revealLayerRef.current;

      if (stage && canvas && revealLayer) {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
          canvas.width = w;
          canvas.height = h;
        }

        // Scroll-triggered ink wash wave as user scrolls across Section 05
        const sp = scrollTargetRef.current;
        if (
          sp > 0.16 &&
          sp < 0.86 &&
          Math.abs(sp - lastScrollSpawnRef.current) > 0.045
        ) {
          lastScrollSpawnRef.current = sp;
          const tNorm = (sp - 0.16) / 0.7;
          const sx = Math.max(10, Math.min(90, 15 + tNorm * 72 + (Math.random() - 0.5) * 14));
          const sy = 25 + Math.sin(tNorm * Math.PI * 2.5) * 28 + 22;
          maskDropsRef.current.push({
            xPct: sx,
            yPct: sy,
            radius: 6,
            targetRadius: 28 + Math.random() * 10,
            life: 0,
            maxLife: 18,
          });
          if (maskDropsRef.current.length > 22) {
            maskDropsRef.current.shift();
          }
          particlesRef.current.push({
            x: (sx / 100) * w,
            y: (sy / 100) * h,
            vx: (Math.random() - 0.5) * 0.9,
            vy: (Math.random() - 0.5) * 0.9,
            radius: 10,
            maxRadius: 68,
            color: "#22d3ee",
            alpha: 0.36,
            decay: 0.011,
          });
        }

        // Update ink mask drops smoothly
        const drops = maskDropsRef.current;
        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];
          d.life += dt;
          d.radius += (d.targetRadius - d.radius) * 0.12;
          if (i < drops.length - 2 && d.life > d.maxLife) {
            drops.splice(i, 1);
          }
        }

        // Build hardware-accelerated multi-pool ink gradient mask
        if (revealAll) {
          revealLayer.style.maskImage = "none";
          revealLayer.style.webkitMaskImage = "none";
        } else if (drops.length > 0) {
          const grads = drops.map((d) => {
            const fade = d.life > d.maxLife - 2 ? Math.max(0.25, (d.maxLife - d.life) / 2) : 1;
            const innerR = Math.max(4, d.radius * 0.56).toFixed(1);
            const outerR = Math.max(8, d.radius).toFixed(1);
            return `radial-gradient(circle ${outerR}% at ${d.xPct.toFixed(1)}% ${d.yPct.toFixed(
              1
            )}%, rgba(0,0,0,${fade.toFixed(2)}) ${innerR}%, transparent 100%)`;
          });
          const maskValue = grads.join(", ");
          revealLayer.style.maskImage = maskValue;
          revealLayer.style.webkitMaskImage = maskValue;
        } else {
          const emptyMask = "radial-gradient(circle 0% at 50% 50%, black 0%, transparent 100%)";
          revealLayer.style.maskImage = emptyMask;
          revealLayer.style.webkitMaskImage = emptyMask;
        }

        // Render bioluminescent liquid ink droplets & tendrils on Canvas2D
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, w, h);

          // Soft abyssal navy wash aura around active drops
          ctx.globalCompositeOperation = "screen";
          const parts = particlesRef.current;
          for (let i = parts.length - 1; i >= 0; i--) {
            const p = parts[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.96;
            p.vy *= 0.96;
            p.radius += (p.maxRadius - p.radius) * 0.08;
            p.alpha -= p.decay;

            if (p.alpha <= 0.01) {
              parts.splice(i, 1);
              continue;
            }

            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
            g.addColorStop(0, `${p.color}55`);
            g.addColorStop(0.5, `${p.color}22`);
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();

            // Delicate luminous ink-ring edge
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = p.alpha * 0.45;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 0.72, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [revealAll]);

  const filteredItems = useMemo(
    () =>
      filter === "ALL"
        ? JOURNEY_ITEMS
        : JOURNEY_ITEMS.filter((it) => it.category === filter),
    [filter]
  );

  const selectMilestone = (idx: number) => {
    setActiveIndex(idx);
    const nextItem = JOURNEY_ITEMS[idx];
    if (nextItem) {
      triggerInkSplashTransition(nextItem.accent);
    }
  };

  const handleCategoryChange = (cat: OrbitCategory) => {
    setFilter(cat);
    if (cat !== "ALL") {
      const firstIdx = JOURNEY_ITEMS.findIndex((i) => i.category === cat);
      if (firstIdx !== -1) selectMilestone(firstIdx);
    }
  };

  const CategoryIcon =
    activeItem.category === "EXPERIENCE"
      ? Briefcase
      : activeItem.category === "DEGREE"
        ? GraduationCap
        : ShieldCheck;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative overflow-x-clip py-16 sm:py-24 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        {/* Layer 1: Editorial Header + Category Filter Pills */}
        <ScrollLayer layer={0} direction="up">
          <div className="mb-8 sm:mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#ff2a5f]">
                <span>05 // ABYSSAL INK REVEAL</span>
                <span className="text-slate-500">·</span>
                <span className="text-[#bef264]">
                  0{activeIndex + 1} / 0{JOURNEY_ITEMS.length}
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-5xl">
                CAREER <span className="text-[#22d3ee]">INK REVEAL.</span>
              </h2>
              <p className="mt-2 max-w-xl text-xs sm:text-sm text-slate-400">
                Move your cursor or scroll across the engraved abyssal canvas to paint luminous navy ink and unmask Indrajit&apos;s experience, degree &amp; verified credentials.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
              {(["ALL", "EXPERIENCE", "DEGREE", "CREDENTIALS"] as OrbitCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] font-bold transition ${filter === cat
                      ? "border-[#bef264] bg-[#bef264] text-black shadow-[0_0_20px_rgba(190,242,100,0.35)]"
                      : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/30 hover:text-white"
                      }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>
        </ScrollLayer>

        {/* Layer 2: Interactive MotionSites Abyssal Ink Reveal Stage */}
        <ScrollLayer layer={1} direction="depth">
          <div
            ref={stageRef}
            onPointerMove={(e) => {
              if (e.pointerType === "touch") return;
              const prev = lastPointRef.current;
              if (
                !prev ||
                Math.hypot(e.clientX - prev.x, e.clientY - prev.y) > 8
              ) {
                lastPointRef.current = { x: e.clientX, y: e.clientY };
                spawnInkAt(e.clientX, e.clientY, activeItem.accent, false);
              }
            }}
            onPointerDown={(e) => {
              spawnInkAt(e.clientX, e.clientY, activeItem.accent, true);
            }}
            onPointerLeave={() => {
              lastPointRef.current = null;
              if (cursorRingRef.current) {
                cursorRingRef.current.style.opacity = "0";
              }
            }}
            className="relative flex h-[540px] sm:h-[465px] lg:h-[450px] w-full flex-col justify-between overflow-hidden rounded-[28px] sm:rounded-[34px] border border-white/12 bg-[#050814] shadow-[0_30px_100px_rgba(34,211,238,0.14)] touch-pan-y select-none cursor-crosshair"
          >
            {/* Top Abyssal HUD Controls */}
            <div className="pointer-events-none relative z-30 flex shrink-0 flex-wrap items-center justify-between gap-2 px-4 pt-3.5 sm:px-7 sm:pt-5">
              <div className="flex items-center gap-2 rounded-full border border-[#22d3ee]/30 bg-[#050918]/85 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] text-slate-200 backdrop-blur-md">
                <Droplets className="h-3.5 w-3.5 text-[#22d3ee]" />
                <span>
                  {revealAll
                    ? "FULL INK WASH ACTIVE · MOVE CURSOR FOR BIOLUMINESCENCE"
                    : "PAINT CURSOR OR SCROLL TO UNMASK ENGRAVED DOSSIER"}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRevealAll((prev) => !prev)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] sm:text-[10.5px] font-bold backdrop-blur-md transition ${revealAll
                    ? "border-[#bef264] bg-[#bef264] text-black shadow-[0_0_20px_rgba(190,242,100,0.4)]"
                    : "border-white/15 bg-black/75 text-[#bef264] hover:border-[#bef264]"
                    }`}
                >
                  <Eye className="h-3 w-3" />
                  <span>{revealAll ? "BRUSH MODE" : "REVEAL ALL"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetInk}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 font-mono text-[10px] sm:text-[10.5px] font-bold text-slate-300 backdrop-blur-md transition hover:border-[#22d3ee] hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span className="hidden sm:inline">RESET INK</span>
                </button>
              </div>
            </div>

            {/* ALIGNED SPECIMEN CONTAINER (1:1 pixel-exact overlap between Engraved Blueprint & Ink Reveal Layer) */}
            <div className="relative flex-1 min-h-0 overflow-hidden">
              {/* BASE LAYER: Engraved Deep-Sea Blueprint & Etched Wireframe Specimen */}
              <div className="relative z-10 flex h-full flex-col justify-center px-5 py-4 sm:px-10 sm:py-5">
                {/* Background Engraved Nautilus & Sonar Compass Artwork */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 800 440"
                  className="pointer-events-none absolute right-[-6%] top-1/2 h-[320px] w-[520px] -translate-y-1/2 opacity-20"
                >
                  <g fill="none" stroke="#38bdf8" strokeWidth="0.8">
                    <circle cx="540" cy="220" r="190" strokeDasharray="4 6" />
                    <circle cx="540" cy="220" r="142" strokeDasharray="2 5" />
                    <circle cx="540" cy="220" r="95" />
                    <circle cx="540" cy="220" r="46" strokeDasharray="3 3" />
                    <path d="M540 20 L540 420 M340 220 L740 220" strokeOpacity="0.45" />
                    <path d="M405 85 L675 355 M675 85 L405 355" strokeOpacity="0.3" />
                    <path
                      d="M540 220 C560 220 568 202 556 188 C538 170 502 184 500 218 C498 264 552 290 594 262 C644 228 640 144 576 116 C500 84 416 144 418 232 C420 330 526 382 624 342"
                      stroke="#a855f7"
                      strokeWidth="1.15"
                    />
                    <path
                      d="M350 320 Q420 270 480 315 T610 305 T740 340"
                      stroke="#22d3ee"
                      strokeWidth="0.9"
                      strokeDasharray="6 4"
                    />
                    <path
                      d="M360 120 Q435 160 500 118 T650 135 T750 100"
                      stroke="#22d3ee"
                      strokeWidth="0.8"
                      strokeDasharray="3 5"
                    />
                  </g>
                </svg>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`etched-${activeItem.id}`}
                    initial={{ opacity: 0.45 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.22 }}
                    className="max-w-3xl"
                  >
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] sm:text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/35 px-2.5 py-0.5 font-bold text-[#38bdf8]/80">
                        <CategoryIcon className="h-3 w-3 opacity-60" />
                        <span>
                          SPECIMEN // 0{activeIndex + 1} · {activeItem.category}
                        </span>
                      </span>
                      <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-slate-500">
                        {activeItem.badge}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-[family-name:var(--font-syne)] text-xl sm:text-3xl font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(148,163,184,0.45)]">
                      {activeItem.title}
                    </h3>
                    <div className="mt-1 font-mono text-xs sm:text-base font-bold text-[#38bdf8]/50">
                      {activeItem.org}
                    </div>

                    <div className="mt-2 flex flex-wrap gap-3 sm:gap-4 font-mono text-[10.5px] sm:text-[11px] text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-600" />
                        {activeItem.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-slate-600" />
                        {activeItem.location}
                      </span>
                    </div>

                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500">
                      {activeItem.summary}
                    </p>

                    <ul className="mt-2.5 space-y-1.5">
                      {activeItem.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-500/85"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full border border-slate-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                      {activeItem.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-500"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* TOP INK-REVEALED LAYER (1:1 aligned over Engraved Blueprint, masked by ink pools) */}
              <div
                ref={revealLayerRef}
                className="pointer-events-none absolute inset-0 z-20 flex h-full flex-col justify-center bg-[radial-gradient(circle_at_75%_35%,rgba(168,85,247,0.22)_0%,rgba(14,22,48,0.96)_48%,#070918_100%)] px-5 py-4 sm:px-10 sm:py-5"
              >
                {/* Luminous Full-Color Sea Compass & Neural Rings inside Ink Reveal */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 800 440"
                  className="pointer-events-none absolute right-[-6%] top-1/2 h-[320px] w-[520px] -translate-y-1/2 opacity-65"
                >
                  <defs>
                    <linearGradient id="inkSpiralGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="50%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#bef264" />
                    </linearGradient>
                  </defs>
                  <g fill="none">
                    <circle cx="540" cy="220" r="190" stroke="#22d3ee" strokeOpacity="0.35" strokeDasharray="4 6" strokeWidth="1.2" />
                    <circle cx="540" cy="220" r="142" stroke="#a855f7" strokeOpacity="0.45" strokeDasharray="2 5" strokeWidth="1.4" />
                    <circle cx="540" cy="220" r="95" stroke="#bef264" strokeOpacity="0.45" strokeWidth="1.2" />
                    <circle cx="540" cy="220" r="46" stroke="#22d3ee" strokeOpacity="0.45" strokeDasharray="3 3" strokeWidth="1" />
                    <path
                      d="M540 220 C560 220 568 202 556 188 C538 170 502 184 500 218 C498 264 552 290 594 262 C644 228 640 144 576 116 C500 84 416 144 418 232 C420 330 526 382 624 342"
                      stroke="url(#inkSpiralGrad)"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M350 320 Q420 270 480 315 T610 305 T740 340"
                      stroke="#bef264"
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M360 120 Q435 160 500 118 T650 135 T750 100"
                      stroke="#ff2a5f"
                      strokeOpacity="0.55"
                      strokeWidth="1.4"
                    />
                  </g>
                </svg>

                <div className="relative max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] sm:text-xs">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-bold text-black shadow-sm"
                      style={{ backgroundColor: activeItem.accent }}
                    >
                      <CategoryIcon className="h-3 w-3" />
                      <span>
                        SPECIMEN // 0{activeIndex + 1} · {activeItem.category}
                      </span>
                    </span>
                    <span className="rounded-full border border-[#22d3ee]/40 bg-[#0b1326]/90 px-2.5 py-0.5 text-[#22d3ee]">
                      {activeItem.badge}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-[family-name:var(--font-syne)] text-xl sm:text-3xl font-extrabold tracking-tight text-white">
                    {activeItem.title}
                  </h3>
                  <div
                    className="mt-1 font-mono text-xs sm:text-base font-bold"
                    style={{ color: activeItem.accent }}
                  >
                    {activeItem.org}
                  </div>

                  <div className="mt-2 flex flex-wrap gap-3 sm:gap-4 font-mono text-[10.5px] sm:text-[11px] text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#22d3ee]" />
                      {activeItem.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#bef264]" />
                      {activeItem.location}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-200">
                    {activeItem.summary}
                  </p>

                  <ul className="mt-2.5 space-y-1.5">
                    {activeItem.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-100"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full shadow-[0_0_8px_currentColor]"
                          style={{ backgroundColor: activeItem.accent }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                    {activeItem.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[#22d3ee]/35 bg-[#0e172c]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#e0f2fe]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Canvas2D Luminous Abyssal Ink Splatter Overlay */}
            <canvas
              ref={inkCanvasRef}
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            />

            {/* Floating Ink Brush Cursor Ring */}
            <div
              ref={cursorRingRef}
              style={{ opacity: 0, position: "absolute", top: 0, left: 0 }}
              className="pointer-events-none z-30 h-16 w-16 rounded-full border border-[#22d3ee]/70 shadow-[0_0_24px_rgba(34,211,238,0.45)] transition-opacity duration-200"
            />

            {/* Bottom Navigation & Ink Telemetry Strip */}
            <div className="relative z-30 flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#050712]/80 px-5 py-3 sm:px-7 backdrop-blur-md">
              <div className="flex items-center gap-2 font-mono text-[10px] text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-[#bef264]" />
                <span>
                  {activeItem.org} —{" "}
                  <span style={{ color: activeItem.accent }}>{activeItem.status}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    selectMilestone(
                      (activeIndex - 1 + JOURNEY_ITEMS.length) %
                      JOURNEY_ITEMS.length
                    )
                  }
                  aria-label="Previous milestone"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#22d3ee] hover:bg-[#22d3ee]/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-mono text-[10.5px] font-bold tabular-nums text-[#bef264]">
                  0{activeIndex + 1} / 0{JOURNEY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    selectMilestone((activeIndex + 1) % JOURNEY_ITEMS.length)
                  }
                  aria-label="Next milestone"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#22d3ee] hover:bg-[#22d3ee]/20"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </ScrollLayer>

        {/* Layer 3: Milestone Selector Strip Below */}
        <div className="no-scrollbar mt-5 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-7 lg:overflow-visible">
          {filteredItems.map((item) => {
            const idx = JOURNEY_ITEMS.findIndex((x) => x.id === item.id);
            const selected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectMilestone(idx)}
                className={`group shrink-0 w-48 lg:w-auto cursor-pointer rounded-2xl border p-3.5 text-left transition ${selected
                  ? "border-[#bef264] bg-[#121222] shadow-[0_0_25px_rgba(190,242,100,0.2)]"
                  : "border-white/10 bg-[#0c0c16] hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
              >
                <div className="flex items-center justify-between gap-1 font-mono text-[9px] uppercase">
                  <span style={{ color: item.accent }}>{item.category}</span>
                  <span className="text-slate-500">0{idx + 1}</span>
                </div>
                <div className="mt-1.5 truncate font-[family-name:var(--font-syne)] text-xs sm:text-sm font-bold text-white group-hover:text-[#bef264]">
                  {item.org}
                </div>
                <div className="mt-0.5 truncate font-mono text-[10px] text-slate-400">
                  {item.duration}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
