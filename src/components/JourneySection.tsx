"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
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
  Maximize2,
  X,
} from "lucide-react";
import { EXPERIENCES, EDUCATION, CERTIFICATIONS } from "@/data/portfolio";
import { ScrollLayer } from "@/components/MotionLayer";

const OrbitSphereBackdrop3D = dynamic(
  () => import("@/components/three/OrbitSphereBackdrop3D"),
  { ssr: false }
);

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

// 12 orbital card slots across 3 latitude rings (Upper: Degree, Equator: Experience, Lower: Credentials)
interface OrbitNode {
  slotId: string;
  itemIndex: number;
  lat: number;
  lon: number;
  highlightNote: string;
}

const ORBIT_NODES: OrbitNode[] = [
  // Equator ring (lat 0°): Experience
  { slotId: "s0", itemIndex: 0, lat: 0, lon: 0, highlightNote: "CURRENT QUEST" },
  { slotId: "s1", itemIndex: 1, lat: 0, lon: 90, highlightNote: "MERN + SOCKET.IO" },
  { slotId: "s2", itemIndex: 2, lat: 0, lon: 180, highlightNote: "20% FASTER LOAD" },
  { slotId: "s3", itemIndex: 0, lat: 0, lon: 270, highlightNote: "NEXT.JS + SEO" },
  // Upper latitude ring (+32°): Education & Degrees
  { slotId: "s4", itemIndex: 3, lat: 32, lon: 45, highlightNote: "B.TECH CSE '24" },
  { slotId: "s5", itemIndex: 4, lat: 32, lon: 135, highlightNote: "SCIENCE STREAM" },
  { slotId: "s6", itemIndex: 3, lat: 32, lon: 225, highlightNote: "BEST PROJECT AWARD" },
  { slotId: "s7", itemIndex: 4, lat: 32, lon: 315, highlightNote: "OLYMPIAD & CODE" },
  // Lower latitude ring (-32°): Certifications & Credentials
  { slotId: "s8", itemIndex: 5, lat: -32, lon: 30, highlightNote: "AWS CERTIFIED" },
  { slotId: "s9", itemIndex: 6, lat: -32, lon: 120, highlightNote: "JPMC CYBERSEC" },
  { slotId: "s10", itemIndex: 5, lat: -32, lon: 210, highlightNote: "CLOUD INFRA" },
  { slotId: "s11", itemIndex: 6, lat: -32, lon: 300, highlightNote: "THREAT ANALYSIS" },
];

