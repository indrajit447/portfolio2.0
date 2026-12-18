"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Mail,
  Puzzle,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";
import Avatar3DPortal from "@/components/three/Avatar3DPortal";

const HeroSpatialScene = dynamic(
  () => import("@/components/three/HeroSpatialScene"),
  { ssr: false }
);

export default function HeroSection({
  overdrive,
  cipherSolved,
}: {
  overdrive: boolean;
  cipherSolved: boolean;
}) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-x-clip pt-[72px] pb-14 sm:pt-24 sm:pb-20"
    >
      {/* Interactive 3D WebGL Background */}
      <HeroSpatialScene overdrive={overdrive} />

      {/* Subtle Gradient Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(255,42,95,0.12),transparent_50%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-6">
        {/* Block 1: Status Badge & Headline */}
        <div className="order-1 text-center lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-3 sm:mb-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0b0b14]/80 px-3 py-1 backdrop-blur-md"
          >
            <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#bef264]" />
            <span className="font-mono text-[9px] sm:text-xs text-slate-200">
              B.TECH CSE &apos;24 · {PROFILE.company.toUpperCase()}
            </span>
            {cipherSolved && (
              <span className="rounded-full bg-[#bef264] px-2 py-0.5 font-mono text-[9px] font-bold text-black">
                DOSSIER UNLOCKED
              </span>
            )}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="font-[family-name:var(--font-syne)] text-[2.25rem] font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl xl:text-[4.5rem]"
          >
            <span className="mb-1.5 sm:mb-2.5 block font-mono text-xs sm:text-2xl font-semibold tracking-[0.2em] text-slate-300">
              YO RECRUITER, MEET
            </span>
            <span className="bg-gradient-to-r from-white via-[#e9d5ff] to-[#bef264] bg-clip-text text-transparent">
              INDRAJIT{" "}
            </span>
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#ff2a5f] via-[#a855f7] to-[#22d3ee] bg-clip-text text-transparent">
              NASKAR.
            </span>
          </motion.h1>
        </div>

        {/* Block 2: 3D Avatar Portal (Right on Desktop, Prominent 2nd on Mobile) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="order-2 flex justify-center lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2"
        >
          <Avatar3DPortal overdrive={overdrive} />
        </motion.div>

        {/* Block 3: Bio, CTAs, Socials & Stats */}
        <div className="order-3 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-slate-300 sm:text-lg lg:mx-0 lg:text-left"
          >
            <span className="font-semibold text-white">{PROFILE.role}</span>{" "}
            — crafting{" "}
            <span className="font-medium text-[#bef264]">Next.js</span>,{" "}
            <span className="font-medium text-[#22d3ee]">MERN</span>,{" "}
            <span className="font-medium text-[#a855f7]">Three.js 3D</span> &amp;{" "}
            AI-powered web experiences from Kolkata to the world.
          </motion.p>

          {/* Primary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-5 sm:mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start sm:gap-3.5"
          >
            <a
              href="#builds"
              className="group inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-2xl bg-[#bef264] px-5 py-3 sm:px-6 sm:py-3.5 font-mono text-xs sm:text-sm font-bold text-black shadow-[0_0_28px_rgba(190,242,100,0.3)] transition hover:scale-[1.02] hover:bg-[#d9f99d]"
            >
              <span>INSPECT BUILDS</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3.5">
              <a
                href="#puzzle"
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border border-[#a855f7]/60 bg-[#0d0b1a]/85 px-4 sm:px-5 py-3 sm:py-3.5 font-mono text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#bef264] hover:bg-[#a855f7]/25"
              >
                <Puzzle className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#bef264]" />
                <span>3D PUZZLE</span>
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border border-white/15 bg-[#0c0c16]/85 px-4 sm:px-5 py-3 sm:py-3.5 font-mono text-xs sm:text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:border-white/35 hover:bg-white/10"
              >
                <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#22d3ee]" />
                <span>RESUME CV</span>
              </a>
            </div>
          </motion.div>

          {/* Socials + Quick Stats Bento Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-6 sm:mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-white/10 pt-5"
          >
            <div className="flex items-center justify-center gap-2.5 lg:justify-start">
              <a
                href="https://github.com/indrajit447"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0c0c16]/85 text-slate-200 backdrop-blur transition hover:-translate-y-1 hover:border-[#bef264] hover:text-[#bef264]"
              >
                <GithubIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/indrajit-naskar/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0c0c16]/85 text-slate-200 backdrop-blur transition hover:-translate-y-1 hover:border-[#22d3ee] hover:text-[#22d3ee]"
              >
                <LinkedinIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0c0c16]/85 text-slate-200 backdrop-blur transition hover:-translate-y-1 hover:border-[#ff2a5f] hover:text-[#ff2a5f]"
              >
                <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-5">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-[#0a0a14]/85 px-3 py-2.5 text-center backdrop-blur-md sm:border-0 sm:bg-transparent sm:p-0 sm:text-left"
                >
                  <div
                    className="font-[family-name:var(--font-syne)] text-lg sm:text-2xl font-extrabold"
                    style={{ color: stat.accent }}
                  >
                    {stat.value}
                  </div>
                  <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
