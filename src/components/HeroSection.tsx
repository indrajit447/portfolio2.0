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
      className="relative flex min-h-screen items-center overflow-x-clip pt-20 pb-16 sm:pt-24 sm:pb-20"
    >
      {/* Interactive 3D WebGL Background */}
      <HeroSpatialScene overdrive={overdrive} />

      {/* Subtle Gradient Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(255,42,95,0.12),transparent_50%)]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 sm:gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: Gen-Z Kinetic Typography & Actions */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 sm:mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#bef264]" />
            <span className="font-mono text-[10px] sm:text-xs text-slate-200">
              B.TECH CSE &apos;24 · {PROFILE.company.toUpperCase()}
            </span>
            {cipherSolved && (
              <span className="rounded-full bg-[#bef264] px-2 py-0.5 font-mono text-[10px] font-bold text-black">
                DOSSIER UNLOCKED
              </span>
            )}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-[family-name:var(--font-syne)] text-[2.65rem] font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl xl:text-7xl"
          >
            <span className="block text-slate-300 text-lg sm:text-3xl font-mono font-semibold tracking-wider mb-2.5 sm:mb-3">
              YO RECRUITER, MEET
            </span>
            <span className="bg-gradient-to-r from-white via-[#e9d5ff] to-[#bef264] bg-clip-text text-transparent">
              INDRAJIT
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#ff2a5f] via-[#a855f7] to-[#22d3ee] bg-clip-text text-transparent">
              NASKAR.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            <span className="font-semibold text-white">{PROFILE.role}</span>{" "}
            — crafting{" "}
            <span className="text-[#bef264] font-medium">Next.js</span>,{" "}
            <span className="text-[#22d3ee] font-medium">MERN</span>,{" "}
            <span className="text-[#a855f7] font-medium">Three.js 3D</span> &amp;{" "}
            AI-powered web experiences from Kolkata to the world.
          </motion.p>

          {/* Primary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5"
          >
            <a
              href="#builds"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#bef264] px-6 py-3.5 font-mono text-xs sm:text-sm font-bold text-black shadow-[0_0_30px_rgba(190,242,100,0.3)] transition hover:scale-[1.03] hover:bg-[#d9f99d]"
            >
              <span>INSPECT BUILDS</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-3.5">
              <a
                href="#puzzle"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-[#a855f7]/60 bg-[#a855f7]/15 px-4 sm:px-5 py-3.5 font-mono text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#bef264] hover:bg-[#a855f7]/30"
              >
                <Puzzle className="h-4 w-4 shrink-0 text-[#bef264]" />
                <span>3D PUZZLE</span>
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-4 sm:px-5 py-3.5 font-mono text-xs sm:text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:bg-white/10"
              >
                <Download className="h-4 w-4 shrink-0 text-[#22d3ee]" />
                <span>CV</span>
              </a>
            </div>
          </motion.div>

          {/* Socials + Quick Stats Bento Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-t border-white/10 pt-6"
          >
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/indrajit447"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:-translate-y-1 hover:border-[#bef264] hover:text-[#bef264]"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/indrajit-naskar/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:-translate-y-1 hover:border-[#22d3ee] hover:text-[#22d3ee]"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:-translate-y-1 hover:border-[#ff2a5f] hover:text-[#ff2a5f]"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-6">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 sm:border-0 sm:bg-transparent sm:p-0"
                >
                  <div
                    className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-extrabold"
                    style={{ color: stat.accent }}
                  >
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: 3D Interactive Avatar Portal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5 flex justify-center"
        >
          <Avatar3DPortal overdrive={overdrive} />
        </motion.div>
      </div>
    </section>
  );
}
