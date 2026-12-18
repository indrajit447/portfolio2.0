"use client";

import { useEffect, useState } from "react";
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
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const copyValue = async (label: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(label);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const actions = [
    {
      id: "jump-builds",
      label: "Inspect Shipped Projects (EMOTIQ-2.0, Chat App, Motion Lab)",
      tag: "NAV",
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
      icon: Puzzle,
      run: () => {
        document.getElementById("puzzle")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "copy-email",
      label: `Copy Email (${PROFILE.email})`,
      tag: copied === "email" ? "COPIED" : "COPY",
      icon: copied === "email" ? Check : Copy,
      run: () => copyValue("email", PROFILE.email),
    },
    {
      id: "copy-phone",
      label: `Copy Phone (${PROFILE.phone})`,
      tag: copied === "phone" ? "COPIED" : "COPY",
      icon: copied === "phone" ? Check : Copy,
      run: () => copyValue("phone", PROFILE.phone),
    },
    {
      id: "toggle-overdrive",
      label: overdrive ? "Disable 3D Overdrive Mode" : "Activate 3D Neon Overdrive",
      tag: "FX",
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
      icon: ExternalLink,
      run: () => {
        window.open("https://github.com/indrajit447", "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-3.5 pt-16 sm:px-4 sm:pt-24 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#a855f7]/40 bg-[#0b0b14] shadow-[0_25px_80px_rgba(168,85,247,0.35)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#bef264]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command for Indrajit's 3D portfolio..."
                className="w-full bg-transparent font-mono text-sm text-white placeholder-slate-500 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] sm:max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center font-mono text-xs text-slate-500">
                  NO MATCHING COMMANDS
                </div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition hover:bg-white/[0.07]"
                    >
                      <span className="flex items-center gap-3 text-sm text-slate-200">
                        <Icon className="h-4 w-4 text-[#a855f7]" />
                        {item.label}
                      </span>
                      <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#bef264]">
                        {item.tag}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[10px] text-slate-500">
              <span>RECRUITER QUICK-CONSOLE</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
