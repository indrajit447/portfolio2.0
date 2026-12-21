"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { SkillNode } from "@/data/portfolio";

const ARM_COUNT = 8;
const ARM_ANGLES = Array.from({ length: ARM_COUNT }, (_, i) => (i / ARM_COUNT) * Math.PI * 2);
const SEGMENT_COUNT = 11;

function OctopusArm({
  angle,
  exploded,
  turntable,
  pointerRef,
}: {
  angle: number;
  exploded: boolean;
  turntable: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const segRefs = useRef<(THREE.Group | null)[]>([]);
  const baseRadius = 0.72;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const speed = turntable ? 2.0 : 0.8;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    for (let i = 0; i < SEGMENT_COUNT; i++) {
      const grp = segRefs.current[i];
      if (!grp) continue;
      const p = i / (SEGMENT_COUNT - 1);

      // Classic octopus tentacle S-curve: sweeps outward, dips, then curls upward at the tip
      const spread = baseRadius + p * (exploded ? 1.65 : 1.38);
      const wave = Math.sin(t * speed - i * 0.45 + angle) * (0.07 + p * 0.14);
      const curlUp = Math.pow(Math.max(0, p - 0.55), 1.6) * 0.85;
      const dropY = -0.34 - Math.sin(p * Math.PI * 0.75) * 0.72 + curlUp + wave * 0.35;

      const dragX = -px * p * 0.25;
      const dragY = -py * p * 0.15;

      grp.position.x = Math.cos(angle + wave * 0.32) * spread + dragX;
      grp.position.z = Math.sin(angle + wave * 0.32) * spread;
      grp.position.y = dropY + dragY + (exploded ? -0.14 : 0);
      grp.rotation.y = -angle;
      grp.rotation.z = -0.45 - p * 0.75 + curlUp * 1.4 + wave * 0.4;
    }
  });

  return (
    <group>
      {Array.from({ length: SEGMENT_COUNT }).map((_, i) => {
        const taper = 1 - i * 0.068;
        const isTip = i === SEGMENT_COUNT - 1;
        return (
          <group
            key={i}
            ref={(el) => {
              segRefs.current[i] = el;
            }}
            scale={taper}
          >
            {/* Dark Carbon Armour Segment */}
            <mesh>
              <cylinderGeometry args={[0.088, 0.102, 0.15, 12]} />
              <meshStandardMaterial
                color="#141626"
                metalness={0.78}
                roughness={0.28}
              />
            </mesh>

            {/* Cyan / Violet Cyber Joint Ring */}
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.074, 0.074, 0.028, 12]} />
              <meshStandardMaterial
                color={isTip ? "#bef264" : "#22d3ee"}
                emissive={isTip ? "#bef264" : "#22d3ee"}
                emissiveIntensity={isTip ? 2.1 : 1.1}
              />
            </mesh>

            {/* Glowing Octopus Suction Cup Node on Underside */}
            {i < SEGMENT_COUNT - 1 && (
              <mesh position={[0.078, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.028, 0.036, 0.025, 10]} />
                <meshStandardMaterial
                  color="#bef264"
                  emissive="#bef264"
                  emissiveIntensity={1.25}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function CyberOctopusModel({
  selected,
  pointerRef,
  dragOffsetRef,
  exploded,
  showLabels,
  turntable,
  activePart,
}: {
  selected: SkillNode;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  dragOffsetRef: React.MutableRefObject<{ x: number; y: number }>;
  exploded: boolean;
  showLabels: boolean;
  turntable: boolean;
  activePart: string;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const mantleRef = useRef<THREE.Group>(null);
  const neuralCoreRef = useRef<THREE.Group>(null);
  const brainMeshRef = useRef<THREE.Mesh>(null);
  const collarGearRef = useRef<THREE.Mesh>(null);

  const { viewport } = useThree();
  const isCompact = viewport.width < 4.5;
  const baseScale = isCompact ? 0.72 : 0.92;

  const gearTeeth = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (rootRef.current) {
      const autoRot = turntable ? t * 0.24 : 0;
      const targetRotY = autoRot + px * 1.1 + dragOffsetRef.current.x;
      const targetRotX = 0.14 - py * 0.5 + dragOffsetRef.current.y;
      const targetRotZ = -px * 0.14;

      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        px * (isCompact ? 0.18 : 0.42),
        0.07
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        py * (isCompact ? 0.12 : 0.26) + Math.sin(t * 1.45) * 0.06,
        0.07
      );

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.075
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        THREE.MathUtils.clamp(targetRotX, -0.7, 0.78),
        0.075
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetRotZ,
        0.07
      );
    }

    // Exploded Octopus Mantle (Bulbous Head Dome) lifts up when split
    if (mantleRef.current) {
      mantleRef.current.position.y = THREE.MathUtils.lerp(
        mantleRef.current.position.y,
        exploded ? 1.02 : 0.46,
        0.08
      );
      mantleRef.current.position.x = THREE.MathUtils.lerp(
        mantleRef.current.position.x,
        px * 0.07,
        0.08
      );
      const breathe = 1 + Math.sin(t * 2.1) * 0.035;
      mantleRef.current.scale.set(breathe, 1 / breathe, breathe);
    }

    if (neuralCoreRef.current) {
      neuralCoreRef.current.position.y = THREE.MathUtils.lerp(
        neuralCoreRef.current.position.y,
        exploded ? 0.36 : 0.12,
        0.08
      );
    }

    if (brainMeshRef.current) {
      brainMeshRef.current.rotation.x += delta * 0.6;
      brainMeshRef.current.rotation.y += delta * 0.85;
    }

    if (collarGearRef.current) {
      collarGearRef.current.rotation.z -= delta * (turntable ? 0.65 : 0.2);
    }
  });

  return (
    <group ref={rootRef} scale={baseScale}>
      {/* 1. BULBOUS ROBOTIC OCTOPUS MANTLE (HEAD) WITH EXPRESSIVE CYBER EYES */}
      <group ref={mantleRef} position={[0, 1.02, 0]}>
        {/* Main Bulbous Octopus Head Shell */}
        <mesh scale={[0.78, 0.96, 0.86]} rotation={[-0.18, 0, 0]}>
          <sphereGeometry args={[0.85, 32, 24]} />
          <meshStandardMaterial
            color="#17182b"
            metalness={0.75}
            roughness={0.26}
          />
        </mesh>

        {/* Glowing Violet Wireframe Exoskeleton Overlay */}
        <mesh scale={[0.81, 0.99, 0.89]} rotation={[-0.18, 0, 0]}>
          <sphereGeometry args={[0.85, 18, 14]} />
          <meshBasicMaterial
            color="#a855f7"
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>

        {/* Glowing Aqua/Crimson Mantle Crest Ring */}
        <mesh position={[0, 0.16, -0.05]} rotation={[Math.PI / 2 - 0.18, 0, 0]}>
          <torusGeometry args={[0.64, 0.025, 12, 40]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.5}
          />
        </mesh>

        {/* Left & Right Expressive Cyber Octopus Eyes */}
        {[-0.42, 0.42].map((eyeX, idx) => (
          <group key={idx} position={[eyeX, -0.26, 0.56]} rotation={[0, eyeX * 0.45, 0]}>
            {/* Eye Socket Bezel */}
            <mesh>
              <cylinderGeometry args={[0.17, 0.19, 0.08, 20]} />
              <meshStandardMaterial color="#0b0c15" metalness={0.85} roughness={0.2} />
            </mesh>
            {/* Glowing Optical Lens */}
            <mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.125, 0.125, 0.03, 20]} />
              <meshStandardMaterial
                color={activePart === "PUMP" ? "#ff2a5f" : "#bef264"}
                emissive={activePart === "PUMP" ? "#ff2a5f" : "#bef264"}
                emissiveIntensity={2.0}
              />
            </mesh>
            {/* Characteristic Horizontal Octopus Pupil Slit */}
            <mesh position={[0, 0, 0.062]}>
              <boxGeometry args={[0.13, 0.035, 0.02]} />
              <meshStandardMaterial color="#06060b" />
            </mesh>
          </group>
        ))}

        {showLabels && (
          <Html position={[0.92, 0.18, 0]} center zIndexRange={[10, 0]}>
            <div className="pointer-events-none flex items-center gap-1.5 whitespace-nowrap rounded border border-[#a855f7]/50 bg-[#080914]/90 px-2 py-0.5 font-mono text-[8.5px] font-bold text-white shadow-lg backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#bef264]" />
              <span>CRANIAL MANTLE // {selected.name.toUpperCase()}</span>
            </div>
          </Html>
        )}
      </group>

      {/* 2. EXPLODED NEURAL POWER CORE & COOLING RINGS */}
      <group ref={neuralCoreRef} position={[0, 0.36, 0]}>
        <mesh ref={brainMeshRef}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial
            color={selected.color}
            emissive={selected.color}
            emissiveIntensity={2.0}
            roughness={0.18}
            metalness={0.85}
          />
        </mesh>

        {/* Aqua & Violet Containment Rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.48, 0.024, 12, 36]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.4}
          />
        </mesh>
        <mesh position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.38, 0.02, 12, 36]} />
          <meshStandardMaterial
            color="#ff2a5f"
            emissive="#ff2a5f"
            emissiveIntensity={1.4}
          />
        </mesh>

        {showLabels && (
          <Html position={[-0.92, 0, 0.1]} center zIndexRange={[10, 0]}>
            <div className="pointer-events-none flex items-center gap-1.5 whitespace-nowrap rounded border border-[#22d3ee]/50 bg-[#080914]/90 px-2 py-0.5 font-mono text-[8.5px] font-bold text-[#a5f3fc] shadow-lg backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff2a5f]" />
              <span>NEURAL CORE // {selected.level}%</span>
            </div>
          </Html>
        )}
      </group>

      {/* 3. CENTRAL CARBON CHASSIS & CORAL-CRIMSON TOOTHED GEAR COLLAR */}
      <group position={[0, -0.22, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.76, 0.065, 14, 48]} />
          <meshStandardMaterial color="#10121f" metalness={0.8} roughness={0.28} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.64, 0.022, 12, 48]} />
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.4} />
        </mesh>

        {/* Crimson Toothed Gear */}
        <group position={[0, 0.06, 0]}>
          <mesh ref={collarGearRef} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42, 0.042, 12, 36]} />
            <meshStandardMaterial
              color="#ff2a5f"
              emissive="#ff2a5f"
              emissiveIntensity={0.65}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
          {gearTeeth.map((a, idx) => (
            <mesh
              key={idx}
              position={[Math.cos(a) * 0.48, 0, Math.sin(a) * 0.48]}
              rotation={[0, -a, 0]}
            >
              <boxGeometry args={[0.065, 0.055, 0.055]} />
              <meshStandardMaterial color="#ff2a5f" emissive="#ff2a5f" emissiveIntensity={0.55} />
            </mesh>
          ))}
        </group>
      </group>

      {/* 4. 8 CURLING ROBOTIC OCTOPUS ARMS WITH GLOWING SUCTION CUPS */}
      {ARM_ANGLES.map((angle, idx) => (
        <OctopusArm
          key={idx}
          angle={angle}
          exploded={exploded}
          turntable={turntable}
          pointerRef={pointerRef}
        />
      ))}
    </group>
  );
}

