"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { SKILLS, SkillNode } from "@/data/portfolio";

const ARM_COUNT = 8;
const ARM_ANGLES = Array.from({ length: ARM_COUNT }, (_, i) => (i / ARM_COUNT) * Math.PI * 2);
const SEGMENT_COUNT = 10;

const SHORT_LABELS: Record<string, string> = {
  "React / RN": "React",
  "Three.js / R3F": "Three.js",
  "Tailwind + Motion": "Tailwind",
  "Express + Socket.IO": "Socket.IO",
  "AI APIs & Agents": "AI Agents",
  "MySQL / Postgres": "SQL",
  "Docker & Redis": "Docker",
  "AWS & Cloudflare": "AWS",
  TypeScript: "TypeScript",
  "JavaScript (ES6+)": "JS ES6+",
  "C / C++": "C / C++",
};

function getShortLabel(name: string) {
  return SHORT_LABELS[name] ?? name;
}

function OctopusArmWithSkill({
  angle,
  armSkill,
  isSelected,
  onSelect,
  showLabels,
  exploded,
  turntable,
  pointerRef,
}: {
  angle: number;
  armSkill: SkillNode;
  isSelected: boolean;
  onSelect: (s: SkillNode) => void;
  showLabels: boolean;
  exploded: boolean;
  turntable: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const segRefs = useRef<(THREE.Group | null)[]>([]);
  const tipNodeRef = useRef<THREE.Group>(null);
  const baseRadius = 0.68;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const swimSpeed = turntable ? 2.6 : 1.4;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Rhythmic octopus propulsion stroke: arms contract & sweep down to push upward
    const strokePhase = Math.sin(t * swimSpeed);

    for (let i = 0; i < SEGMENT_COUNT; i++) {
      const grp = segRefs.current[i];
      if (!grp) continue;
      const p = i / (SEGMENT_COUNT - 1);

      const dynamicSpread =
        baseRadius + p * (exploded ? 1.55 : 1.32) - strokePhase * p * 0.22;
      const wave = Math.sin(t * swimSpeed - i * 0.5 + angle) * (0.08 + p * 0.14);
      const curlUp = Math.pow(Math.max(0, p - 0.58), 1.5) * 0.72;
      const thrustDrop =
        -0.28 -
        Math.sin(p * Math.PI * 0.72) * (0.75 + strokePhase * 0.18) +
        curlUp +
        wave * 0.32;

      const dragX = -px * p * 0.28;
      const dragY = -py * p * 0.16;

      const x = Math.cos(angle + wave * 0.28) * dynamicSpread + dragX;
      const z = Math.sin(angle + wave * 0.28) * dynamicSpread;
      const y = thrustDrop + dragY + (exploded ? -0.1 : 0);

      grp.position.set(x, y, z);
      grp.rotation.y = -angle;
      grp.rotation.z = -0.45 - p * 0.7 + curlUp * 1.2 + wave * 0.35;

      // Anchor skill telemetry node near the tentacle tip
      if (i === SEGMENT_COUNT - 1 && tipNodeRef.current) {
        tipNodeRef.current.position.set(x, y - 0.18, z);
      }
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
            <mesh>
              <cylinderGeometry args={[0.086, 0.1, 0.15, 12]} />
              <meshStandardMaterial
                color="#141626"
                metalness={0.8}
                roughness={0.26}
              />
            </mesh>
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.072, 0.072, 0.028, 12]} />
              <meshStandardMaterial
                color={isSelected || isTip ? "#bef264" : "#22d3ee"}
                emissive={isSelected || isTip ? "#bef264" : "#22d3ee"}
                emissiveIntensity={isSelected ? 2.4 : 1.15}
              />
            </mesh>
            {i < SEGMENT_COUNT - 1 && (
              <mesh position={[0.076, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.026, 0.034, 0.024, 10]} />
                <meshStandardMaterial
                  color="#bef264"
                  emissive="#bef264"
                  emissiveIntensity={1.2}
                />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Arm-Tip Skill / Language Telemetry Node */}
      <group ref={tipNodeRef}>
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            onSelect(armSkill);
          }}
        >
          <octahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial
            color={isSelected ? "#bef264" : armSkill.color}
            emissive={isSelected ? "#bef264" : armSkill.color}
            emissiveIntensity={1.8}
          />
        </mesh>

        {showLabels && (
          <Html center position={[0, -0.2, 0]} zIndexRange={[10, 0]}>
            <button
              type="button"
              onClick={() => onSelect(armSkill)}
              className={`cursor-pointer whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[8.5px] sm:text-[9.5px] font-bold backdrop-blur transition-all ${
                isSelected
                  ? "scale-110 border-[#bef264] bg-[#bef264] text-black shadow-[0_0_16px_rgba(190,242,100,0.75)]"
                  : "border-white/20 bg-[#070812]/85 text-slate-200 hover:border-[#22d3ee] hover:text-white"
              }`}
            >
              {getShortLabel(armSkill.name)}
            </button>
          </Html>
        )}
      </group>
    </group>
  );
}

