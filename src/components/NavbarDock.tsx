"use client";

import { useState, useEffect } from "react";
import { Terminal, Zap, Sparkles, Command } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ScrollProgressLaser } from "@/components/MotionLayer";

interface NavbarDockProps {
  overdrive: boolean;
  onToggleOverdrive: () => void;
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "01.HOME", shortLabel: "HOME" },
  { id: "lore", label: "02.LORE", shortLabel: "LORE" },
  { id: "stack", label: "03.STACK_3D", shortLabel: "3D" },
  { id: "builds", label: "04.BUILDS", shortLabel: "WORK" },
  { id: "journey", label: "05.QUESTS", shortLabel: "XP" },
  { id: "puzzle", label: "06.PUZZLE", shortLabel: "PUZZLE" },
  { id: "contact", label: "07.PING", shortLabel: "PING" },
];

export default function NavbarDock({
  overdrive,
  onToggleOverdrive,
  onOpenPalette,
}: NavbarDockProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [istTime, setIstTime] = useState("--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("KOLKATA");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top Telemetry Bar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#06060b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-3.5 py-2.5 sm:px-6 sm:py-3">
          <a href="#home" className="flex items-center gap-2 sm:gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#bef264]/40 bg-[#bef264]/10 font-mono text-xs font-bold text-[#bef264] transition group-hover:scale-105 group-hover:bg-[#bef264] group-hover:text-black">
              IN
            </div>
            <div>
              <div className="font-mono text-[11px] sm:text-xs font-bold tracking-wider text-white">
                {PROFILE.shortName} <span className="text-[#a855f7]">{"// 447"}</span>
              </div>
              <div className="font-mono text-[9px] sm:text-[10px] text-slate-400">
                {PROFILE.location.toUpperCase()} · {istTime}
              </div>
            </div>
          </a>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {PROFILE.status}
            </div>

            <button
              type="button"
              onClick={onToggleOverdrive}
              className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 sm:px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold transition ${
                overdrive
                  ? "border-[#bef264] bg-[#bef264] text-black shadow-[0_0_20px_rgba(190,242,100,0.5)]"
                  : "border-white/15 bg-white/5 text-slate-300 hover:border-[#a855f7] hover:text-white"
              }`}
              title="Toggle 3D Overdrive Mode"
            >
              <Zap className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{overdrive ? "OVERDRIVE ON" : "OVERDRIVE"}</span>
              <span className="sm:hidden">{overdrive ? "FX ON" : "FX"}</span>
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 sm:px-3 py-1.5 font-mono text-[10px] sm:text-[11px] text-slate-200 transition hover:border-[#22d3ee] hover:text-white"
              title="Open Recruiter Command Palette (Ctrl+K)"
            >
              <Terminal className="h-3.5 w-3.5 text-[#22d3ee]" />
              <span>CMD</span>
              <kbd className="hidden md:inline-flex items-center gap-0.5 rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-300">
                <Command className="h-2.5 w-2.5" />K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      <ScrollProgressLaser />

      {/* Bottom Floating Spatial Dock */}
      <nav
        aria-label="Primary Section Dock"
        className="fixed bottom-[max(0.65rem,env(safe-area-inset-bottom))] left-1/2 z-40 w-max max-w-[96vw] -translate-x-1/2"
      >
        <div className="no-scrollbar flex items-center gap-0.5 sm:gap-1 overflow-x-auto rounded-full border border-white/15 bg-[#0c0c16]/90 p-1 sm:p-1.5 shadow-[0_15px_45px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`whitespace-nowrap rounded-full px-2 py-1.5 sm:px-3 font-mono text-[9.5px] sm:text-[11px] font-semibold transition-all ${
                  active
                    ? "bg-[#bef264] text-black shadow-[0_0_16px_rgba(190,242,100,0.45)]"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.id === "puzzle" ? (
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    <span className="sm:hidden">{item.shortLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </span>
                ) : (
                  <>
                    <span className="sm:hidden">{item.shortLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </>
                )}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