export default function TechConstellation3D({
  selectedSkill,
  exploded,
  showLabels,
  turntable,
  activePart,
  pointerRef,
}: {
  selectedSkill: SkillNode;
  exploded: boolean;
  showLabels: boolean;
  turntable: boolean;
  activePart: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const lastDragRef = useRef<{ x: number; y: number } | null>(null);

  return (
    <div
      onPointerDown={(e) => {
        if (e.pointerType === "mouse") {
          lastDragRef.current = { x: e.clientX, y: e.clientY };
        }
      }}
      onPointerMove={(e) => {
        if (lastDragRef.current) {
          const dx = e.clientX - lastDragRef.current.x;
          const dy = e.clientY - lastDragRef.current.y;
          dragOffsetRef.current.x += dx * 0.008;
          dragOffsetRef.current.y += dy * 0.006;
          lastDragRef.current = { x: e.clientX, y: e.clientY };
        }
      }}
      onPointerUp={() => {
        lastDragRef.current = null;
      }}
      onPointerLeave={() => {
        lastDragRef.current = null;
      }}
      className="relative h-[340px] sm:h-[430px] lg:h-[480px] w-full overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
    >
      {/* Subtle Cyber Polar Ring behind Octopus */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[260px] w-[260px] sm:h-[360px] sm:w-[360px] rounded-full border border-dashed border-[#a855f7]/30" />
      </div>

      <Canvas camera={{ position: [0, 0.25, 5.1], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 6, 5]} intensity={2.0} color="#e2e8f0" />
        <pointLight position={[-4, 2, 4]} intensity={1.8} color="#22d3ee" />
        <pointLight position={[4, -2, 3]} intensity={1.8} color="#a855f7" />
        <pointLight position={[0, -3, 2]} intensity={1.4} color="#bef264" />
        <Sparkles count={45} scale={8} size={1.8} speed={0.35} color="#22d3ee" />
        <CyberOctopusModel
          selected={selectedSkill}
          pointerRef={pointerRef}
          dragOffsetRef={dragOffsetRef}
          exploded={exploded}
          showLabels={showLabels}
          turntable={turntable}
          activePart={activePart}
        />
      </Canvas>
    </div>
  );
}
