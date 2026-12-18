"use client";

import { useRef, ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export function ScrollProgressLaser() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-[53px] sm:top-[57px] z-40 h-[2px] origin-left bg-gradient-to-r from-[#ff2a5f] via-[#a855f7] to-[#bef264] shadow-[0_0_12px_rgba(190,242,100,0.7)]"
    />
  );
}

interface ScrollLayerProps {
  children: ReactNode;
  layer?: number;
  direction?: "up" | "left" | "right" | "depth";
  className?: string;
}

export function ScrollLayer({
  children,
  layer = 0,
  direction = "up",
  className = "",
}: ScrollLayerProps) {
  const initialMap = {
    up: { opacity: 0, y: 28, scale: 0.98 },
    left: { opacity: 0, x: -26, y: 10, scale: 0.98 },
    right: { opacity: 0, x: 26, y: 10, scale: 0.98 },
    depth: { opacity: 0, y: 34, scale: 0.94 },
  };

  return (
    <motion.div
      initial={initialMap[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.58,
        delay: layer * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxLayer({
  children,
  distance = 24,
  className = "",
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
