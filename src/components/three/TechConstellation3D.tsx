"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Float, Sparkles } from "@react-three/drei";
import { Layers } from "lucide-react";
import * as THREE from "three";
import { SKILLS, SkillNode } from "@/data/portfolio";

const SHORT_LABELS: Record<string, string> = {
  "React / RN": "React",
  "Three.js / R3F": "Three.js",
  "Tailwind + Motion": "Tailwind",
  "Express + Socket.IO": "Socket.IO",
  "AI APIs & Agents": "AI Agents",
  "MySQL / Postgres": "SQL",
  "Docker & Redis": "Docker",
  "AWS & Cloudflare": "AWS",
  TypeScript: "TS",
  "JavaScript (ES6+)": "JS ES6+",
  "C / C++": "C++",
};

function getShortLabel(name: string) {
  return SHORT_LABELS[name] ?? name;
}

const TENTACLE_ANGLES = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);
const SEGMENT_COUNT = 7;

function TentacleStrand({
  angle,
  radius,
  accentColor,
  exploded,
}: {
  angle: number;
  radius: number;
  accentColor: string;
  exploded: boolean;
}) {
  const segRefs = useRef<(THREE.Mesh | null)[]>([]);
  const baseX = Math.cos(angle) * radius;
  const baseZ = Math.sin(angle) * radius;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const baseOffsetY = exploded ? -0.95 : -0.35;

    for (let i = 0; i < SEGMENT_COUNT; i++) {
      const mesh = segRefs.current[i];
      if (!mesh) continue;
      const wave = Math.sin(t * 2.4 - i * 0.55 + angle) * (0.07 + i * 0.025);
      const swayZ = Math.cos(t * 1.9 - i * 0.5 + angle) * (0.06 + i * 0.02);
      mesh.position.x = baseX + Math.cos(angle) * wave;
      mesh.position.z = baseZ + Math.sin(angle) * swayZ;
      mesh.position.y = baseOffsetY - i * (exploded ? 0.25 : 0.2);
    }
  });

  return (
    <group>
      {Array.from({ length: SEGMENT_COUNT }).map((_, i) => {
        const size = 0.055 * (1 - i * 0.1);
        const isTip = i === SEGMENT_COUNT - 1;
        return (
          <mesh
            key={i}
            ref={(el) => {
              segRefs.current[i] = el;
            }}
            position={[baseX, -0.35 - i * 0.2, baseZ]}
          >
            <sphereGeometry args={[size, 10, 10]} />
            <meshStandardMaterial
              color={isTip ? "#bef264" : i % 2 === 0 ? "#22d3ee" : accentColor}
              emissive={isTip ? "#bef264" : "#22d3ee"}
              emissiveIntensity={isTip ? 2.2 : 1.1}
              transparent
              opacity={0.9 - i * 0.08}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function MedusaRobot({
  selected,
  onSelect,
  pointerRef,
  dragOffsetRef,
  exploded,
}: {
  selected: SkillNode;
  onSelect: (s: SkillNode) => void;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  dragOffsetRef: React.MutableRefObject<{ x: number; y: number }>;
  exploded: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const bellRef = useRef<THREE.Group>(null);
  const crownRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const lowerRingRef = useRef<THREE.Mesh>(null);
  const orbitNodesRef = useRef<THREE.Group>(null);

  const { viewport } = useThree();
  const isCompact = viewport.width < 5.2;
  const baseScale = isCompact ? 0.72 : 0.94;

  // Arrange 8 featured skill telemetry satellites cleanly around the jellyfish
  const featuredSkills = useMemo(() => SKILLS.slice(0, 8), []);
  const orbitCoords = useMemo(() => {
    const r = 2.15;
    return featuredSkills.map((_, idx) => {
      const a = (idx / featuredSkills.length) * Math.PI * 2;
      const y = ((idx % 2 === 0 ? 1 : -1) * 0.55) + Math.sin(idx * 1.3) * 0.25;
      return [Math.cos(a) * r, y, Math.sin(a) * r] as [number, number, number];
    });
  }, [featuredSkills]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 2.2) * 0.045;

    if (rootRef.current) {
      // Smooth cursor-following 3D tilt + gentle underwater levitation
      const targetRotY = pointerRef.current.x * 0.95 + dragOffsetRef.current.x + Math.sin(t * 0.4) * 0.15;
      const targetRotX = -pointerRef.current.y * 0.55 + dragOffsetRef.current.y;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.07
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        THREE.MathUtils.clamp(targetRotX, -0.75, 0.75),
        0.07
      );
      rootRef.current.position.y = Math.sin(t * 1.3) * 0.12 + 0.15;
    }

    // Explode / Split robotic Medusa parts cleanly when toggled
    if (bellRef.current) {
      const targetBellY = exploded ? 0.85 : 0.22;
      bellRef.current.position.y = THREE.MathUtils.lerp(
        bellRef.current.position.y,
        targetBellY,
        0.08
      );
      bellRef.current.scale.set(pulse, 1 / pulse, pulse);
    }

    if (crownRef.current) {
      const targetCrownY = exploded ? 0.42 : 0.12;
      crownRef.current.position.y = THREE.MathUtils.lerp(
        crownRef.current.position.y,
        targetCrownY,
        0.08
      );
      crownRef.current.rotation.y += delta * 0.45;
    }

    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.75;
      coreRef.current.rotation.y += delta * 0.95;
    }

    if (midRingRef.current) {
      const targetMidY = exploded ? -0.32 : -0.05;
      midRingRef.current.position.y = THREE.MathUtils.lerp(
        midRingRef.current.position.y,
        targetMidY,
        0.08
      );
      midRingRef.current.rotation.z -= delta * 0.65;
    }

    if (lowerRingRef.current) {
      const targetLowY = exploded ? -0.75 : -0.25;
      lowerRingRef.current.position.y = THREE.MathUtils.lerp(
        lowerRingRef.current.position.y,
        targetLowY,
        0.08
      );
      lowerRingRef.current.rotation.z += delta * 0.5;
    }

    if (orbitNodesRef.current) {
      orbitNodesRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={rootRef} scale={baseScale}>
      {/* 1. Upper Translucent Aqua Robotic Bell / Dome */}
      <group ref={bellRef} position={[0, 0.22, 0]}>
        <mesh>
          <sphereGeometry args={[1.05, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial
            color="#e0f2fe"
            emissive="#22d3ee"
            emissiveIntensity={0.35}
            roughness={0.15}
            metalness={0.75}
            transparent
            opacity={0.72}
          />
        </mesh>

        {/* Outer Aqua Wireframe Ribbing */}
        <mesh scale={1.03}>
          <sphereGeometry args={[1.05, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshBasicMaterial
            color="#67e8f9"
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>
      </group>

      {/* 2. Split Sensor Crown Ring */}
      <mesh ref={crownRef} position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.72, 0.045, 14, 48]} />
        <meshStandardMaterial
          color="#f8fafc"
          emissive="#22d3ee"
          emissiveIntensity={0.75}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* 3. Bioluminescent Power Core (reacts to selected skill color) */}
      <mesh ref={coreRef} position={[0, 0, 0]}>
        <octahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial
          color={selected.color}
          emissive={selected.color}
          emissiveIntensity={1.9}
          roughness={0.15}
          metalness={0.85}
        />
      </mesh>

      {/* 4. Middle Robotic Actuator Gyro */}
      <mesh ref={midRingRef} position={[0, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.92, 0.032, 12, 64]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* 5. Lower Thrust Collar */}
      <mesh ref={lowerRingRef} position={[0, -0.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.62, 0.025, 12, 48]} />
        <meshStandardMaterial
          color="#bef264"
          emissive="#bef264"
          emissiveIntensity={1.1}
        />
      </mesh>

      {/* 6. 8 Waving Bioluminescent Tentacles */}
      {TENTACLE_ANGLES.map((angle, idx) => (
        <TentacleStrand
          key={idx}
          angle={angle}
          radius={idx % 2 === 0 ? 0.72 : 0.45}
          accentColor={selected.color}
          exploded={exploded}
        />
      ))}

      {/* 7. Orbiting Aqua Skill Telemetry Nodes */}
      <group ref={orbitNodesRef}>
        {featuredSkills.map((skill, idx) => {
          const isSelected = skill.name === selected.name;
          return (
            <Float key={skill.name} speed={1.5} floatIntensity={0.35}>
              <group position={orbitCoords[idx]}>
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(skill);
                  }}
                >
                  <octahedronGeometry args={[0.1, 0]} />
                  <meshStandardMaterial
                    color={isSelected ? "#bef264" : "#22d3ee"}
                    emissive={isSelected ? "#bef264" : "#22d3ee"}
                    emissiveIntensity={1.5}
                  />
                </mesh>

                <Html
                  center
                  position={[0, 0.24, 0]}
                  zIndexRange={[10, 0]}
                  className="pointer-events-auto"
                >
                  <button
                    type="button"
                    onClick={() => onSelect(skill)}
                    className={`cursor-pointer whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold backdrop-blur transition-all ${
                      isSelected
                        ? "scale-110 border-[#bef264] bg-[#bef264] text-black shadow-[0_0_18px_rgba(190,242,100,0.7)]"
                        : "border-[#22d3ee]/45 bg-[#06121c]/85 text-[#a5f3fc] hover:border-white hover:text-white"
                    }`}
                  >
                    {getShortLabel(skill.name)}
                  </button>
                </Html>
              </group>
            </Float>
          );
        })}
      </group>
    </group>
  );
}

export default function TechConstellation3D({
  selectedSkill,
  onSelectSkill,
}: {
  selectedSkill: SkillNode;
  onSelectSkill: (s: SkillNode) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const lastDragRef = useRef<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [exploded, setExploded] = useState(true);

  const updatePointer = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
    pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        updatePointer(e.clientX, e.clientY);
        if (dragging && lastDragRef.current) {
          const dx = e.clientX - lastDragRef.current.x;
          const dy = e.clientY - lastDragRef.current.y;
          dragOffsetRef.current.x += dx * 0.008;
          dragOffsetRef.current.y += dy * 0.006;
          lastDragRef.current = { x: e.clientX, y: e.clientY };
        }
      }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse") {
          setDragging(true);
          lastDragRef.current = { x: e.clientX, y: e.clientY };
        }
      }}
      onPointerUp={() => {
        setDragging(false);
        lastDragRef.current = null;
      }}
      onPointerLeave={() => {
        setDragging(false);
        lastDragRef.current = null;
        pointerRef.current = { x: 0, y: 0 };
      }}
      className={`relative h-[340px] sm:h-[420px] lg:h-[460px] w-full overflow-hidden rounded-3xl border border-[#22d3ee]/25 bg-gradient-to-b from-[#07131e] via-[#060c16] to-[#06060b] shadow-[0_25px_80px_rgba(34,211,238,0.14)] touch-pan-y ${
        dragging ? "cursor-grabbing" : "cursor-crosshair"
      }`}
    >
      {/* Subtle Aqua Grid & Depth Aura */}
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(34,211,238,0.18),transparent_65%)]" />

      {/* Top HUD Controls */}
      <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
        <div className="pointer-events-none flex items-center gap-2 rounded-full border border-[#22d3ee]/30 bg-black/70 px-3 py-1 font-mono text-[9.5px] sm:text-[11px] text-[#a5f3fc] backdrop-blur-md">
          <span className="h-2 w-2 animate-ping rounded-full bg-[#22d3ee]" />
          <span className="hidden sm:inline">MEDUSA-03 // MOVE CURSOR OR CLICK NODE</span>
          <span className="sm:hidden">MEDUSA-03 // TAP NODES</span>
        </div>

        <button
          type="button"
          onClick={() => setExploded((prev) => !prev)}
          className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold backdrop-blur-md transition ${
            exploded
              ? "border-[#22d3ee] bg-[#22d3ee] text-black shadow-[0_0_16px_rgba(34,211,238,0.5)]"
              : "border-white/20 bg-black/70 text-slate-200 hover:border-[#22d3ee]"
          }`}
        >
          <Layers className="h-3 w-3" />
          <span>{exploded ? "ASSEMBLE" : "SPLIT PARTS"}</span>
        </button>
      </div>

      {/* Bottom Aqua Spec Strip */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex items-center justify-between font-mono text-[9.5px] text-cyan-200/75">
        <span className="rounded-lg border border-white/10 bg-black/60 px-2.5 py-1 backdrop-blur">
          BIO-MECH CORE: {exploded ? "SPLIT VIEW" : "DOCKED"}
        </span>
        <span className="rounded-lg border border-white/10 bg-black/60 px-2.5 py-1 backdrop-blur">
          8 TENTACLES · {selectedSkill.level}% SYNC
        </span>
      </div>

      <Canvas camera={{ position: [0, 0, 5.8], fov: 44 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 5]} intensity={1.8} color="#e0f2fe" />
        <pointLight position={[-4, -2, 4]} intensity={2.0} color="#22d3ee" />
        <pointLight position={[3, -3, 2]} intensity={1.4} color={selectedSkill.color} />
        <Sparkles count={48} scale={8} size={1.8} speed={0.35} color="#67e8f9" />
        <MedusaRobot
          selected={selectedSkill}
          onSelect={onSelectSkill}
          pointerRef={pointerRef}
          dragOffsetRef={dragOffsetRef}
          exploded={exploded}
        />
      </Canvas>
    </div>
  );
}
