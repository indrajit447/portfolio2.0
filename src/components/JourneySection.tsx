"use client";

import { useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { EXPERIENCES, EDUCATION, CERTIFICATIONS } from "@/data/portfolio";

interface Milestone {
  id: string;
  kind: "EXPERIENCE" | "EDUCATION" | "CREDENTIAL";
  shortLabel: string;
  title: string;
  subtitle: string;
  meta: string;
  badge: string;
  description: string;
  bullets: string[];
  tags: string[];
  accent: string;
}

const MILESTONES: Milestone[] = [
  ...EXPERIENCES.map((exp, idx) => ({
    id: `exp-${idx}`,
    kind: "EXPERIENCE" as const,
    shortLabel: exp.company.split(" ")[0].toUpperCase(),
    title: exp.role,
    subtitle: exp.company,
    meta: `${exp.duration} · ${exp.location} · ${exp.type}`,
    badge: exp.status,
    description: exp.description,
    bullets: exp.achievements,
    tags: exp.technologies,
    accent: exp.accent,
  })),
  ...EDUCATION.map((edu, idx) => ({
    id: `edu-${idx}`,
    kind: "EDUCATION" as const,
    shortLabel: idx === 0 ? "B.TECH CSE" : "HIGH SCHOOL",
    title: edu.degree,
    subtitle: edu.institution,
    meta: `${edu.duration} · ${edu.campus}`,
    badge: edu.badge,
    description: `Academic foundation at ${edu.campus}.`,
    bullets: edu.highlights,
    tags: [edu.badge, edu.duration],
    accent: edu.accent,
  })),
  ...CERTIFICATIONS.map((cert, idx) => ({
    id: `cert-${idx}`,
    kind: "CREDENTIAL" as const,
    shortLabel: idx === 0 ? "AWS CLOUD" : "JPMC CYBER",
    title: cert.title,
    subtitle: cert.issuer,
    meta: `${cert.date} · ID: ${cert.credentialId}`,
    badge: "VERIFIED",
    description: `Industry-recognized certification issued by ${cert.issuer}.`,
    bullets: [`Credential ID: ${cert.credentialId}`, `Issued: ${cert.date}`],
    tags: cert.skills,
    accent: cert.accent,
  })),
];

const TOTAL = MILESTONES.length;

function ZoomMilestoneCard({
  item,
  index,
  smoothProgress,
  isActive,
}: {
  item: Milestone;
  index: number;
  smoothProgress: MotionValue<number>;
  isActive: boolean;
}) {
  const step = 1 / (TOTAL - 1);
  const center = index * step;

  // Z-axis fly-through keyframes: distant approach -> crisp focus -> fly past camera
  const inputRange = [
    center - step * 1.75,
    center - step * 0.95,
    center,
    center + step * 0.75,
    center + step * 1.25,
  ];

  const scale = useTransform(
    smoothProgress,
    inputRange,
    index === TOTAL - 1
      ? [0.46, 0.74, 1, 1.04, 1.06]
      : [0.46, 0.74, 1, 1.32, 1.52]
  );

  const opacity = useTransform(
    smoothProgress,
    inputRange,
    index === 0
      ? [1, 1, 1, 0.14, 0]
      : index === TOTAL - 1
      ? [0, 0.22, 1, 1, 1]
      : [0, 0.22, 1, 0.12, 0]
  );

  const y = useTransform(
    smoothProgress,
    inputRange,
    index === TOTAL - 1 ? [68, 28, 0, -6, -10] : [68, 28, 0, -28, -56]
  );

  const blurPx = useTransform(
    smoothProgress,
    inputRange,
    index === 0
      ? [0, 0, 0, 4, 8]
      : index === TOTAL - 1
      ? [8, 3, 0, 0, 0]
      : [8, 3, 0, 4, 8]
  );
  const filter = useMotionTemplate`blur(${blurPx}px)`;

  const KindIcon =
    item.kind === "EXPERIENCE"
      ? Briefcase
      : item.kind === "EDUCATION"
      ? GraduationCap
      : ShieldCheck;

  return (
    <motion.article
      style={{
        scale,
        opacity,
        y,
        filter,
        zIndex: isActive ? 30 : 10 + (TOTAL - Math.abs(index)),
        pointerEvents: isActive ? "auto" : "none",
      }}
      className="absolute inset-0 m-auto flex h-fit max-h-[68vh] w-full max-w-3xl flex-col justify-between overflow-y-auto no-scrollbar rounded-[26px] sm:rounded-[32px] border border-white/15 bg-[#0b0b15]/95 p-5 sm:p-8 shadow-[0_30px_110px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
    >
      {/* Top Neon Accent Line */}
      <div
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundColor: item.accent }}
      />

      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest">
            <KindIcon className="h-4 w-4" style={{ color: item.accent }} />
            <span style={{ color: item.accent }}>
              0{index + 1} / 0{TOTAL} · {item.kind}
            </span>
          </div>

          <span
            className="rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase text-black"
            style={{ backgroundColor: item.accent }}
          >
            {item.badge}
          </span>
        </div>

        <h3 className="font-[family-name:var(--font-syne)] text-xl sm:text-3xl font-extrabold text-white">
          {item.title}
        </h3>
        <div className="mt-1 text-sm sm:text-base font-semibold text-slate-200">
          {item.subtitle}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-3 font-mono text-[11px] sm:text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            {item.kind === "EXPERIENCE" ? (
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
            ) : (
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
            )}
            {item.meta}
          </span>
        </div>

        <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
          {item.description}
        </p>

        <ul className="mt-4 space-y-2">
          {item.bullets.map((b) => (
            <li
              key={b}
              className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-slate-300"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.accent }}
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] sm:text-[11px] text-slate-200"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function JourneySection() {
  const runwayRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Tunnel horizon zoom-in backdrop scale
  const tunnelScale = useTransform(smoothProgress, [0, 1], [1, 1.42]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(TOTAL - 1, Math.max(0, Math.round(latest * (TOTAL - 1))));
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const jumpToIndex = (targetIdx: number) => {
    if (!runwayRef.current) return;
    const clamped = Math.min(TOTAL - 1, Math.max(0, targetIdx));
    const rect = runwayRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = runwayRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) {
      setActiveIndex(clamped);
      return;
    }
    const targetY = sectionTop + (clamped / (TOTAL - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const activeItem = MILESTONES[activeIndex];

  return (
    <section
      id="journey"
      ref={runwayRef}
      className="relative min-h-[310vh] sm:min-h-[380vh] overflow-x-clip px-4 sm:px-6"
    >
      {/* Sticky Cinematic Z-Axis Zoom Stage */}
      <div className="sticky top-[56px] sm:top-[64px] mx-auto flex min-h-[calc(100vh-68px)] max-w-7xl flex-col justify-between overflow-hidden py-5 sm:py-8">
        {/* Zooming Cyber Horizon Perspective Grid */}
        <motion.div
          style={{ scale: tunnelScale }}
          className="cyber-grid pointer-events-none absolute inset-0 -z-20 opacity-30"
        />

        {/* Dynamic Accent Glow matching current zoomed milestone */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[320px] w-[320px] sm:h-[520px] sm:w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] transition-colors duration-700"
          style={{ backgroundColor: `${activeItem.accent}22` }}
        />

        {/* Top Header + Prev/Next Controls */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-1.5 font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#ff2a5f]">
              05 // SCROLL FLY-THROUGH · ZOOM DECK
            </div>
            <h2 className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              EXPERIENCE, DEGREE{" "}
              <span style={{ color: activeItem.accent }}>&amp; CREDENTIALS.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#0c0c16]/90 p-1 backdrop-blur">
              <button
                type="button"
                aria-label="Previous milestone"
                onClick={() => jumpToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-200 transition hover:bg-white/10 disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono text-[11px] font-bold text-white">
                0{activeIndex + 1}/0{TOTAL}
              </span>
              <button
                type="button"
                aria-label="Next milestone"
                onClick={() => jumpToIndex(activeIndex + 1)}
                disabled={activeIndex === TOTAL - 1}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-200 transition hover:bg-white/10 disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Center 3D Zoom-In Stage */}
        <div className="relative my-3 flex-1 min-h-[380px] sm:min-h-[430px] [perspective:1200px]">
          {MILESTONES.map((item, idx) => (
            <ZoomMilestoneCard
              key={item.id}
              item={item}
              index={idx}
              smoothProgress={smoothProgress}
              isActive={idx === activeIndex}
            />
          ))}
        </div>

        {/* Bottom Interactive Milestone Waypoint Bar */}
        <div className="pt-2">
          <div className="no-scrollbar flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto pb-1">
            {MILESTONES.map((m, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => jumpToIndex(idx)}
                  className={`shrink-0 cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold transition-all ${
                    active
                      ? "scale-105 text-black shadow-lg"
                      : "border-white/12 bg-[#0c0c16]/85 text-slate-400 hover:border-white/30 hover:text-white"
                  }`}
                  style={
                    active
                      ? { backgroundColor: m.accent, borderColor: m.accent }
                      : undefined
                  }
                >
                  0{idx + 1}. {m.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
