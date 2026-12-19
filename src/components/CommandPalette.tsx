"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Copy,
  Check,
  ExternalLink,
  Zap,
  Puzzle,
  FileDown,
  X,
  ArrowRight,
  Globe,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const Palette3DBackdrop = dynamic(
  () => import("@/components/three/Palette3DBackdrop"),
  { ssr: false }
);

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  overdrive: boolean;
  onToggleOverdrive: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  overdrive,
  onToggleOverdrive,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const copyValue = async (label: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(label);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const actions = useMemo(
    () => [
      {
        id: "jump-builds",
        label: "Inspect Shipped Projects (Verdiqt 3D Card Deck)",
        tag: "NAV",
        accent: "#bef264",
        icon: ArrowRight,
        run: () => {
          document.getElementById("builds")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "jump-stack",
        label: "Spin Interactive 3D Tech Constellation",
        tag: "3D",
        accent: "#22d3ee",
        icon: ArrowRight,
        run: () => {
          document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "jump-puzzle",
        label: "Launch 3D Recruiter Cipher Puzzle",
        tag: "SECRET",
        accent: "#a855f7",
        icon: Puzzle,
        run: () => {
          document.getElementById("puzzle")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "jump-earth",
        label: "Fly to Kolkata on 3D Earth & Contact",
        tag: "EARTH",
        accent: "#38bdf8",
        icon: Globe,
        run: () => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "copy-email",
        label: `Copy Email (${PROFILE.email})`,
        tag: copied === "email" ? "COPIED" : "COPY",
        accent: "#10b981",
        icon: copied === "email" ? Check : Copy,
        run: () => copyValue("email", PROFILE.email),
      },
      {
        id: "copy-phone",
        label: `Copy Phone (${PROFILE.phone})`,
        tag: copied === "phone" ? "COPIED" : "COPY",
        accent: "#10b981",
        icon: copied === "phone" ? Check : Copy,
        run: () => copyValue("phone", PROFILE.phone),
      },
      {
        id: "toggle-overdrive",
        label: overdrive ? "Disable 3D Overdrive Mode" : "Activate 3D Neon Overdrive",
        tag: "FX",
        accent: "#bef264",
        icon: Zap,
        run: () => {
          onToggleOverdrive();
          onClose();
        },
      },
      {
        id: "open-cv",
        label: "Download / View Resume CV",
        tag: "PDF",
        accent: "#ff2a5f",
        icon: FileDown,
        run: () => {
          window.open(PROFILE.cvUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "open-gh",
        label: "Open GitHub Profile (@indrajit447)",
        tag: "EXT",
        accent: "#a855f7",
        icon: ExternalLink,
        run: () => {
          window.open("https://github.com/indrajit447", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    [copied, overdrive, onClose, onToggleOverdrive]
  );

  const filtered = useMemo(
    () =>
      actions.filter(
        (a) =>
          a.label.toLowerCase().includes(query.toLowerCase()) ||
          a.tag.toLowerCase().includes(query.toLowerCase())
      ),
    [actions, query]
  );

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(selectedIndex, filtered.length - 1);
  const activeAccent = filtered[safeIndex]?.accent ?? "#a855f7";

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        const next = (safeIndex + 1) % filtered.length;
        setSelectedIndex(next);
        itemRefs.current[next]?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        const prev = (safeIndex - 1 + filtered.length) % filtered.length;
        setSelectedIndex(prev);
        itemRefs.current[prev]?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, safeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-3.5 pt-14 sm:px-4 sm:pt-20 backdrop-blur-md [perspective:1200px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: -24, rotateX: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -16, rotateX: 6 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#090912]/90 shadow-[0_30px_110px_rgba(168,85,247,0.4)] backdrop-blur-2xl"
          >
            {/* Dynamic Top Neon Accent Line */}
            <motion.div
              className="absolute inset-x-0 top-0 z-20 h-[2px]"
              animate={{ backgroundColor: activeAccent }}
              transition={{ duration: 0.25 }}
            />

            {/* Live Three.js 3D Hologram Backdrop */}
            <Palette3DBackdrop
              accentColor={activeAccent}
              activeIndex={safeIndex}
            />

            {/* Search Bar */}
            <div className="relative z-10 flex items-center gap-3 border-b border-white/10 bg-black/35 px-4 py-3.5">
              <Search
                className="h-4 w-4 shrink-0 transition-colors"
                style={{ color: activeAccent }}
              />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or search Indrajit's 3D console..."
                className="w-full bg-transparent font-mono text-xs sm:text-sm text-white placeholder-slate-400 outline-none"
              />
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[9.5px] text-slate-300">
                <Terminal className="h-2.5 w-2.5 text-[#bef264]" />
                {filtered.length} CMD
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Command List with Shared-Layout Framer Motion Highlight */}
            <div className="relative z-10 max-h-[62vh] sm:max-h-[385px] overflow-y-auto p-2.5 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-slate-400">
                  NO MATCHING COMMANDS
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === safeIndex;

                  return (
                    <motion.button
                      key={item.id}
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      type="button"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.025 }}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className="relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left"
                    >
                      {isActive && (
                        <motion.div
                          layoutId="cmd-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 450,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-xl border border-white/15 bg-gradient-to-r from-white/[0.09] via-white/[0.05] to-transparent shadow-[0_0_24px_rgba(168,85,247,0.18)]"
                        >
                          <div
                            className="absolute inset-y-2 left-0 w-[3px] rounded-full"
                            style={{ backgroundColor: item.accent }}
                          />
                        </motion.div>
                      )}

                      <span className="relative z-10 flex min-w-0 items-center gap-3 text-xs sm:text-sm">
                        <motion.span
                          animate={isActive ? { scale: 1.15, x: 2 } : { scale: 1, x: 0 }}
                          transition={{ type: "spring", stiffness: 400, damping: 24 }}
                          className="shrink-0"
                          style={{ color: isActive ? item.accent : "#a855f7" }}
                        >
                          <Icon className="h-4 w-4" />
                        </motion.span>
                        <span
                          className={`truncate transition-colors ${
                            isActive ? "font-semibold text-white" : "text-slate-300"
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>

                      <span
                        className="relative z-10 shrink-0 rounded-md border px-2 py-0.5 font-mono text-[9.5px] sm:text-[10px] font-bold transition-colors"
                        style={
                          isActive
                            ? {
                                borderColor: `${item.accent}70`,
                                backgroundColor: `${item.accent}20`,
                                color: item.accent,
                              }
                            : {
                                borderColor: "rgba(255,255,255,0.1)",
                                backgroundColor: "rgba(255,255,255,0.04)",
                                color: "#bef264",
                              }
                        }
                      >
                        {item.tag}
                      </span>
                    </motion.button>
                  );
                })
              )}
            </div>

            {/* Footer Telemetry */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/50 px-4 py-2.5 font-mono text-[9.5px] sm:text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 animate-pulse rounded-full"
                  style={{ backgroundColor: activeAccent }}
                />
                RECRUITER 3D CONSOLE
              </span>
              <span>↑↓ NAVIGATE · ↵ RUN · ESC CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