function PropulsionBubbles({ turntable }: { turntable: boolean }) {
  const bubbleRefs = useRef<(THREE.Mesh | null)[]>([]);
  const seeds = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        x: Math.sin(i * 4.2) * 0.65,
        z: Math.cos(i * 3.7) * 0.65,
        offset: (i / 14) * 3.0,
        speed: 0.9 + (i % 4) * 0.25,
        size: 0.03 + (i % 3) * 0.015,
      })),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime * (turntable ? 1.2 : 0.7);
    seeds.forEach((b, i) => {
      const m = bubbleRefs.current[i];
      if (!m) return;
      // Streams downward under the swimming octopus to give constant upward motion feel
      const cycle = ((t * b.speed + b.offset) % 3.2) / 3.2;
      m.position.y = -0.3 - cycle * 2.5;
      m.position.x = b.x + Math.sin(t * 2 + i) * 0.08;
      m.position.z = b.z + Math.cos(t * 1.7 + i) * 0.08;
      const fadeScale = (1 - cycle) * 1.1;
      m.scale.setScalar(Math.max(0.05, fadeScale));
    });
  });

  return (
    <group>
      {seeds.map((b, i) => (
        <mesh
          key={i}
          ref={(el) => {
            bubbleRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[b.size, 8, 8]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function CyberOctopusModel({
  selected,
  onSelect,
  pointerRef,
  dragOffsetRef,
  scrollProgressRef,
  exploded,
  showLabels,
  turntable,
  activePart,
}: {
  selected: SkillNode;
  onSelect: (s: SkillNode) => void;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  dragOffsetRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  exploded: boolean;
  showLabels: boolean;
  turntable: boolean;
  activePart: string;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const headBaseRef = useRef<THREE.Group>(null);
  const leftDomeRef = useRef<THREE.Group>(null);
  const rightDomeRef = useRef<THREE.Group>(null);
  const brainGroupRef = useRef<THREE.Group>(null);
  const brainInnerRef = useRef<THREE.Mesh>(null);
  const brainRingRef = useRef<THREE.Mesh>(null);
  const brainHaloNodesRef = useRef<THREE.Group>(null);
  const collarGearRef = useRef<THREE.Mesh>(null);

  const { viewport } = useThree();
  const isCompact = viewport.width < 4.5;
  const baseScale = isCompact ? 0.66 : 0.86;

  // Split 16 skills cleanly: 8 bloom out of the open Brain Halo, 8 ride on the 8 Octopus Arms
  const brainSkills = useMemo(() => SKILLS.slice(0, 8), []);
  const armSkills = useMemo(() => SKILLS.slice(8, 16), []);

  const gearTeeth = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const swimSpeed = turntable ? 2.6 : 1.4;

    // Combine scroll progress + cursor proximity + exploded toggle for brain opening (0 -> 1)
    const cursorMagnitude = Math.min(1, Math.hypot(px, py) * 1.15);
    const scrollOpen = THREE.MathUtils.clamp(scrollProgressRef.current * 1.35, 0, 1);
    const targetOpen = exploded
      ? Math.max(0.55, Math.min(1, scrollOpen * 0.65 + cursorMagnitude * 0.6 + 0.25))
      : Math.min(1, scrollOpen * 0.45 + cursorMagnitude * 0.5);

    if (rootRef.current) {
      // Automatic upward swimming surge cycle like a deep-sea robotics video
      const swimSurge = Math.sin(t * swimSpeed - 0.8) * 0.24 + ((t * 0.18) % 0.35) * 0.2;
      const autoRot = turntable ? t * 0.22 : 0;
      const targetRotY = autoRot + px * 1.1 + dragOffsetRef.current.x;
      const targetRotX = 0.12 - py * 0.48 + dragOffsetRef.current.y;
      const targetRotZ = -px * 0.14;

      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        px * (isCompact ? 0.16 : 0.38),
        0.07
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        py * (isCompact ? 0.12 : 0.22) + swimSurge - 0.05,
        0.08
      );

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.075
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        THREE.MathUtils.clamp(targetRotX, -0.65, 0.75),
        0.075
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetRotZ,
        0.07
      );
    }

    // Robotic Skull Left & Right Armour Halves Hinge Open Automatically!
    if (leftDomeRef.current && rightDomeRef.current) {
      const openAngle = targetOpen * 0.58;
      const openSlide = targetOpen * 0.42;
      const openLift = targetOpen * 0.14;

      leftDomeRef.current.rotation.z = THREE.MathUtils.lerp(
        leftDomeRef.current.rotation.z,
        openAngle,
        0.08
      );
      leftDomeRef.current.position.x = THREE.MathUtils.lerp(
        leftDomeRef.current.position.x,
        -openSlide,
        0.08
      );
      leftDomeRef.current.position.y = THREE.MathUtils.lerp(
        leftDomeRef.current.position.y,
        openLift,
        0.08
      );

      rightDomeRef.current.rotation.z = THREE.MathUtils.lerp(
        rightDomeRef.current.rotation.z,
        -openAngle,
        0.08
      );
      rightDomeRef.current.position.x = THREE.MathUtils.lerp(
        rightDomeRef.current.position.x,
        openSlide,
        0.08
      );
      rightDomeRef.current.position.y = THREE.MathUtils.lerp(
        rightDomeRef.current.position.y,
        openLift,
        0.08
      );
    }

    // Neural Brain rises out of the open Octopus Head!
    if (brainGroupRef.current) {
      const brainRiseY = 0.72 + targetOpen * 0.68;
      const brainScale = 0.68 + targetOpen * 0.44;
      brainGroupRef.current.position.y = THREE.MathUtils.lerp(
        brainGroupRef.current.position.y,
        brainRiseY,
        0.08
      );
      const nextScale = THREE.MathUtils.lerp(
        brainGroupRef.current.scale.x,
        brainScale,
        0.08
      );
      brainGroupRef.current.scale.setScalar(nextScale);
    }

    if (brainInnerRef.current) {
      brainInnerRef.current.rotation.y += delta * 0.9;
      brainInnerRef.current.rotation.x += delta * 0.55;
    }

    if (brainRingRef.current) {
      brainRingRef.current.rotation.z -= delta * 0.8;
      brainRingRef.current.rotation.x += delta * 0.4;
    }

    // 8 Brain Halo Skill Nodes expand outward from inside the open brain
    if (brainHaloNodesRef.current) {
      brainHaloNodesRef.current.rotation.y += delta * 0.22;
      const haloSpread = 0.45 + targetOpen * 0.65;
      const hs = THREE.MathUtils.lerp(
        brainHaloNodesRef.current.scale.x,
        haloSpread,
        0.08
      );
      brainHaloNodesRef.current.scale.setScalar(hs);
    }

    if (collarGearRef.current) {
      collarGearRef.current.rotation.z -= delta * (turntable ? 0.75 : 0.22);
    }
  });

  return (
    <group ref={rootRef} scale={baseScale}>
      {/* 1. ROBOTIC OCTOPUS HEAD BASE + SPLIT-OPEN SKULL SHELLS */}
      <group ref={headBaseRef} position={[0, 0.56, 0]}>
        {/* Lower Faceplate & Expressive Cyber Eyes */}
        <mesh position={[0, -0.05, 0]} scale={[0.78, 0.52, 0.82]}>
          <sphereGeometry args={[0.78, 28, 16, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58]} />
          <meshStandardMaterial color="#141626" metalness={0.82} roughness={0.26} />
        </mesh>

        {/* Left & Right Cyber Octopus Eyes */}
        {[-0.38, 0.38].map((eyeX, idx) => (
          <group key={idx} position={[eyeX, -0.18, 0.52]} rotation={[0, eyeX * 0.45, 0]}>
            <mesh>
              <cylinderGeometry args={[0.16, 0.18, 0.08, 20]} />
              <meshStandardMaterial color="#090a14" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.115, 0.115, 0.03, 20]} />
              <meshStandardMaterial
                color={activePart === "CORE" ? "#ff2a5f" : "#bef264"}
                emissive={activePart === "CORE" ? "#ff2a5f" : "#bef264"}
                emissiveIntensity={2.1}
              />
            </mesh>
            <mesh position={[0, 0, 0.062]}>
              <boxGeometry args={[0.12, 0.032, 0.02]} />
              <meshStandardMaterial color="#06060b" />
            </mesh>
          </group>
        ))}

        {/* LEFT HINGED ROBOTIC SKULL SHELL HALF */}
        <group ref={leftDomeRef}>
          <mesh scale={[0.78, 0.98, 0.84]} rotation={[-0.12, 0, 0]}>
            <sphereGeometry
              args={[0.8, 24, 20, Math.PI * 0.5, Math.PI, 0, Math.PI * 0.54]}
            />
            <meshStandardMaterial
              color="#191b30"
              metalness={0.8}
              roughness={0.24}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh scale={[0.81, 1.01, 0.87]} rotation={[-0.12, 0, 0]}>
            <sphereGeometry
              args={[0.8, 12, 10, Math.PI * 0.5, Math.PI, 0, Math.PI * 0.54]}
            />
            <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.4} />
          </mesh>
        </group>

        {/* RIGHT HINGED ROBOTIC SKULL SHELL HALF */}
        <group ref={rightDomeRef}>
          <mesh scale={[0.78, 0.98, 0.84]} rotation={[-0.12, 0, 0]}>
            <sphereGeometry
              args={[0.8, 24, 20, -Math.PI * 0.5, Math.PI, 0, Math.PI * 0.54]}
            />
            <meshStandardMaterial
              color="#191b30"
              metalness={0.8}
              roughness={0.24}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh scale={[0.81, 1.01, 0.87]} rotation={[-0.12, 0, 0]}>
            <sphereGeometry
              args={[0.8, 12, 10, -Math.PI * 0.5, Math.PI, 0, Math.PI * 0.54]}
            />
            <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.4} />
          </mesh>
        </group>
      </group>

      {/* 2. AUTOMATICALLY RISING 3D NEURAL BRAIN + 8 SKILL/LANGUAGE HALO NODES */}
      <group ref={brainGroupRef} position={[0, 1.25, 0]}>
        {/* Twin Glowing Cerebral Brain Hemispheres */}
        <mesh position={[-0.14, 0, 0]} scale={[0.88, 0.82, 1.1]}>
          <icosahedronGeometry args={[0.26, 2]} />
          <meshStandardMaterial
            color={selected.color}
            emissive="#a855f7"
            emissiveIntensity={1.25}
            wireframe
          />
        </mesh>
        <mesh position={[0.14, 0, 0]} scale={[0.88, 0.82, 1.1]}>
          <icosahedronGeometry args={[0.26, 2]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.25}
            wireframe
          />
        </mesh>

        {/* Central Synaptic Core */}
        <mesh ref={brainInnerRef}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color="#bef264"
            emissive="#bef264"
            emissiveIntensity={2.3}
          />
        </mesh>

        {/* Orbiting Neural Gyro Ring */}
        <mesh ref={brainRingRef} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[0.46, 0.018, 10, 40]} />
          <meshStandardMaterial
            color="#ff2a5f"
            emissive="#ff2a5f"
            emissiveIntensity={1.6}
          />
        </mesh>

        {/* 8 Skill & Language Nodes blooming from the Open Brain */}
        <group ref={brainHaloNodesRef}>
          {brainSkills.map((skill, idx) => {
            const a = (idx / brainSkills.length) * Math.PI * 2;
            const r = 1.48;
            const yOffset = (idx % 2 === 0 ? 0.32 : -0.14);
            const pos: [number, number, number] = [Math.cos(a) * r, yOffset, Math.sin(a) * r];
            const isSel = skill.name === selected.name;

            return (
              <group key={skill.name} position={pos}>
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(skill);
                  }}
                >
                  <octahedronGeometry args={[0.085, 0]} />
                  <meshStandardMaterial
                    color={isSel ? "#bef264" : skill.color}
                    emissive={isSel ? "#bef264" : skill.color}
                    emissiveIntensity={1.8}
                  />
                </mesh>

                {showLabels && (
                  <Html center position={[0, 0.2, 0]} zIndexRange={[10, 0]}>
                    <button
                      type="button"
                      onClick={() => onSelect(skill)}
                      className={`cursor-pointer whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[8.5px] sm:text-[9.5px] font-bold backdrop-blur transition-all ${
                        isSel
                          ? "scale-110 border-[#bef264] bg-[#bef264] text-black shadow-[0_0_16px_rgba(190,242,100,0.75)]"
                          : "border-[#a855f7]/50 bg-[#080914]/90 text-[#e0f2fe] hover:border-[#bef264] hover:text-white"
                      }`}
                    >
                      {getShortLabel(skill.name)}
                    </button>
                  </Html>
                )}
              </group>
            );
          })}
        </group>
      </group>

      {/* 3. CENTRAL CARBON CHASSIS & CRIMSON PROPULSION GEAR COLLAR */}
      <group position={[0, -0.16, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72, 0.06, 14, 48]} />
          <meshStandardMaterial color="#10121f" metalness={0.82} roughness={0.26} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.6, 0.022, 12, 48]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.5} />
        </mesh>

        <group position={[0, 0.04, 0]}>
          <mesh ref={collarGearRef} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.4, 0.04, 12, 36]} />
            <meshStandardMaterial
              color="#ff2a5f"
              emissive="#ff2a5f"
              emissiveIntensity={0.75}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
          {gearTeeth.map((a, idx) => (
            <mesh
              key={idx}
              position={[Math.cos(a) * 0.46, 0, Math.sin(a) * 0.46]}
              rotation={[0, -a, 0]}
            >
              <boxGeometry args={[0.06, 0.05, 0.05]} />
              <meshStandardMaterial color="#ff2a5f" emissive="#ff2a5f" emissiveIntensity={0.65} />
            </mesh>
          ))}
        </group>
      </group>

      {/* 4. 8 SWIMMING ROBOTIC ARMS WITH REMAINING 8 SKILL & LANGUAGE NODES */}
      {ARM_ANGLES.map((angle, idx) => (
        <OctopusArmWithSkill
          key={idx}
          angle={angle}
          armSkill={armSkills[idx] ?? SKILLS[idx % SKILLS.length]}
          isSelected={(armSkills[idx] ?? SKILLS[idx]).name === selected.name}
          onSelect={onSelect}
          showLabels={showLabels}
          exploded={exploded}
          turntable={turntable}
          pointerRef={pointerRef}
        />
      ))}

      {/* 5. RISING UPWARD SWIM PROPULSION BUBBLES */}
      <PropulsionBubbles turntable={turntable} />
    </group>
  );
}

