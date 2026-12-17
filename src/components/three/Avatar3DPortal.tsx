"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, RefreshCw, Cpu, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Avatar3DPortal({ overdrive = false }: { overdrive?: boolean }) {
  const [mode, setMode] = useState<"hero" | "boss">("hero");
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 220,
    damping: 24,
  });

  const glareX = useTransform(mouseX, [-0.5, 0.5], ["10%", "90%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["10%", "90%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative flex flex-col items-center justify-center [perspective:1200px]">
      {/* Outer Ambient Rim Glow */}
      <div
        className={`pointer-events-none absolute -inset-6 rounded-full blur-3xl transition-all duration-700 ${
          overdrive
            ? "bg-gradient-to-tr from-[#bef264]/35 via-[#a855f7]/30 to-[#ff2a5f]/35"
            : mode === "hero"
            ? "bg-gradient-to-tr from-[#ff2a5f]/30 via-[#a855f7]/25 to-[#22d3ee]/25"
            : "bg-gradient-to-tr from-[#22d3ee]/30 via-[#a855f7]/25 to-[#bef264]/25"
        }`}
      />

      {/* Interactive 3D Tilting Avatar Portal Card */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative w-[290px] sm:w-[340px] md:w-[360px] rounded-[28px] border border-white/15 bg-[#0b0b14]/90 p-3 shadow-[0_25px_90px_rgba(168,85,247,0.28)] backdrop-blur-xl"
      >
        {/* Top Holographic Header */}
        <div
          className="mb-2.5 flex items-center justify-between px-2 font-mono text-[11px] uppercase tracking-widest text-slate-400"
          style={{ transform: "translateZ(26px)" }}
        >
          <span className="flex items-center gap-1.5 text-[#bef264]">
            <span className="h-2 w-2 animate-ping rounded-full bg-[#bef264]" />
            {mode === "hero" ? "AVATAR // RIM-LIT" : "AVATAR // STEALTH"}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300">
            ID: 447-KOL
          </span>
        </div>

        {/* Portrait Frame */}
        <div
          className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#171226] via-[#0d0d18] to-[#06060b]"
          style={{ transform: "translateZ(42px)" }}
        >
          {/* Neon Grid & Crimson Halo behind transparent portrait */}
          <div className="cyber-grid absolute inset-0 opacity-60" />
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              mode === "hero" ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(255,42,95,0.42) 0%, rgba(168,85,247,0.22) 45%, transparent 72%)",
            }}
          />

          {/* Hero Red-Rim Stylized Portrait */}
          <motion.img
            src={PROFILE.avatars.hero}
            alt="Indrajit Naskar Stylized 3D Avatar"
            initial={false}
            animate={{
              opacity: mode === "hero" ? 1 : 0,
              scale: mode === "hero" ? 1 : 0.94,
            }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 h-full w-full object-cover object-top drop-shadow-[0_12px_30px_rgba(255,42,95,0.45)]"
          />

          {/* Boss Shades Portrait */}
          <motion.img
            src={PROFILE.avatars.boss}
            alt="Indrajit Naskar Executive Shades Avatar"
            initial={false}
            animate={{
              opacity: mode === "boss" ? 1 : 0,
              scale: mode === "boss" ? 1 : 1.06,
            }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />

          {/* Dynamic Glare Overlay */}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: useTransform(
                [glareX, glareY],
                ([x, y]) =>
                  `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.18) 0%, transparent 55%)`
              ),
            }}
          />

          {/* Scanlines */}
          <div className="holo-scanlines pointer-events-none absolute inset-0 opacity-40" />

          {/* Bottom Floating HUD Strip */}
          <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-xl border border-white/15 bg-black/70 px-3 py-2 backdrop-blur-md">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Current Quest
              </div>
              <div className="text-xs font-semibold text-white">
                Zycon Infotech · Full-Stack
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMode((prev) => (prev === "hero" ? "boss" : "hero"))}
              className="flex items-center gap-1.5 rounded-lg border border-[#bef264]/40 bg-[#bef264]/15 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#bef264] transition hover:bg-[#bef264] hover:text-black cursor-pointer"
              title="Swap Avatar Persona"
            >
              <RefreshCw className="h-3 w-3" />
              FLIP
            </button>
          </div>
        </div>

        {/* Bottom Spatial Badges */}
        <div
          className="mt-2.5 grid grid-cols-2 gap-2"
          style={{ transform: "translateZ(30px)" }}
        >
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2">
            <Cpu className="h-4 w-4 shrink-0 text-[#22d3ee]" />
            <div className="leading-tight">
              <div className="font-mono text-[9px] text-slate-400">STACK</div>
              <div className="text-xs font-semibold text-slate-100">Next · MERN · AI</div>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#ff2a5f]" />
            <div className="leading-tight">
              <div className="font-mono text-[9px] text-slate-400">CERTIFIED</div>
              <div className="text-xs font-semibold text-slate-100">AWS & JPMC</div>
            </div>
          </div>
        </div>

        {/* Floating Corner Sticker */}
        <div
          className="pointer-events-none absolute -right-4 -top-4 flex items-center gap-1 rounded-full border border-[#bef264]/50 bg-[#0d0d17] px-3 py-1.5 font-mono text-[11px] font-bold text-[#bef264] shadow-lg"
          style={{ transform: "translateZ(60px) rotate(6deg)" }}
        >
          <Sparkles className="h-3.5 w-3.5" />
          MOVE CURSOR
        </div>
      </motion.div>
    </div>
  );
}
