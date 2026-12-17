"use client";

import { useState, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Float } from "@react-three/drei";
import * as THREE from "three";
import { SKILLS, SkillNode } from "@/data/portfolio";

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
      meshRef.current.rotation.x += delta * 0.4;
      meshRef.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.5}>
      <group position={position}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(skill);
          }}
          scale={isSelected ? 1.38 : 1}
        >
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color={skill.color}
            emissive={skill.color}
            emissiveIntensity={isSelected ? 1.4 : 0.45}
            wireframe={!isSelected}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        <Html
          center
          distanceFactor={8}
          position={[0, 0.42, 0]}
          className="pointer-events-auto"
        >
          <button
            type="button"
            onClick={() => onSelect(skill)}
            className={`cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold transition-all ${
              isSelected
                ? "scale-110 border-[#bef264] bg-[#bef264] text-black shadow-[0_0_20px_rgba(190,242,100,0.6)]"
                : "border-white/20 bg-[#080811]/85 text-slate-200 hover:border-[#a855f7] hover:text-white"
            }`}
          >
            {skill.name}
          </button>
        </Html>
      </group>
    </Float>
  );
}

function ConstellationGroup({
  selected,
  onSelect,
}: {
  selected: SkillNode;
  onSelect: (s: SkillNode) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  // Distribute skill nodes evenly on a Fibonacci sphere
  const nodePositions = useMemo(() => {
    const n = SKILLS.length;
    const radius = 2.65;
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
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Wireframe Core */}
      <mesh>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#6d28d9"
          emissiveIntensity={0.5}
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
  const [dragging, setDragging] = useState(false);

  return (
    <div
      onPointerDown={() => setDragging(true)}
      onPointerUp={() => setDragging(false)}
      className={`relative h-[380px] sm:h-[440px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#080812]/90 ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
        <span className="h-2 w-2 rounded-full bg-[#22d3ee]" />
        DRAG TO ORBIT · CLICK ANY 3D NODE
      </div>

      <Canvas camera={{ position: [0, 0, 6.4], fov: 46 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.8} color="#a855f7" />
        <pointLight position={[-5, -4, 4]} intensity={1.4} color="#22d3ee" />
        <ConstellationGroup
          selected={selectedSkill}
          onSelect={onSelectSkill}
        />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          rotateSpeed={0.75}
        />
      </Canvas>
    </div>
  );
}
