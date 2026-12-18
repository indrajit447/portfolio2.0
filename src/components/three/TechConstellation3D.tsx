"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Float } from "@react-three/drei";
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

function SkillOrb({
  skill,
  position,
  isSelected,
  onSelect,
}: {
  skill: SkillNode;
  position: [number, number, number];
  isSelected: boolean;
  onSelect: (s: SkillNode) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.45;
      meshRef.current.rotation.y += delta * 0.65;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.35}>
      <group position={position}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(skill);
          }}
          scale={isSelected ? 1.35 : 1}
        >
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color={skill.color}
            emissive={skill.color}
            emissiveIntensity={isSelected ? 1.45 : 0.55}
            wireframe={!isSelected}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        <Html
          center
          position={[0, 0.34, 0]}
          zIndexRange={[10, 0]}
          className="pointer-events-auto"
        >
          <button
            type="button"
            onClick={() => onSelect(skill)}
            className={`cursor-pointer whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold transition-all ${
              isSelected
                ? "scale-110 border-[#bef264] bg-[#bef264] text-black shadow-[0_0_16px_rgba(190,242,100,0.65)]"
                : "border-white/20 bg-[#080811]/85 text-slate-200 hover:border-[#a855f7] hover:text-white"
            }`}
          >
            {getShortLabel(skill.name)}
          </button>
        </Html>
      </group>
    </Float>
  );
}

function ConstellationGroup({
  selected,
  onSelect,
  pointerRef,
  dragOffsetRef,
}: {
  selected: SkillNode;
  onSelect: (s: SkillNode) => void;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  dragOffsetRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const autoSpinRef = useRef(0);
  const { viewport } = useThree();
  const isCompact = viewport.width < 5.2;
  const groupScale = isCompact ? 0.72 : 0.96;

  // Even Fibonacci sphere distribution scaled to fit cleanly
  const nodePositions = useMemo(() => {
    const n = SKILLS.length;
    const radius = 2.15;
    return SKILLS.map((_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi) * 0.85;
      const z = radius * Math.sin(phi) * Math.sin(theta);
      return [x, y, z] as [number, number, number];
    });
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    autoSpinRef.current += delta * 0.16;

    const targetRotY =
      autoSpinRef.current + pointerRef.current.x * 1.1 + dragOffsetRef.current.x;
    const targetRotX =
      -pointerRef.current.y * 0.65 + dragOffsetRef.current.y;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.07
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      THREE.MathUtils.clamp(targetRotX, -0.95, 0.95),
      0.07
    );
  });

  return (
    <group ref={groupRef} scale={groupScale}>
      {/* Central Wireframe Core */}
      <mesh>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#6d28d9"
          emissiveIntensity={0.55}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      {SKILLS.map((skill, idx) => (
        <SkillOrb
          key={skill.name}
          skill={skill}
          position={nodePositions[idx]}
          isSelected={selected.name === skill.name}
          onSelect={onSelect}
        />
      ))}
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
      className={`relative h-[300px] sm:h-[390px] lg:h-[430px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#080812]/90 touch-pan-y ${
        dragging ? "cursor-grabbing" : "cursor-crosshair"
      }`}
    >
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-50" />

      {/* Top HUD Bar (always above 3D Html labels) */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[9.5px] sm:text-[11px] text-slate-300 backdrop-blur-md">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#22d3ee]" />
          <span className="hidden sm:inline">MOVE CURSOR OR DRAG · CLICK ANY 3D NODE</span>
          <span className="sm:hidden">TAP ANY 3D NODE · TOUCH-SAFE</span>
        </div>
      </div>

      <Canvas camera={{ position: [0, 0, 6.2], fov: 44 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.8} color="#a855f7" />
        <pointLight position={[-5, -4, 4]} intensity={1.4} color="#22d3ee" />
        <ConstellationGroup
          selected={selectedSkill}
          onSelect={onSelectSkill}
          pointerRef={pointerRef}
          dragOffsetRef={dragOffsetRef}
        />
      </Canvas>
    </div>
  );
}
