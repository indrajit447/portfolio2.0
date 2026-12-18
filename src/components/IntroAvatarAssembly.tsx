"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const GRID = 4;
const TOTAL = GRID * GRID;

// Spiral-out order: center face connects first, then outer rim locks in
const CONNECT_ORDER = [5, 6, 10, 9, 4, 1, 2, 7, 11, 14, 13, 8, 0, 3, 15, 12];

// Deterministic scattered starting offsets for each tile index (0..15)
const SCATTER_OFFSETS = [
  { x: -120, y: -110, r: -28, ry: 45 },
  { x: -45, y: -140, r: 18, ry: -35 },
  { x: 55, y: -135, r: -22, ry: 40 },
  { x: 130, y: -105, r: 30, ry: -45 },
  { x: -145, y: -35, r: 24, ry: -40 },
  { x: -75, y: -55, r: -16, ry: 25 },
  { x: 75, y: -55, r: 16, ry: -25 },
  { x: 145, y: -35, r: -24, ry: 40 },
  { x: -145, y: 40, r: -20, ry: 35 },
  { x: -75, y: 55, r: 14, ry: -25 },
  { x: 75, y: 55, r: -14, ry: 25 },
  { x: 145, y: 40, r: 22, ry: -35 },
  { x: -125, y: 115, r: 28, ry: -45 },
  { x: -45, y: 140, r: -18, ry: 35 },
  { x: 55, y: 135, r: 20, ry: -40 },
  { x: 125, y: 110, r: -26, ry: 45 },
];

export default function IntroAvatarAssembly({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [connectedCount, setConnectedCount] = useState(0);
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Respect reduced motion preference
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const t = setTimeout(() => {
        setConnectedCount(TOTAL);
        setAssembled(true);
        onComplete();
      }, 400);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = prevOverflow;
      };
    }

    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      setConnectedCount(step);
      if (step >= TOTAL) {
        clearInterval(interval);
      }
    }, 105);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  useEffect(() => {
    if (connectedCount < TOTAL) return;
    const assembleTimer = setTimeout(() => setAssembled(true), 260);
    const exitTimer = setTimeout(() => onComplete(), 1150);
    return () => {
      clearTimeout(assembleTimer);
      clearTimeout(exitTimer);
    };
  }, [connectedCount, onComplete]);

  const progress = Math.round((connectedCount / TOTAL) * 100);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#06060b] px-4 py-6"
    >
      {/* Ambient Cyber Grid & Rim Glow */}
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-50" />
      <div
        className={`pointer-events-none absolute h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] rounded-full blur-3xl transition-all duration-700 ${
          assembled
            ? "bg-gradient-to-tr from-[#ff2a5f]/35 via-[#a855f7]/30 to-[#bef264]/30 scale-110"
            : "bg-gradient-to-tr from-[#a855f7]/25 via-[#ff2a5f]/20 to-[#22d3ee]/20"
        }`}
      />

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute right-4 top-4 sm:right-6 sm:top-6 z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] sm:text-xs font-semibold text-slate-300 backdrop-blur-md transition hover:border-[#bef264] hover:text-[#bef264]"
      >
        <span>SKIP INTRO</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>

      {/* Top Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mb-5 sm:mb-7 text-center"
      >
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#bef264]/40 bg-[#bef264]/10 px-3 py-1 font-mono text-[10px] sm:text-xs font-bold text-[#bef264]">
          <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          <span>
            {assembled ? "IDENTITY LOCKED // ENTERING" : "ASSEMBLING DEVELOPER AVATAR"}
          </span>
        </div>

        <h1 className="font-[family-name:var(--font-syne)] text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
          WELCOME TO{" "}
          <span className="bg-gradient-to-r from-[#bef264] via-[#a855f7] to-[#ff2a5f] bg-clip-text text-transparent">
            INDRAJIT&apos;S
          </span>{" "}
          PORTFOLIO
        </h1>
      </motion.div>

      {/* 4x4 Avatar Tile Assembly Stage */}
      <div className="relative z-10 [perspective:1000px]">
        <div
          className={`relative w-[216px] h-[288px] sm:w-[264px] sm:h-[352px] rounded-3xl p-2 transition-all duration-500 ${
            assembled
              ? "border border-[#bef264]/60 bg-[#0d0d18]/90 shadow-[0_0_70px_rgba(255,42,95,0.45)]"
              : "border border-white/15 bg-[#0a0a14]/80 shadow-[0_20px_60px_rgba(168,85,247,0.25)]"
          }`}
        >
          <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#090912]">
            {/* Background Radial Rim inside Avatar Frame */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, rgba(255,42,95,0.38) 0%, rgba(168,85,247,0.18) 50%, transparent 78%)",
              }}
            />

            {/* 16 Puzzle Tiles connecting one by one */}
            <div className="relative grid h-full w-full grid-cols-4 grid-rows-4">
              {Array.from({ length: TOTAL }).map((_, tileIdx) => {
                const row = Math.floor(tileIdx / GRID);
                const col = tileIdx % GRID;
                const orderPosition = CONNECT_ORDER.indexOf(tileIdx);
                const isConnected = orderPosition < connectedCount;
                const offset = SCATTER_OFFSETS[tileIdx];

                return (
                  <motion.div
                    key={tileIdx}
                    initial={{
                      x: offset.x,
                      y: offset.y,
                      rotate: offset.r,
                      rotateY: offset.ry,
                      scale: 0.45,
                      opacity: 0,
                    }}
                    animate={
                      isConnected
                        ? {
                            x: 0,
                            y: 0,
                            rotate: 0,
                            rotateY: 0,
                            scale: 1,
                            opacity: 1,
                          }
                        : {
                            x: offset.x,
                            y: offset.y,
                            rotate: offset.r,
                            rotateY: offset.ry,
                            scale: 0.45,
                            opacity: 0.14,
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 24,
                      mass: 0.75,
                    }}
                    className={`relative h-full w-full transition-colors duration-300 ${
                      assembled
                        ? "border-0"
                        : isConnected
                        ? "border border-white/10"
                        : "border border-[#a855f7]/50"
                    }`}
                    style={{
                      backgroundImage: `url('${PROFILE.avatars.hero}')`,
                      backgroundSize: "400% 400%",
                      backgroundPosition: `${(col / (GRID - 1)) * 100}% ${
                        (row / (GRID - 1)) * 100
                      }%`,
                      backgroundRepeat: "no-repeat",
                    }}
                  />
                );
              })}
            </div>

            {/* Seamless Final High-DPI Avatar Overlay once all 16 pieces connect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: assembled ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src={PROFILE.avatars.hero}
                alt="Indrajit Naskar Assembled Avatar"
                fill
                priority
                sizes="(max-width: 640px) 216px, 264px"
                className="object-cover object-top"
              />
            </motion.div>

            {/* Holographic Scan Sweep on Complete */}
            {assembled && (
              <motion.div
                initial={{ y: "-100%" }}
                animate={{ y: "220%" }}
                transition={{ duration: 0.75, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#bef264]/40 to-transparent"
              />
            )}
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Progress */}
      <div className="relative z-10 mt-6 w-full max-w-[264px] sm:max-w-[300px]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] sm:text-xs text-slate-400">
          <span>
            SHARDS CONNECTED: <strong className="text-white">{connectedCount}/{TOTAL}</strong>
          </span>
          <span className="font-bold text-[#bef264]">{progress}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#ff2a5f] via-[#a855f7] to-[#bef264]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.12 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
