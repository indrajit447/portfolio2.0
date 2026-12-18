"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import confetti from "canvas-confetti";
import {
  Lock,
  Unlock,
  RotateCw,
  Copy,
  Check,
  Download,
  Sparkles,
  Zap,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { TARGET_PHASES } from "@/components/three/Vault3DCanvas";
import { ScrollLayer, ParallaxLayer } from "@/components/MotionLayer";

const Vault3DCanvas = dynamic(
  () => import("@/components/three/Vault3DCanvas"),
  { ssr: false }
);

const AXES = [
  { label: "AXIS 01 // FRONTEND & 3D", color: "#22d3ee", target: TARGET_PHASES[0] },
  { label: "AXIS 02 // BACKEND & AI", color: "#a855f7", target: TARGET_PHASES[1] },
  { label: "AXIS 03 // SEO & VELOCITY", color: "#ff2a5f", target: TARGET_PHASES[2] },
];

export default function RecruiterPuzzleSection({
  solved,
  onSolve,
}: {
  solved: boolean;
  onSolve: () => void;
}) {
  const [rings, setRings] = useState<[number, number, number]>([0, 3, 1]);
  const [copied, setCopied] = useState<string | null>(null);

  const alignedCount = rings.filter((val, idx) => val === TARGET_PHASES[idx]).length;

  const fireCelebration = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.65 },
        colors: ["#bef264", "#a855f7", "#ff2a5f", "#22d3ee"],
      });
    } catch {
      // ignore if headless
    }
  };

  useEffect(() => {
    if (!solved && alignedCount === 3) {
      onSolve();
      fireCelebration();
    }
  }, [alignedCount, solved, onSolve]);

  const rotateAxis = (idx: number) => {
    if (solved) return;
    setRings((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      next[idx] = (next[idx] + 1) % 4;
      return next;
    });
  };

  const instantBypass = () => {
    setRings([TARGET_PHASES[0], TARGET_PHASES[1], TARGET_PHASES[2]]);
    if (!solved) {
      onSolve();
      fireCelebration();
    }
  };

  const copyField = async (label: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(label);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section id="puzzle" className="relative overflow-x-clip py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollLayer
          layer={0}
          direction="depth"
          className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] border border-[#a855f7]/35 bg-gradient-to-br from-[#0e0b1a] via-[#090912] to-[#120916] p-5 sm:p-10 shadow-[0_25px_90px_rgba(168,85,247,0.2)]"
        >
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#bef264]/40 bg-[#bef264]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#bef264]">
                {solved ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                <span>06 // INTERACTIVE RECRUITER PUZZLE</span>
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-4xl">
                DECRYPT THE{" "}
                <span className="text-[#bef264]">3-AXIS HIRING VAULT.</span>
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Rotate each 3D WebGL ring until all 3 axes lock to{" "}
                <span className="font-mono text-[#bef264]">LIME SYNC</span> to unlock
                Indrajit&apos;s Fast-Track Recruiter Dossier &amp; Neon Overdrive.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-black/50 px-4 py-2 text-center font-mono">
                <div className="text-lg sm:text-xl font-extrabold text-[#bef264]">
                  {alignedCount}/3
                </div>
                <div className="text-[10px] text-slate-400">AXES LOCKED</div>
              </div>
              {!solved && (
                <button
                  type="button"
                  onClick={instantBypass}
                  className="cursor-pointer rounded-2xl border border-white/15 bg-white/5 px-4 py-3 font-mono text-[11px] sm:text-xs font-semibold text-slate-300 transition hover:border-[#22d3ee] hover:text-white"
                >
                  BUSY HR? BYPASS →
                </button>
              )}
            </div>
          </div>

          {/* 3D Vault + Controls Grid */}
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <ScrollLayer layer={1} direction="left" className="min-w-0 lg:col-span-6">
              <ParallaxLayer distance={12}>
                <Vault3DCanvas rings={rings} solved={solved} />
              </ParallaxLayer>
            </ScrollLayer>

            <ScrollLayer layer={2} direction="right" className="min-w-0 lg:col-span-6 space-y-4">
              {!solved ? (
                <>
                  {AXES.map((axis, idx) => {
                    const current = rings[idx];
                    const locked = current === axis.target;
                    const degrees = current * 90;
                    const targetDeg = axis.target * 90;
                    return (
                      <div
                        key={axis.label}
                        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 rounded-2xl border p-4 transition ${
                          locked
                            ? "border-[#bef264]/60 bg-[#bef264]/10"
                            : "border-white/10 bg-black/40"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2 font-mono text-xs font-bold text-white">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{
                                backgroundColor: locked ? "#bef264" : axis.color,
                              }}
                            />
                            <span>{axis.label}</span>
                          </div>
                          <div className="mt-1 font-mono text-[11px] text-slate-400">
                            CURRENT:{" "}
                            <span className="text-white">{degrees}°</span> · TARGET:{" "}
                            <span className="text-[#bef264]">{targetDeg}°</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => rotateAxis(idx)}
                          className={`inline-flex w-full sm:w-auto justify-center cursor-pointer items-center gap-2 rounded-xl px-4 py-3 sm:py-2.5 font-mono text-xs font-bold transition ${
                            locked
                              ? "bg-[#bef264] text-black"
                              : "border border-white/15 bg-white/10 text-white hover:bg-white/20"
                          }`}
                        >
                          <RotateCw className="h-3.5 w-3.5" />
                          <span>{locked ? "LOCKED" : "ROTATE +90°"}</span>
                        </button>
                      </div>
                    );
                  })}
                </>
              ) : (
                <div className="rounded-3xl border border-[#bef264]/50 bg-[#0b1209]/80 p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#bef264]">
                      <Sparkles className="h-4 w-4" />
                      <span>FAST-TRACK RECRUITER DOSSIER UNLOCKED</span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#bef264] px-2.5 py-0.5 font-mono text-[10px] font-bold text-black">
                      <Zap className="h-3 w-3" />
                      OVERDRIVE
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-slate-200">
                    <p>
                      <strong className="text-white">15-Second Pitch:</strong>{" "}
                      B.Tech CSE &apos;24 engineer currently building production web apps
                      at <span className="text-[#bef264]">Zycon Infotech</span>. Ships
                      clean Next.js/MERN codebases, real-time Socket.IO &amp; AI tools
                      (EMOTIQ-2.0), and measurable SEO/performance wins.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => copyField("email", PROFILE.email)}
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 font-mono text-xs text-white transition hover:border-[#bef264]"
                    >
                      <span className="truncate">{PROFILE.email}</span>
                      {copied === "email" ? (
                        <Check className="h-4 w-4 shrink-0 text-[#bef264]" />
                      ) : (
                        <Copy className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => copyField("phone", PROFILE.phone)}
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 font-mono text-xs text-white transition hover:border-[#bef264]"
                    >
                      <span>{PROFILE.phone}</span>
                      {copied === "phone" ? (
                        <Check className="h-4 w-4 shrink-0 text-[#bef264]" />
                      ) : (
                        <Copy className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={PROFILE.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#bef264] px-5 py-2.5 font-mono text-xs font-bold text-black transition hover:bg-[#d9f99d]"
                    >
                      <Download className="h-4 w-4" />
                      <span>DOWNLOAD CV</span>
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 font-mono text-xs font-bold text-white transition hover:bg-white/20"
                    >
                      <span>SEND INTERVIEW PING →</span>
                    </a>
                  </div>
                </div>
              )}
            </ScrollLayer>
          </div>
        </ScrollLayer>
      </div>
    </section>
  );
}