function subscribeViewport(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

function getIsCompactViewport() {
  return window.innerWidth < 640;
}

function getIsCompactServer() {
  return false;
}

export default function JourneySection() {
  const [filter, setFilter] = useState<OrbitCategory>("ALL");
  const [activeIndex, setActiveIndex] = useState(0);
  const [flyInOpen, setFlyInOpen] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const rotRef = useRef({ x: -8, y: -15 });
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0.16 });
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const draggedDistanceRef = useRef(0);

  const isCompact = useSyncExternalStore(
    subscribeViewport,
    getIsCompactViewport,
    getIsCompactServer
  );

  const sphereRadius = isCompact ? 175 : 275;
  const activeItem = JOURNEY_ITEMS[activeIndex];

  // Continuous 60fps Orbit Sphere physics loop (ambient spin + drag momentum + cursor tilt)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!draggingRef.current) {
        const baseSpeed = flyInOpen ? 0.04 : 0.22;
        rotRef.current.y += (velocityRef.current.y * 60 * dt) + baseSpeed * 60 * dt * 0.45;
        rotRef.current.x += velocityRef.current.x * 60 * dt;

        // Smooth momentum damping
        velocityRef.current.x *= 0.94;
        velocityRef.current.y *= 0.94;

        // Gentle return of X tilt toward cursor influence
        const desiredX = -8 + targetTiltRef.current.y * 16;
        rotRef.current.x += (desiredX - rotRef.current.x) * 0.06;
      }

      if (sphereRef.current) {
        const scale = flyInOpen ? (isCompact ? 1.35 : 1.55) : 1;
        sphereRef.current.style.transform = `scale3d(${scale}, ${scale}, ${scale}) rotateX(${rotRef.current.x.toFixed(
          2
        )}deg) rotateY(${rotRef.current.y.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [flyInOpen, isCompact]);

  const filteredItems = useMemo(
    () =>
      filter === "ALL"
        ? JOURNEY_ITEMS
        : JOURNEY_ITEMS.filter((it) => it.category === filter),
    [filter]
  );

  const handleCategoryChange = (cat: OrbitCategory) => {
    setFilter(cat);
    if (cat !== "ALL") {
      const firstIdx = JOURNEY_ITEMS.findIndex((i) => i.category === cat);
      if (firstIdx !== -1) setActiveIndex(firstIdx);
    }
  };

  const openItemFlyIn = (itemIdx: number) => {
    setActiveIndex(itemIdx);
    setFlyInOpen(true);
  };

  const getCategoryIcon = (cat: JourneyItem["category"]) => {
    if (cat === "EXPERIENCE") return Briefcase;
    if (cat === "DEGREE") return GraduationCap;
    return ShieldCheck;
  };

  return (
    <section
      id="journey"
      className="relative overflow-x-clip py-16 sm:py-24 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        {/* Layer 1: Editorial Header + Category Switcher */}
        <ScrollLayer layer={0} direction="up">
          <div className="mb-8 sm:mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#ff2a5f]">
                <span>05 // ORBIT SPHERE</span>
                <span className="text-slate-500">·</span>
                <span className="text-[#bef264]">
                  0{activeIndex + 1} / 0{JOURNEY_ITEMS.length}
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-5xl">
                CAREER <span className="text-[#22d3ee]">ORBIT SPHERE.</span>
              </h2>
              <p className="mt-2 max-w-xl text-xs sm:text-sm text-slate-400">
                Experience, B.Tech CSE degree &amp; verified credentials arranged in a 3D latitude sphere. Drag to spin, move your cursor to tilt, and click any card to fly inside.
              </p>
            </div>

            {/* Gen-Z Filter Pills */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
              {(["ALL", "EXPERIENCE", "DEGREE", "CREDENTIALS"] as OrbitCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] font-bold transition ${
                      filter === cat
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

        {/* Layer 2: Interactive 3D Orbit Sphere Stage */}
        <ScrollLayer layer={1} direction="depth">
          <div
            ref={stageRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              draggedDistanceRef.current = 0;
              lastPointerRef.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerMove={(e) => {
              if (!stageRef.current) return;
              const rect = stageRef.current.getBoundingClientRect();
              targetTiltRef.current = {
                x: (e.clientX - rect.left) / rect.width - 0.5,
                y: (e.clientY - rect.top) / rect.height - 0.5,
              };

              if (draggingRef.current) {
                const dx = e.clientX - lastPointerRef.current.x;
                const dy = e.clientY - lastPointerRef.current.y;
                draggedDistanceRef.current += Math.abs(dx) + Math.abs(dy);
                rotRef.current.y += dx * 0.38;
                rotRef.current.x = Math.max(
                  -42,
                  Math.min(42, rotRef.current.x - dy * 0.28)
                );
                velocityRef.current = { x: -dy * 0.04, y: dx * 0.06 };
                lastPointerRef.current = { x: e.clientX, y: e.clientY };
              }
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerLeave={() => {
              draggingRef.current = false;
              targetTiltRef.current = { x: 0, y: 0 };
            }}
            className="relative h-[430px] sm:h-[540px] w-full overflow-hidden rounded-[28px] sm:rounded-[34px] border border-white/12 bg-[#07070f] shadow-[0_30px_100px_rgba(34,211,238,0.12)] select-none touch-pan-y cursor-grab active:cursor-grabbing"
          >
            {/* Three.js Wireframe Sphere & Orbital Starfield */}
            <OrbitSphereBackdrop3D
              accentColor={activeItem.accent}
              zoomed={flyInOpen}
            />

            {/* Minimalist MotionSites-Style Corner Overlays */}
            <div className="pointer-events-none absolute inset-x-4 top-4 sm:inset-x-6 sm:top-6 z-20 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] text-slate-200 backdrop-blur-md">
                <span
                  className="h-2 w-2 animate-pulse rounded-full"
                  style={{ backgroundColor: activeItem.accent }}
                />
                <span>DRAG TO SPIN · CLICK CARD TO ENTER</span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFlyInOpen((prev) => !prev);
                }}
                className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold text-[#bef264] backdrop-blur-md transition hover:border-[#bef264] hover:bg-[#bef264] hover:text-black"
              >
                {flyInOpen ? (
                  <>
                    <RotateCcw className="h-3 w-3" />
                    <span>EXIT FOCUS</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3 w-3" />
                    <span>INSPECT ACTIVE</span>
                  </>
                )}
              </button>
            </div>

            {/* 3D CSS Perspective Card Sphere */}
            <div className="absolute inset-0 z-10 flex items-center justify-center [perspective:1200px]">
              <div
                ref={sphereRef}
                className="relative flex items-center justify-center transition-opacity duration-500"
                style={{
                  transformStyle: "preserve-3d",
                  opacity: flyInOpen ? 0.16 : 1,
                }}
              >
                {ORBIT_NODES.map((node) => {
                  const item = JOURNEY_ITEMS[node.itemIndex];
                  const matchesFilter =
                    filter === "ALL" || item.category === filter;
                  const isActive = node.itemIndex === activeIndex;
                  const Icon = getCategoryIcon(item.category);

                  return (
                    <button
                      key={node.slotId}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (draggedDistanceRef.current > 10) return;
                        openItemFlyIn(node.itemIndex);
                      }}
                      style={{
                        transform: `rotateY(${node.lon}deg) rotateX(${node.lat}deg) translateZ(${sphereRadius}px)`,
                        backfaceVisibility: "hidden",
                      }}
                      className={`group absolute flex w-[132px] sm:w-[168px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-3 sm:p-3.5 text-left backdrop-blur-xl transition-all duration-300 ${
                        matchesFilter ? "opacity-100" : "opacity-25 scale-90"
                      } ${
                        isActive
                          ? "border-[#bef264] bg-[#121222]/95 shadow-[0_0_28px_rgba(190,242,100,0.35)]"
                          : "border-white/20 bg-[#0b0b16]/85 hover:border-white/50 hover:bg-[#131326]/95"
                      }`}
                    >
                      <div
                        className="absolute inset-x-0 top-0 h-1"
                        style={{ backgroundColor: item.accent }}
                      />

                      <div className="flex items-center justify-between gap-1 pt-0.5">
                        <span
                          className="rounded px-1.5 py-0.5 font-mono text-[8px] sm:text-[9px] font-bold uppercase text-black"
                          style={{ backgroundColor: item.accent }}
                        >
                          {item.category === "EXPERIENCE"
                            ? "EXP"
                            : item.category === "DEGREE"
                            ? "EDU"
                            : "CERT"}
                        </span>
                        <Icon
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: item.accent }}
                        />
                      </div>

                      <div className="my-2">
                        <div className="line-clamp-2 font-[family-name:var(--font-syne)] text-xs sm:text-sm font-extrabold leading-tight text-white">
                          {item.org}
                        </div>
                        <div className="mt-1 truncate font-mono text-[9px] sm:text-[10px] text-slate-300">
                          {item.title}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 pt-1.5 font-mono text-[8.5px] sm:text-[9px] text-slate-400">
                        <span className="truncate">{node.highlightNote}</span>
                        <span className="text-[#bef264]">↗</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cinematic Fly-In Focused Card Overlay (when clicking any sphere card) */}
            <AnimatePresence>
              {flyInOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.84, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88, y: 16 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute inset-0 z-30 flex items-center justify-center p-4 sm:p-8"
                >
                  <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/20 bg-[#0b0b16]/95 p-5 sm:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
                    <div
                      className="absolute inset-x-0 top-0 h-1.5"
                      style={{ backgroundColor: activeItem.accent }}
                    />

                    <button
                      type="button"
                      onClick={() => setFlyInOpen(false)}
                      aria-label="Close card spotlight"
                      className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>

                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] sm:text-xs">
                      <span
                        className="rounded-full px-2.5 py-0.5 font-bold text-black"
                        style={{ backgroundColor: activeItem.accent }}
                      >
                        {activeItem.category}
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-slate-300">
                        {activeItem.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 pr-8 font-[family-name:var(--font-syne)] text-xl sm:text-3xl font-extrabold text-white">
                      {activeItem.title}
                    </h3>
                    <div
                      className="mt-1 text-sm sm:text-base font-bold"
                      style={{ color: activeItem.accent }}
                    >
                      {activeItem.org}
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-3 font-mono text-[11px] text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {activeItem.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {activeItem.location}
                      </span>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                      {activeItem.summary}
                    </p>

                    <ul className="mt-3.5 space-y-1.5">
                      {activeItem.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: activeItem.accent }}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {activeItem.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex(
                              (activeIndex - 1 + JOURNEY_ITEMS.length) %
                                JOURNEY_ITEMS.length
                            )
                          }
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex((activeIndex + 1) % JOURNEY_ITEMS.length)
                          }
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Corner Counter & Active Quick-Summary Strip */}
            <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-5 z-20 flex flex-wrap items-end justify-between gap-3">
              <div className="rounded-2xl border border-white/12 bg-black/75 px-3.5 py-2 backdrop-blur-md">
                <div className="font-mono text-[9.5px] uppercase text-slate-400">
                  ACTIVE NODE · {activeItem.category}
                </div>
                <div className="text-xs sm:text-sm font-bold text-white">
                  {activeItem.org} —{" "}
                  <span style={{ color: activeItem.accent }}>{activeItem.title}</span>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-white/12 bg-black/75 px-3 py-1.5 font-mono text-[10px] text-slate-300 backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-[#bef264]" />
                <span>3 LATITUDE RINGS · 12 NODES</span>
              </div>
            </div>
          </div>
        </ScrollLayer>

        {/* Layer 3: Quick Select Orbit Index Cards Below (Instant Recruiter Scan + Mobile Friendly) */}
        <div className="no-scrollbar mt-5 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-7 lg:overflow-visible">
          {filteredItems.map((item) => {
            const idx = JOURNEY_ITEMS.findIndex((x) => x.id === item.id);
            const selected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => openItemFlyIn(idx)}
                className={`group shrink-0 w-48 lg:w-auto cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                  selected
                    ? "border-[#bef264] bg-[#121222] shadow-[0_0_25px_rgba(190,242,100,0.18)]"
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
