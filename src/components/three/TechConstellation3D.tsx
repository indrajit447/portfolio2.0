"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { SkillNode } from "@/data/portfolio";

const PETAL_COUNT = 6;
const PETAL_ANGLES = Array.from({ length: PETAL_COUNT }, (_, i) => (i / PETAL_COUNT) * Math.PI * 2);
const TENTACLE_ANGLES = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2 + 0.25);
const SEGMENT_COUNT = 10;

function ArticulatedTentacle({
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
  const baseRadius = 0.85;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const speed = turntable ? 1.85 : 0.75;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    for (let i = 0; i < SEGMENT_COUNT; i++) {
      const grp = segRefs.current[i];
      if (!grp) continue;
      const progress = i / (SEGMENT_COUNT - 1);
      const r = baseRadius + progress * (exploded ? 1.55 : 1.25);
      const wave = Math.sin(t * speed - i * 0.45 + angle) * (0.08 + progress * 0.14);
      const dragX = -px * progress * 0.24;
      const dragY = -py * progress * 0.14;
      const drop = -0.32 - Math.pow(progress, 1.35) * 1.15 + wave * 0.4 + dragY;

      grp.position.x = Math.cos(angle + wave * 0.35) * r + dragX;
      grp.position.z = Math.sin(angle + wave * 0.35) * r;
      grp.position.y = drop + (exploded ? -0.15 : 0);
      grp.rotation.y = -angle;
      grp.rotation.z = -0.55 - progress * 0.55 + wave * 0.4;
    }
  });

  return (
    <group>
      {Array.from({ length: SEGMENT_COUNT }).map((_, i) => {
        const s = 1 - i * 0.055;
        return (
          <group
            key={i}
            ref={(el) => {
              segRefs.current[i] = el;
            }}
            scale={s}
          >
            {/* White Mechanical Shell Segment */}
            <mesh>
              <cylinderGeometry args={[0.075, 0.085, 0.14, 12]} />
              <meshStandardMaterial color="#ffffff" roughness={0.22} metalness={0.18} />
            </mesh>
            {/* Aqua LED Joint Ring */}
            <mesh position={[0, 0.075, 0]}>
              <cylinderGeometry args={[0.064, 0.064, 0.03, 12]} />
              <meshStandardMaterial
                color="#2dd4bf"
                emissive="#14b8a6"
                emissiveIntensity={1.0}
              />
            </mesh>
            {/* Dark Carbon Joint Dot */}
            <mesh position={[0, 0, 0.078]}>
              <sphereGeometry args={[0.016, 8, 8]} />
              <meshStandardMaterial color="#181c24" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function MedusaJF4Model({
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
  const pumpCoreRef = useRef<THREE.Group>(null);
  const topCapRef = useRef<THREE.Group>(null);
  const midGearRef = useRef<THREE.Mesh>(null);
  const petalsGroupRef = useRef<THREE.Group>(null);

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
      const targetRotX = 0.16 - py * 0.52 + dragOffsetRef.current.y;
      const targetRotZ = -px * 0.14;

      // Smooth cursor-following translation + 3D banking
      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        px * (isCompact ? 0.18 : 0.42),
        0.07
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        py * (isCompact ? 0.12 : 0.26) + Math.sin(t * 1.4) * 0.05,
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

    // Secondary parallax on exploded top cap & pump core
    if (topCapRef.current) {
      topCapRef.current.position.y = THREE.MathUtils.lerp(
        topCapRef.current.position.y,
        exploded ? 1.42 : 0.72,
        0.08
      );
      topCapRef.current.position.x = THREE.MathUtils.lerp(
        topCapRef.current.position.x,
        px * 0.09,
        0.08
      );
    }

    if (pumpCoreRef.current) {
      pumpCoreRef.current.position.y = THREE.MathUtils.lerp(
        pumpCoreRef.current.position.y,
        exploded ? 0.86 : 0.28,
        0.08
      );
      pumpCoreRef.current.position.x = THREE.MathUtils.lerp(
        pumpCoreRef.current.position.x,
        px * 0.05,
        0.08
      );
      pumpCoreRef.current.rotation.y += delta * (turntable ? 0.48 : 0.14);
    }

    if (midGearRef.current) {
      midGearRef.current.rotation.z -= delta * (turntable ? 0.75 : 0.22);
    }

    if (petalsGroupRef.current) {
      const targetSpread = exploded ? 1.07 : 0.88;
      const s = THREE.MathUtils.lerp(petalsGroupRef.current.scale.x, targetSpread, 0.08);
      petalsGroupRef.current.scale.set(s, 1, s);
    }
  });

  return (
    <group ref={rootRef} scale={baseScale}>
      {/* 1. TOP SILVER & CORAL CAP */}
      <group ref={topCapRef} position={[0, 1.42, 0]}>
        <mesh>
          <cylinderGeometry args={[0.18, 0.24, 0.07, 24]} />
          <meshStandardMaterial color="#f1f5f9" metalness={0.55} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.14, 0.022, 12, 32]} />
          <meshStandardMaterial color="#e94e34" emissive="#e94e34" emissiveIntensity={0.55} />
        </mesh>
      </group>

      {/* 2. EXPLODED PUMP CORE (Carbon Housing + Aqua Cooling Coils + Coral Gear) */}
      <group ref={pumpCoreRef} position={[0, 0.86, 0]}>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.28, 0.3, 0.18, 24]} />
          <meshStandardMaterial color="#181c24" metalness={0.75} roughness={0.28} />
        </mesh>

        {/* 4 Glowing Aqua Cooling Rings */}
        {[-0.04, 0.02, 0.08, 0.14].map((yPos, i) => (
          <mesh key={i} position={[0, yPos, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.31, 0.024, 10, 36]} />
            <meshStandardMaterial
              color="#4fd1c5"
              emissive="#2dd4bf"
              emissiveIntensity={1.25}
            />
          </mesh>
        ))}

        {/* Coral-Red Toothed Pump Gear */}
        <group position={[0, -0.14, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.36, 0.045, 12, 36]} />
            <meshStandardMaterial
              color={activePart === "PUMP" ? "#ff4022" : "#e94e34"}
              roughness={0.32}
              metalness={0.4}
            />
          </mesh>
          {gearTeeth.map((a, idx) => (
            <mesh
              key={idx}
              position={[Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42]}
              rotation={[0, -a, 0]}
            >
              <boxGeometry args={[0.07, 0.06, 0.06]} />
              <meshStandardMaterial color="#e94e34" roughness={0.32} metalness={0.4} />
            </mesh>
          ))}
        </group>

        {/* Turbine Fins Base */}
        <mesh position={[0, -0.26, 0]}>
          <cylinderGeometry args={[0.26, 0.18, 0.14, 16]} />
          <meshStandardMaterial color="#11151c" metalness={0.8} roughness={0.28} />
        </mesh>

        {showLabels && (
          <Html position={[0.72, 0.04, 0]} center zIndexRange={[10, 0]}>
            <div className="pointer-events-none flex items-center gap-1.5 whitespace-nowrap rounded border border-[#d6dde0] bg-white/95 px-2 py-0.5 font-mono text-[8.5px] font-bold text-[#181c24] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e94e34]" />
              <span>PUMP CORE // {selected.name.toUpperCase()}</span>
            </div>
          </Html>
        )}
      </group>

      {/* 3. CENTRAL CARBON CHASSIS RING & VERTICAL CORAL/AQUA GYRO GEAR */}
      <group position={[0, -0.15, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.88, 0.065, 16, 48]} />
          <meshStandardMaterial color="#181c24" metalness={0.8} roughness={0.26} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.76, 0.025, 12, 48]} />
          <meshStandardMaterial color="#4fd1c5" emissive="#2dd4bf" emissiveIntensity={1.25} />
        </mesh>
        <mesh position={[0, -0.04, 0]}>
          <cylinderGeometry args={[0.78, 0.55, 0.12, 32]} />
          <meshStandardMaterial color="#1e2430" metalness={0.75} roughness={0.35} />
        </mesh>

        {/* Central Vertical Coral-Red Rotor Gear */}
        <mesh ref={midGearRef} position={[0, 0.12, 0]}>
          <torusGeometry args={[0.32, 0.065, 14, 36]} />
          <meshStandardMaterial color="#e94e34" roughness={0.3} metalness={0.42} />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <torusGeometry args={[0.2, 0.024, 12, 32]} />
          <meshStandardMaterial color="#4fd1c5" emissive="#2dd4bf" emissiveIntensity={1.35} />
        </mesh>
      </group>

      {/* 4. 6 FROSTED WHITE GLASS BELL PETALS RADIATING OUTWARD */}
      <group ref={petalsGroupRef} position={[0, -0.05, 0]}>
        {PETAL_ANGLES.map((angle, idx) => (
          <group key={idx} rotation={[0, angle, 0]}>
            <mesh position={[0.92, 0.42, 0]} rotation={[0, 0, -0.45]}>
              <sphereGeometry
                args={[0.56, 20, 16, 0, Math.PI * 0.42, 0.15, Math.PI * 0.65]}
              />
              <meshPhysicalMaterial
                color="#ffffff"
                roughness={0.14}
                metalness={0.08}
                transmission={0.3}
                transparent
                opacity={0.9}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh position={[0.88, 0.02, 0]} rotation={[0, 0, 0.25]}>
              <boxGeometry args={[0.04, 0.34, 0.04]} />
              <meshStandardMaterial color="#181c24" />
            </mesh>
          </group>
        ))}

        {showLabels && (
          <Html position={[-1.15, 0.28, 0.2]} center zIndexRange={[10, 0]}>
            <div className="pointer-events-none flex items-center gap-1.5 whitespace-nowrap rounded border border-[#d6dde0] bg-white/95 px-2 py-0.5 font-mono text-[8.5px] font-bold text-[#181c24] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2dd4bf]" />
              <span>GLASS PETAL // {selected.level}%</span>
            </div>
          </Html>
        )}
      </group>

      {/* 5. 6 ARTICULATED WHITE & AQUA TENTACLES */}
      {TENTACLE_ANGLES.map((angle, idx) => (
        <ArticulatedTentacle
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
      {/* Subtle CAD Dotted Polar Ring behind Medusa */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[260px] w-[260px] sm:h-[360px] sm:w-[360px] rounded-full border border-dashed border-[#cfd8dc]" />
      </div>

      <Canvas camera={{ position: [0, 0.2, 4.9], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 6, 5]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-5, 2, -4]} intensity={1.15} color="#99f6e4" />
        <pointLight position={[0, -2, 3]} intensity={0.95} color="#2dd4bf" />
        <MedusaJF4Model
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
