"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Sparkles, RefreshCw, Cpu, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Avatar3DPortal({ overdrive = false }: { overdrive?: boolean }) {
  const [mode, setMode] = useState<"hero" | "boss">("hero");
  const [flipRotation, setFlipRotation] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Normalized global cursor position in [-0.5, 0.5]
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      cursorX.set(Math.max(-0.5, Math.min(0.5, nx)));
      cursorY.set(Math.max(-0.5, Math.min(0.5, ny)));
    };

    const onMouseLeaveWindow = () => {
      cursorX.set(0);
      cursorY.set(0);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onMouseLeaveWindow);
    };
  }, [cursorX, cursorY]);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"],
  });

  const scrollTiltX = useSpring(useTransform(scrollYProgress, [0, 1], [0, -14]), {
    stiffness: 160,
    damping: 24,
  });
  const scrollTiltY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 16]), {
    stiffness: 160,
    damping: 24,
  });
  const scrollLiftY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -28]), {
    stiffness: 160,
    damping: 24,
  });
  const scrollScale = useSpring(
    useTransform(scrollYProgress, [0, 0.45, 1], [1, 1.03, 0.92]),
    { stiffness: 160, damping: 24 }
  );
  const scrollSheenX = useTransform(scrollYProgress, [0, 0.75], ["-120%", "220%"]);

  // Magnetic card translation + 3D tilt following cursor direction
  const springConfig = { stiffness: 165, damping: 20, mass: 0.85 };
  const moveX = useSpring(useTransform(cursorX, [-0.5, 0.5], [-36, 36]), springConfig);
  const moveY = useSpring(useTransform(cursorY, [-0.5, 0.5], [-24, 24]), springConfig);
  const rotateX = useSpring(useTransform(cursorY, [-0.5, 0.5], [16, -16]), springConfig);
  const rotateY = useSpring(useTransform(cursorX, [-0.5, 0.5], [-22, 22]), springConfig);
  const rotateZ = useSpring(useTransform(cursorX, [-0.5, 0.5], [-3.5, 3.5]), springConfig);

  // Multi-layer internal 3D parallax
  const glowX = useSpring(useTransform(cursorX, [-0.5, 0.5], [-48, 48]), springConfig);
  const glowY = useSpring(useTransform(cursorY, [-0.5, 0.5], [-34, 34]), springConfig);
  const gridX = useSpring(useTransform(cursorX, [-0.5, 0.5], [12, -12]), springConfig);
  const gridY = useSpring(useTransform(cursorY, [-0.5, 0.5], [10, -10]), springConfig);
  const portraitX = useSpring(useTransform(cursorX, [-0.5, 0.5], [-14, 14]), springConfig);
  const portraitY = useSpring(useTransform(cursorY, [-0.5, 0.5], [-10, 10]), springConfig);
  const badgeX = useSpring(useTransform(cursorX, [-0.5, 0.5], [-20, 20]), springConfig);
  const badgeY = useSpring(useTransform(cursorY, [-0.5, 0.5], [-14, 14]), springConfig);

  const glareX = useTransform(cursorX, [-0.5, 0.5], ["10%", "90%"]);
  const glareY = useTransform(cursorY, [-0.5, 0.5], ["10%", "90%"]);

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!wrapperRef.current || !e.touches[0]) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const nx = (e.touches[0].clientX - rect.left) / rect.width - 0.5;
    const ny = (e.touches[0].clientY - rect.top) / rect.height - 0.5;
    cursorX.set(Math.max(-0.5, Math.min(0.5, nx)));
    cursorY.set(Math.max(-0.5, Math.min(0.5, ny)));
  };

  const resetTouch = () => {
    cursorX.set(0);
    cursorY.set(0);
  };

  const handleFlip = () => {
    setFlipRotation((prev) => prev + 360);
    setMode((prev) => (prev === "hero" ? "boss" : "hero"));
  };

  return (
    <div
      ref={wrapperRef}
      onTouchMove={handleTouchMove}
      onTouchEnd={resetTouch}
      className="relative flex w-full justify-center px-2 sm:px-0 [perspective:1300px]"
    >
      {/* Animated Outer Ambient Rim Glow trailing cursor */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.65, 0.95, 0.65],
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className={`pointer-events-none absolute -inset-3 sm:-inset-6 rounded-full blur-3xl transition-colors duration-700 ${
          overdrive
            ? "bg-gradient-to-tr from-[#bef264]/40 via-[#a855f7]/35 to-[#ff2a5f]/40"
            : mode === "hero"
            ? "bg-gradient-to-tr from-[#ff2a5f]/35 via-[#a855f7]/25 to-[#22d3ee]/25"
            : "bg-gradient-to-tr from-[#22d3ee]/35 via-[#a855f7]/25 to-[#bef264]/25"
        }`}
      />

      {/* Scroll-Animated Outer 3D Layer */}
      <motion.div
        style={{
          y: scrollLiftY,
          scale: scrollScale,
          rotateX: scrollTiltX,
          rotateY: scrollTiltY,
          transformStyle: "preserve-3d",
        }}
        className="w-full flex justify-center"
      >
        {/* Continuous Ambient 3D Levitation Wrapper */}
        <motion.div
          animate={{
            y: [0, -9, 0],
            rotateZ: [-0.5, 0.5, -0.5],
          }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-full flex justify-center"
        >
          {/* Magnetic Cursor-Following 3D Avatar Portal Card */}
          <motion.div
            style={{
              x: moveX,
              y: moveY,
              rotateX,
              rotateY,
              rotateZ,
              transformStyle: "preserve-3d",
            }}
            className="group relative w-full max-w-[272px] sm:max-w-[335px] md:max-w-[360px] rounded-[24px] sm:rounded-[28px] p-[1.5px] shadow-[0_25px_90px_rgba(168,85,247,0.34)]"
          >
            {/* Rotating Conic Neon Border */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] sm:rounded-[28px]">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-[50%] bg-[conic-gradient(from_0deg,#ff2a5f_0deg,#a855f7_90deg,#22d3ee_180deg,#bef264_270deg,#ff2a5f_360deg)] opacity-80"
              />
            </div>

            {/* Inner Card Surface */}
            <div className="relative rounded-[23px] sm:rounded-[27px] bg-[#090912]/95 p-2.5 sm:p-3 backdrop-blur-xl">
              {/* Top Holographic Header */}
              <div
                className="mb-2 flex items-center justify-between px-1.5 sm:px-2 font-mono text-[9px] sm:text-[11px] uppercase tracking-widest text-slate-400"
                style={{ transform: "translateZ(26px)" }}
              >
                <span className="flex items-center gap-1.5 text-[#bef264]">
                  <span className="h-2 w-2 animate-ping rounded-full bg-[#bef264]" />
                  {mode === "hero" ? "AVATAR // RIM-LIT" : "AVATAR // STUDIO"}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[9px] sm:text-[10px] text-slate-300">
                  ID: 447-KOL
                </span>
              </div>

              {/* 3D Flipping Portrait Frame */}
              <motion.div
                animate={{ rotateY: flipRotation }}
                transition={{ type: "spring", stiffness: 190, damping: 20 }}
                className="relative aspect-[4/4.05] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#171226] via-[#0d0d18] to-[#06060b]"
                style={{ transform: "translateZ(42px)", transformStyle: "preserve-3d" }}
              >
                {/* Layer 1: Counter-Parallax Cyber Grid */}
                <motion.div
                  style={{ x: gridX, y: gridY }}
                  className="cyber-grid pointer-events-none absolute -inset-4 opacity-60"
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    mode === "hero" ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    background:
                      "radial-gradient(circle at 50% 42%, rgba(255,42,95,0.42) 0%, rgba(168,85,247,0.22) 45%, transparent 72%)",
                  }}
                />

                {/* Layer 2: Foreground Parallax Portrait */}
                <motion.div
                  style={{ x: portraitX, y: portraitY, scale: 1.07 }}
                  className="absolute inset-0"
                >
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: mode === "hero" ? 1 : 0,
                      scale: mode === "hero" ? 1 : 0.94,
                    }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={PROFILE.avatars.hero}
                      alt="Indrajit Naskar Stylized 3D Avatar"
                      fill
                      priority
                      sizes="(max-width: 640px) 272px, 360px"
                      className="object-cover object-top drop-shadow-[0_12px_30px_rgba(255,42,95,0.45)]"
                    />
                  </motion.div>

                  <motion.div
                    initial={false}
                    animate={{
                      opacity: mode === "boss" ? 1 : 0,
                      scale: mode === "boss" ? 1 : 1.06,
                    }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={PROFILE.avatars.boss}
                      alt="Indrajit Naskar Studio Portrait"
                      fill
                      sizes="(max-width: 640px) 272px, 360px"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </motion.div>

                {/* Cursor-reactive glare spotlight */}
                <motion.div
                  className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300"
                  style={{
                    background: useTransform(
                      [glareX, glareY],
                      ([x, y]) =>
                        `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.22) 0%, transparent 55%)`
                    ),
                  }}
                />

                <div className="holo-scanlines pointer-events-none absolute inset-0 opacity-40" />

                {/* Continuous Ambient Cyber Scan Sweep */}
                <motion.div
                  animate={{ y: ["-25%", "130%"] }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    repeatDelay: 2.2,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-[#22d3ee]/25 to-transparent"
                />

                {/* Scroll-driven Holographic Light Sweep */}
                <motion.div
                  style={{ x: scrollSheenX }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />

                {/* Bottom Floating HUD Strip */}
                <div className="absolute inset-x-2 sm:inset-x-2.5 bottom-2 sm:bottom-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-black/75 px-2.5 sm:px-3 py-1.5 sm:py-2 backdrop-blur-md">
                  <div className="min-w-0">
                    <div className="font-mono text-[8px] sm:text-[10px] uppercase tracking-wider text-slate-400">
                      Current Quest
                    </div>
                    <div className="truncate text-[10px] sm:text-xs font-semibold text-white">
                      Zycon Infotech · Full-Stack
                    </div>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={handleFlip}
                    className="flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#bef264]/40 bg-[#bef264]/15 px-2 sm:px-2.5 py-1 sm:py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold text-[#bef264] transition hover:bg-[#bef264] hover:text-black"
                    title="3D Flip Avatar Persona"
                  >
                    <RefreshCw className="h-3 w-3" />
                    FLIP
                  </motion.button>
                </div>
              </motion.div>

              {/* Bottom Spatial Badges */}
              <div
                className="mt-2 sm:mt-2.5 grid grid-cols-2 gap-1.5 sm:gap-2"
                style={{ transform: "translateZ(30px)" }}
              >
                <div className="flex items-center gap-1.5 sm:gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2 sm:px-2.5 py-1.5 sm:py-2">
                  <Cpu className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#22d3ee]" />
                  <div className="min-w-0 leading-tight">
                    <div className="font-mono text-[8px] sm:text-[9px] text-slate-400">STACK</div>
                    <div className="truncate text-[10px] sm:text-xs font-semibold text-slate-100">
                      Next · MERN · AI
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2 sm:px-2.5 py-1.5 sm:py-2">
                  <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#ff2a5f]" />
                  <div className="min-w-0 leading-tight">
                    <div className="font-mono text-[8px] sm:text-[9px] text-slate-400">CERTIFIED</div>
                    <div className="truncate text-[10px] sm:text-xs font-semibold text-slate-100">
                      AWS &amp; JPMC
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bobbing + Cursor-Parallax Floating Corner Sticker */}
            <motion.div
              style={{ x: badgeX, y: badgeY, transform: "translateZ(68px) rotate(5deg)" }}
              className="pointer-events-none absolute right-2 -top-2.5 sm:-right-4 sm:-top-4"
            >
              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center gap-1 rounded-full border border-[#bef264]/60 bg-[#0d0d17] px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono text-[9px] sm:text-[11px] font-bold text-[#bef264] shadow-lg"
              >
                <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span className="sm:hidden">TAP FLIP</span>
                <span className="hidden sm:inline">CURSOR TRACKING</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
