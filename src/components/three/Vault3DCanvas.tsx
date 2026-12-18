"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface VaultSceneProps {
  rings: [number, number, number];
  solved: boolean;
}

const TARGET_PHASES = [2, 1, 3]; // Target steps (0..3) for each axis

function VaultRings({ rings, solved }: VaultSceneProps) {
  const r0 = useRef<THREE.Mesh>(null);
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const refs = [r0, r1, r2];
    refs.forEach((ref, i) => {
      if (!ref.current) return;
      const targetAngle = (rings[i] * Math.PI) / 2;
      ref.current.rotation.z = THREE.MathUtils.lerp(
        ref.current.rotation.z,
        targetAngle,
        0.12
      );
      if (solved) {
        ref.current.rotation.y += delta * (0.4 + i * 0.2);
      }
    });

    if (coreRef.current) {
      coreRef.current.rotation.x += delta * (solved ? 1.4 : 0.45);
      coreRef.current.rotation.y += delta * (solved ? 1.8 : 0.55);
    }
  });

  const ringAligned = (idx: number) => rings[idx] === TARGET_PHASES[idx];

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
      <group>
        {/* Core Crystal */}
        <mesh ref={coreRef} scale={solved ? 1.25 : 1}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color={solved ? "#bef264" : "#a855f7"}
            emissive={solved ? "#bef264" : "#6d28d9"}
            emissiveIntensity={solved ? 1.6 : 0.7}
            roughness={0.15}
            metalness={0.9}
          />
        </mesh>

        {/* Axis 0: Inner Cyan Ring */}
        <mesh ref={r0} rotation={[0.35, 0.2, 0]}>
          <torusGeometry args={[1.25, 0.065, 16, 64]} />
          <meshStandardMaterial
            color={ringAligned(0) ? "#bef264" : "#22d3ee"}
            emissive={ringAligned(0) ? "#bef264" : "#22d3ee"}
            emissiveIntensity={ringAligned(0) ? 1.5 : 0.6}
          />
        </mesh>

        {/* Axis 1: Middle Violet Ring */}
        <mesh ref={r1} rotation={[-0.45, 0.3, 0]}>
          <torusGeometry args={[1.75, 0.065, 16, 64]} />
          <meshStandardMaterial
            color={ringAligned(1) ? "#bef264" : "#a855f7"}
            emissive={ringAligned(1) ? "#bef264" : "#a855f7"}
            emissiveIntensity={ringAligned(1) ? 1.5 : 0.6}
          />
        </mesh>

        {/* Axis 2: Outer Crimson Ring */}
        <mesh ref={r2} rotation={[0.2, -0.4, 0]}>
          <torusGeometry args={[2.25, 0.065, 16, 64]} />
          <meshStandardMaterial
            color={ringAligned(2) ? "#bef264" : "#ff2a5f"}
            emissive={ringAligned(2) ? "#bef264" : "#ff2a5f"}
            emissiveIntensity={ringAligned(2) ? 1.5 : 0.6}
          />
        </mesh>
      </group>
    </Float>
  );
}

export { TARGET_PHASES };

export default function Vault3DCanvas({ rings, solved }: VaultSceneProps) {
  return (
    <div className="pointer-events-none relative h-[240px] sm:h-[320px] md:h-[340px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07070f]">
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-50" />
      <Canvas camera={{ position: [0, 0, 5.8], fov: 46 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[4, 4, 4]} intensity={2} color="#bef264" />
        <pointLight position={[-4, -4, 4]} intensity={1.8} color="#ff2a5f" />
        <VaultRings rings={rings} solved={solved} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300 backdrop-blur">
        {solved ? "STATUS: CIPHER UNLOCKED" : "STATUS: ALIGN ALL 3 AXES TO LIME"}
      </div>
    </div>
  );
}