export default function TechConstellation3D({
  selectedSkill,
  onSelectSkill,
  exploded,
  showLabels,
  turntable,
  activePart,
  pointerRef,
  scrollProgressRef,
}: {
  selectedSkill: SkillNode;
  onSelectSkill: (s: SkillNode) => void;
  exploded: boolean;
  showLabels: boolean;
  turntable: boolean;
  activePart: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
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
      className="relative h-[360px] sm:h-[440px] lg:h-[500px] w-full overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
    >
      {/* Subtle Cyber Polar Ring behind Swimming Octopus */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[260px] w-[260px] sm:h-[360px] sm:w-[360px] rounded-full border border-dashed border-[#a855f7]/30" />
      </div>

      <Canvas camera={{ position: [0, 0.25, 5.25], fov: 44 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 6, 5]} intensity={2.0} color="#e2e8f0" />
        <pointLight position={[-4, 2, 4]} intensity={1.8} color="#22d3ee" />
        <pointLight position={[4, -2, 3]} intensity={1.8} color="#a855f7" />
        <pointLight position={[0, -3, 2]} intensity={1.4} color="#bef264" />
        <Sparkles count={48} scale={8.5} size={1.8} speed={0.55} color="#22d3ee" />
        <CyberOctopusModel
          selected={selectedSkill}
          onSelect={onSelectSkill}
          pointerRef={pointerRef}
          dragOffsetRef={dragOffsetRef}
          scrollProgressRef={scrollProgressRef}
          exploded={exploded}
          showLabels={showLabels}
          turntable={turntable}
          activePart={activePart}
        />
      </Canvas>
    </div>
  );
}
