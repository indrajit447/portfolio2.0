"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import IntroAvatarAssembly from "@/components/IntroAvatarAssembly";
import NavbarDock from "@/components/NavbarDock";
import CommandPalette from "@/components/CommandPalette";
import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import AboutLoreSection from "@/components/AboutLoreSection";
import StackUniverseSection from "@/components/StackUniverseSection";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import JourneySection from "@/components/JourneySection";
import RecruiterPuzzleSection from "@/components/RecruiterPuzzleSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  const [introDone, setIntroDone] = useState(false);
  const [overdrive, setOverdrive] = useState(false);
  const [cipherSolved, setCipherSolved] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSolveCipher = () => {
    setCipherSolved(true);
    setOverdrive(true);
  };

  return (
    <div
      className={`min-h-screen bg-[#06060b] text-slate-100 transition-colors duration-700 ${
        overdrive ? "ring-1 ring-inset ring-[#bef264]/20" : ""
      }`}
    >
      <AnimatePresence>
        {!introDone && (
          <IntroAvatarAssembly onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      <NavbarDock
        overdrive={overdrive}
        onToggleOverdrive={() => setOverdrive((prev) => !prev)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        overdrive={overdrive}
        onToggleOverdrive={() => setOverdrive((prev) => !prev)}
      />

      <main>
        <HeroSection overdrive={overdrive} cipherSolved={cipherSolved} />
        <MarqueeStrip />
        <AboutLoreSection />
        <StackUniverseSection />
        <ProjectsShowcase />
        <JourneySection />
        <RecruiterPuzzleSection
          solved={cipherSolved}
          onSolve={handleSolveCipher}
        />
      </main>

      <ContactSection />
    </div>
  );
}
