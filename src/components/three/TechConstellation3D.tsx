"use client";

import { useCallback, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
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

function lerpAngle(current: number, target: number, alpha: number) {
  const twoPi = Math.PI * 2;
  const diff = ((((target - current) % twoPi) + Math.PI * 3) % twoPi) - Math.PI;
  return current + diff * alpha;
}

// 8 Flagship skills/languages mapped onto the 8 Octopus hands (indices in SKILLS)
const ARM_SKILL_INDICES = [0, 1, 4, 12, 13, 8, 15, 14];
// Remaining 8 skills/languages mapped onto the Open Brain Halo
const BRAIN_SKILL_INDICES = [2, 3, 5, 6, 7, 9, 10, 11];

// Choreography timeline durations (seconds)
const T_CLOSED_END = 1.3;        // Phase 1: Brain closed
const T_OPEN_ZOOM_END = 3.6;     // Phase 2: Brain opens & zooms in
const T_CLOSE_OUT_END = 4.9;     // Phase 3: Brain closes & zooms out
const ARM_STEP_SEC = 1.45;       // 1.45s per hand: Zoom In -> Hold -> Zoom Out
const T_HANDS_END = T_CLOSE_OUT_END + ARM_COUNT * ARM_STEP_SEC; // ~16.5s
const T_FLY_UP_END = T_HANDS_END + 1.35; // Phase 5A: Flies upwards off-screen
const T_LOOP_TOTAL = T_FLY_UP_END + 1.45; // Phase 5B: Swims back up from below -> loops

function OctopusArmWithSkill({
  angle,
  armSkill,
  isSelected,
  handZoomWeight,
  onSelect,
  onRegisterTarget,
  turntable,
  pointerRef,
  swimThrust,
}: {
  angle: number;
  armSkill: SkillNode;
  isSelected: boolean;
  handZoomWeight: React.MutableRefObject<number>;
  onSelect: (s: SkillNode) => void;
  onRegisterTarget: (name: string, obj: THREE.Object3D | null) => void;
  turntable: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  swimThrust: React.MutableRefObject<number>;
}) {
  const segRefs = useRef<(THREE.Group | null)[]>([]);
  const tipNodeRef = useRef<THREE.Group>(null);
  const baseRadius = 0.68;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const swimSpeed = turntable ? 2.5 : 1.4;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const thrust = swimThrust.current;
    const zoom = isSelected ? handZoomWeight.current : 0;
    const reachBoost = zoom * 0.18;

    const strokePhase = Math.sin(t * swimSpeed);

    for (let i = 0; i < SEGMENT_COUNT; i++) {
      const grp = segRefs.current[i];
      if (!grp) continue;
      const p = i / (SEGMENT_COUNT - 1);

      const spreadFactor = 1.38 + reachBoost - thrust * 0.55 - strokePhase * 0.14;
      const dynamicSpread = baseRadius + p * spreadFactor;
      const wave = Math.sin(t * swimSpeed - i * 0.5 + angle) * (0.065 + p * 0.11) * (1 - zoom * 0.65);
      const curlUp =
        Math.pow(Math.max(0, p - 0.58), 1.5) * 0.72 * (1 - thrust * 0.85);
      const thrustDrop =
        -0.28 -
        Math.sin(p * Math.PI * 0.72) * (0.68 + strokePhase * 0.14 + thrust * 0.75) +
        curlUp +
        wave * 0.28 +
        zoom * p * 0.44;

      const dragX = -px * p * 0.22;
      const dragY = -py * p * 0.12;

      const x = Math.cos(angle + wave * 0.24) * dynamicSpread + dragX;
      const z = Math.sin(angle + wave * 0.24) * dynamicSpread;
      const y = thrustDrop + dragY;

      grp.position.set(x, y, z);
      grp.rotation.y = -angle;
      grp.rotation.z = -0.45 - p * 0.7 + curlUp * 1.2 + wave * 0.3;

      if (i === SEGMENT_COUNT - 1 && tipNodeRef.current) {
        tipNodeRef.current.position.set(x, y - 0.14 + zoom * 0.08, z);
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
                emissiveIntensity={isSelected ? 2.6 : 1.1}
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
          scale={isSelected ? 1.85 : 1}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(armSkill);
          }}
        >
          <octahedronGeometry args={[0.095, 0]} />
          <meshStandardMaterial
            color={isSelected ? "#bef264" : armSkill.color}
            emissive={isSelected ? "#bef264" : armSkill.color}
            emissiveIntensity={isSelected ? 3.0 : 1.7}
          />
        </mesh>

        <group
          ref={(el) => {
            onRegisterTarget(armSkill.name, el);
          }}
          position={[0, isSelected ? 0.28 : -0.2, 0]}
        />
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
        speed: 0.95 + (i % 4) * 0.25,
        size: 0.03 + (i % 3) * 0.015,
      })),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime * (turntable ? 1.25 : 0.7);
    seeds.forEach((b, i) => {
      const m = bubbleRefs.current[i];
      if (!m) return;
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
  scrollProgressRef,
  focusRequestRef,
  dragOffsetRef,
  onProjectLabel,
  forceBrainOpen,
  showLabels,
  turntable,
  activePart,
  onSequenceUpdate,
}: {
  selected: SkillNode;
  onSelect: (s: SkillNode) => void;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  focusRequestRef: React.MutableRefObject<{ skillName: string; nonce: number } | null>;
  dragOffsetRef: React.MutableRefObject<{ x: number; y: number }>;
  onProjectLabel: (
    name: string,
    x: number,
    y: number,
    z: number,
    opacity: string,
    visible: boolean
  ) => void;
  forceBrainOpen: boolean;
  showLabels: boolean;
  turntable: boolean;
  activePart: string;
  onSequenceUpdate: (phase: string, nodeIdx: number | null) => void;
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

  const labelTargetsRef = useRef<Record<string, THREE.Object3D | null>>({});
  const handleRegisterTarget = useCallback((name: string, obj: THREE.Object3D | null) => {
    labelTargetsRef.current[name] = obj;
  }, []);

  const swimThrustRef = useRef(0);
  const handZoomWeightRef = useRef(0);
  const seqTimeRef = useRef(0);
  const prevScrollRef = useRef<number | null>(null);
  const prevPointerRef = useRef({ x: 0, y: 0 });
  const lastFocusNonceRef = useRef<number | null>(null);
  const lastReportedPhaseRef = useRef("");
  const lastReportedNodeRef = useRef<number | null>(null);

  const { viewport, camera, size } = useThree();
  const isCompact = viewport.width < 4.5;
  const baseScale = isCompact ? 0.65 : 0.85;

  const projVec = useMemo(() => new THREE.Vector3(), []);
  const deltaVec = useMemo(() => new THREE.Vector3(), []);
  const camDirVec = useMemo(() => new THREE.Vector3(), []);
  const camPosVec = useMemo(() => new THREE.Vector3(), []);

  const brainSkills = useMemo(() => BRAIN_SKILL_INDICES.map((i) => SKILLS[i]), []);
  const armSkills = useMemo(() => ARM_SKILL_INDICES.map((i) => SKILLS[i]), []);

  const gearTeeth = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Handle explicit skill clicks by jumping timeline directly to that arm or open brain
    const req = focusRequestRef.current;
    if (req && req.nonce !== lastFocusNonceRef.current) {
      lastFocusNonceRef.current = req.nonce;
      const skillIdx = SKILLS.findIndex((s) => s.name === req.skillName);
      const armPos = ARM_SKILL_INDICES.indexOf(skillIdx);
      if (armPos !== -1) {
        seqTimeRef.current = T_CLOSE_OUT_END + armPos * ARM_STEP_SEC + ARM_STEP_SEC * 0.42;
      } else if (BRAIN_SKILL_INDICES.includes(skillIdx)) {
        seqTimeRef.current = T_CLOSED_END + 0.7;
      }
    }

    // Drive showcase progression continuously through Scrolling + Cursor Moving + subtle ambient flow
    const currScroll = scrollProgressRef.current;
    const scrollDelta =
      prevScrollRef.current === null ? 0 : currScroll - prevScrollRef.current;
    prevScrollRef.current = currScroll;

    const pointerSpeed = Math.hypot(
      px - prevPointerRef.current.x,
      py - prevPointerRef.current.y
    );
    prevPointerRef.current.x = px;
    prevPointerRef.current.y = py;

    const scrollDrive = scrollDelta * T_LOOP_TOTAL * 1.45;
    const cursorDrive = Math.min(pointerSpeed, 0.25) * 1.25;
    const ambientDrive = delta * 0.72;

    seqTimeRef.current =
      (((seqTimeRef.current + ambientDrive + scrollDrive + cursorDrive) %
        T_LOOP_TOTAL) +
        T_LOOP_TOTAL) %
      T_LOOP_TOTAL;

    const st = seqTimeRef.current;
    let targetOpen = 0;
    let targetZoom = 1;
    let targetPosX = 0;
    let targetPosY = 0;
    let targetRotYOffset = 0;
    let phaseLabel = "PHASE 01 // BRAIN SEALED";
    let spotlightSkillIdx: number | null = null;
    let handZoom = 0;

    if (st < T_CLOSED_END) {
      // PHASE 1: Brain closed
      targetOpen = 0;
      targetZoom = 1.0;
      targetPosY = Math.sin(t * 1.8) * 0.08;
      swimThrustRef.current = 0;
      phaseLabel = "PHASE 01 // BRAIN SEALED";
      spotlightSkillIdx = null;
    } else if (st < T_OPEN_ZOOM_END) {
      // PHASE 2: Brain opens & zooms in
      targetOpen = 1;
      targetZoom = isCompact ? 1.24 : 1.36;
      targetPosY = -0.36;
      swimThrustRef.current = 0;
      phaseLabel = "PHASE 02 // BRAIN OPEN & ZOOM IN";
      spotlightSkillIdx = null;
    } else if (st < T_CLOSE_OUT_END) {
      // PHASE 3: Brain closes & zooms out
      targetOpen = 0;
      targetZoom = 1.0;
      targetPosY = 0;
      swimThrustRef.current = 0;
      phaseLabel = "PHASE 03 // BRAIN SEAL & ZOOM OUT";
      spotlightSkillIdx = null;
    } else if (st < T_HANDS_END) {
      // PHASE 4: Each of the 8 Octopus Hands zooms in -> holds -> zooms out one by one!
      const elapsedHands = st - T_CLOSE_OUT_END;
      const armIdx = Math.min(ARM_COUNT - 1, Math.floor(elapsedHands / ARM_STEP_SEC));
      const u = (elapsedHands % ARM_STEP_SEC) / ARM_STEP_SEC; // 0..1 inside this hand

      if (u < 0.32) {
        const k = u / 0.32;
        handZoom = k * k * (3 - 2 * k);
      } else if (u < 0.72) {
        handZoom = 1;
      } else {
        const k = (1 - u) / 0.28;
        handZoom = k * k * (3 - 2 * k);
      }

      const skillIndex = ARM_SKILL_INDICES[armIdx];
      spotlightSkillIdx = skillIndex;

      // Rotate around Y by (armAngle - PI/2) so (cos(armAngle), y, sin(armAngle)) faces +Z camera cleanly!
      const armAngle = ARM_ANGLES[armIdx];
      targetRotYOffset = armAngle - Math.PI * 0.5;

      targetOpen = 0;
      const zoomMax = isCompact ? 1.24 : 1.36;
      targetZoom = 1.0 + handZoom * (zoomMax - 1.0);
      targetPosY = handZoom * (isCompact ? 0.52 : 0.62);
      targetPosX = 0;
      swimThrustRef.current = 0;

      const zoomState = u < 0.68 ? "ZOOM IN" : "ZOOM OUT";
      phaseLabel = `HAND 0${armIdx + 1}/0${ARM_COUNT} · ${SKILLS[
        skillIndex
      ].name.toUpperCase()} (${zoomState})`;
    } else if (st < T_FLY_UP_END) {
      // PHASE 5A: Octopus rockets upwards off-screen!
      const p = (st - T_HANDS_END) / (T_FLY_UP_END - T_HANDS_END);
      targetOpen = 0;
      targetZoom = 1.0;
      targetPosY = Math.pow(p, 1.8) * 6.4;
      swimThrustRef.current = 1;
      phaseLabel = "PHASE 05 // SWIMMING UPWARDS";
      spotlightSkillIdx = null;
    } else {
      // PHASE 5B: Swims smoothly back up from the bottom!
      const p = (st - T_FLY_UP_END) / (T_LOOP_TOTAL - T_FLY_UP_END);
      const eased = 1 - Math.pow(1 - p, 3);
      targetOpen = 0;
      targetZoom = 1.0;
      targetPosY = -6.2 * (1 - eased);
      swimThrustRef.current = 0.75 * (1 - eased);
      phaseLabel = "PHASE 06 // RETURNING FROM DEEP";
      spotlightSkillIdx = null;
    }

    if (forceBrainOpen) {
      targetOpen = 1;
    }

    handZoomWeightRef.current = handZoom;

    if (
      lastReportedPhaseRef.current !== phaseLabel ||
      lastReportedNodeRef.current !== spotlightSkillIdx
    ) {
      lastReportedPhaseRef.current = phaseLabel;
      lastReportedNodeRef.current = spotlightSkillIdx;
      onSequenceUpdate(phaseLabel, spotlightSkillIdx);
    }

    if (rootRef.current) {
      const targetScale = baseScale * targetZoom;
      const nextScale = THREE.MathUtils.lerp(
        rootRef.current.scale.x,
        targetScale,
        0.1
      );
      rootRef.current.scale.setScalar(nextScale);

      const autoSpin = turntable && spotlightSkillIdx === null ? t * 0.2 : 0;
      const cursorInfluence = spotlightSkillIdx !== null ? 0.14 : 0.85;
      const targetRotY =
        autoSpin + targetRotYOffset + px * cursorInfluence + dragOffsetRef.current.x;
      const targetRotX =
        (spotlightSkillIdx !== null ? -0.04 : 0.14) -
        py * (spotlightSkillIdx !== null ? 0.15 : 0.4) +
        dragOffsetRef.current.y;
      const targetRotZ = -px * (spotlightSkillIdx !== null ? 0.04 : 0.1);

      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        targetPosX + px * (spotlightSkillIdx !== null ? 0.05 : isCompact ? 0.12 : 0.26),
        0.1
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        py * (spotlightSkillIdx !== null ? 0.04 : isCompact ? 0.08 : 0.16) + targetPosY,
        0.12
      );

      rootRef.current.rotation.y = lerpAngle(
        rootRef.current.rotation.y,
        targetRotY,
        0.12
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        THREE.MathUtils.clamp(targetRotX, -0.65, 0.75),
        0.09
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetRotZ,
        0.08
      );
    }

    // Robotic Skull Halves Hinge Open & Closed Smoothly
    if (leftDomeRef.current && rightDomeRef.current) {
      const openAngle = targetOpen * 0.62;
      const openSlide = targetOpen * 0.44;
      const openLift = targetOpen * 0.14;

      leftDomeRef.current.rotation.z = THREE.MathUtils.lerp(
        leftDomeRef.current.rotation.z,
        openAngle,
        0.1
      );
      leftDomeRef.current.position.x = THREE.MathUtils.lerp(
        leftDomeRef.current.position.x,
        -openSlide,
        0.1
      );
      leftDomeRef.current.position.y = THREE.MathUtils.lerp(
        leftDomeRef.current.position.y,
        openLift,
        0.1
      );

      rightDomeRef.current.rotation.z = THREE.MathUtils.lerp(
        rightDomeRef.current.rotation.z,
        -openAngle,
        0.1
      );
      rightDomeRef.current.position.x = THREE.MathUtils.lerp(
        rightDomeRef.current.position.x,
        openSlide,
        0.1
      );
      rightDomeRef.current.position.y = THREE.MathUtils.lerp(
        rightDomeRef.current.position.y,
        openLift,
        0.1
      );
    }

    if (brainGroupRef.current) {
      const brainRiseY = 0.52 + targetOpen * 0.84;
      const brainScale = 0.32 + targetOpen * 0.82;
      brainGroupRef.current.position.y = THREE.MathUtils.lerp(
        brainGroupRef.current.position.y,
        brainRiseY,
        0.1
      );
      const nextBrainScale = THREE.MathUtils.lerp(
        brainGroupRef.current.scale.x,
        brainScale,
        0.1
      );
      brainGroupRef.current.scale.setScalar(nextBrainScale);
    }

    if (brainInnerRef.current) {
      brainInnerRef.current.rotation.y += delta * 1.1;
      brainInnerRef.current.rotation.x += delta * 0.65;
    }

    if (brainRingRef.current) {
      brainRingRef.current.rotation.z -= delta * 0.9;
      brainRingRef.current.rotation.x += delta * 0.45;
    }

    if (brainHaloNodesRef.current) {
      const haloSpread = 0.25 + targetOpen * 0.85;
      const hs = THREE.MathUtils.lerp(
        brainHaloNodesRef.current.scale.x,
        haloSpread,
        0.1
      );
      brainHaloNodesRef.current.scale.setScalar(hs);
    }

    if (collarGearRef.current) {
      collarGearRef.current.rotation.z -= delta * (turntable ? 0.75 : 0.22);
    }

    // Project 3D node anchors onto standard DOM pill overlay (zero Drei <Html> root unmounts)
    if (rootRef.current) {
      rootRef.current.updateMatrixWorld(true);
    }
    camera.getWorldDirection(camDirVec);
    camPosVec.setFromMatrixPosition(camera.matrixWorld);
    const haloScale = brainHaloNodesRef.current ? brainHaloNodesRef.current.scale.x : 1;
    const brainHaloOpacity = THREE.MathUtils.clamp((haloScale - 0.35) / 0.45, 0.32, 1);

    for (let i = 0; i < SKILLS.length; i++) {
      const skill = SKILLS[i];
      const obj = labelTargetsRef.current[skill.name];

      if (!obj || !showLabels) {
        onProjectLabel(skill.name, 0, 0, 1, "0", false);
        continue;
      }

      projVec.setFromMatrixPosition(obj.matrixWorld);
      const isBehind = deltaVec.copy(projVec).sub(camPosVec).angleTo(camDirVec) > Math.PI / 2;
      if (isBehind) {
        onProjectLabel(skill.name, 0, 0, 1, "0", false);
        continue;
      }

      projVec.project(camera);
      const x = (projVec.x * 0.5 + 0.5) * size.width;
      const y = (-projVec.y * 0.5 + 0.5) * size.height;
      const depthZ = Math.round((1 - projVec.z) * 40);
      const isSel = skill.name === selected.name;
      const isBrainNode = BRAIN_SKILL_INDICES.includes(i);
      const opacity = isSel ? "1" : isBrainNode ? brainHaloOpacity.toFixed(2) : "1";
      const z = isSel ? 60 : Math.max(1, Math.min(45, depthZ));

      onProjectLabel(skill.name, x, y, z, opacity, true);
    }
  });

  return (
    <group ref={rootRef} scale={baseScale}>
      {/* 1. ROBOTIC OCTOPUS HEAD BASE + SPLIT-OPEN SKULL SHELLS */}
      <group ref={headBaseRef} position={[0, 0.56, 0]}>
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
            <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.42} />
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
            <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.42} />
          </mesh>
        </group>
      </group>

      {/* 2. AUTOMATICALLY RISING 3D NEURAL BRAIN + 8 BRAIN HALO NODES */}
      <group ref={brainGroupRef} position={[0, 0.52, 0]}>
        <mesh position={[-0.14, 0, 0]} scale={[0.88, 0.82, 1.1]}>
          <icosahedronGeometry args={[0.26, 2]} />
          <meshStandardMaterial
            color={selected.color}
            emissive="#a855f7"
            emissiveIntensity={1.35}
            wireframe
          />
        </mesh>
        <mesh position={[0.14, 0, 0]} scale={[0.88, 0.82, 1.1]}>
          <icosahedronGeometry args={[0.26, 2]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.35}
            wireframe
          />
        </mesh>

        <mesh ref={brainInnerRef}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color="#bef264"
            emissive="#bef264"
            emissiveIntensity={2.5}
          />
        </mesh>

        <mesh ref={brainRingRef} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[0.46, 0.018, 10, 40]} />
          <meshStandardMaterial
            color="#ff2a5f"
            emissive="#ff2a5f"
            emissiveIntensity={1.7}
          />
        </mesh>

        <group ref={brainHaloNodesRef}>
          {brainSkills.map((skill, idx) => {
            const a = (idx / brainSkills.length) * Math.PI * 2;
            const r = 1.48;
            const yOffset = idx % 2 === 0 ? 0.3 : -0.14;
            const pos: [number, number, number] = [Math.cos(a) * r, yOffset, Math.sin(a) * r];
            const isSel = skill.name === selected.name;

            return (
              <group key={skill.name} position={pos}>
                <mesh
                  scale={isSel ? 1.5 : 1}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(skill);
                  }}
                >
                  <octahedronGeometry args={[0.085, 0]} />
                  <meshStandardMaterial
                    color={isSel ? "#bef264" : skill.color}
                    emissive={isSel ? "#bef264" : skill.color}
                    emissiveIntensity={isSel ? 2.6 : 1.6}
                  />
                </mesh>

                <group
                  ref={(el) => {
                    handleRegisterTarget(skill.name, el);
                  }}
                  position={[0, 0.22, 0]}
                />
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

      {/* 4. 8 SWIMMING ROBOTIC ARMS WITH INDIVIDUAL HAND ZOOM-IN / ZOOM-OUT */}
      {ARM_ANGLES.map((angle, idx) => {
        const armSkill = armSkills[idx] ?? SKILLS[idx % SKILLS.length];
        const isSel = armSkill.name === selected.name;
        return (
          <OctopusArmWithSkill
            key={idx}
            angle={angle}
            armSkill={armSkill}
            isSelected={isSel}
            handZoomWeight={handZoomWeightRef}
            onSelect={onSelect}
            onRegisterTarget={handleRegisterTarget}
            turntable={turntable}
            pointerRef={pointerRef}
            swimThrust={swimThrustRef}
          />
        );
      })}

      {/* 5. RISING UPWARD SWIM PROPULSION BUBBLES */}
      <PropulsionBubbles turntable={turntable} />
    </group>
  );
}

export default function TechConstellation3D({
  selectedSkill,
  onSelectSkill,
  forceBrainOpen,
  showLabels,
  turntable,
  activePart,
  pointerRef,
  scrollProgressRef,
  focusRequestRef,
  onSequenceUpdate,
}: {
  selectedSkill: SkillNode;
  onSelectSkill: (s: SkillNode) => void;
  forceBrainOpen: boolean;
  showLabels: boolean;
  turntable: boolean;
  activePart: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  focusRequestRef: React.MutableRefObject<{ skillName: string; nonce: number } | null>;
  onSequenceUpdate: (phase: string, nodeIdx: number | null) => void;
}) {
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const lastDragRef = useRef<{ x: number; y: number } | null>(null);
  const labelDomRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleProjectLabel = useCallback(
    (
      name: string,
      x: number,
      y: number,
      z: number,
      opacity: string,
      visible: boolean
    ) => {
      const btn = labelDomRefs.current[name];
      if (!btn) return;
      if (!visible) {
        btn.style.opacity = "0";
        btn.style.pointerEvents = "none";
        return;
      }
      btn.style.opacity = opacity;
      btn.style.pointerEvents = "auto";
      btn.style.zIndex = String(z);
      btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    },
    []
  );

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
          scrollProgressRef={scrollProgressRef}
          focusRequestRef={focusRequestRef}
          dragOffsetRef={dragOffsetRef}
          onProjectLabel={handleProjectLabel}
          forceBrainOpen={forceBrainOpen}
          showLabels={showLabels}
          turntable={turntable}
          activePart={activePart}
          onSequenceUpdate={onSequenceUpdate}
        />
      </Canvas>

      {/* React-native 3D-projected node badges (replaces Drei Html to avoid React 19 unmount races) */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {SKILLS.map((skill, idx) => {
          const isSel = skill.name === selectedSkill.name;
          const isBrain = BRAIN_SKILL_INDICES.includes(idx);
          return (
            <button
              key={skill.name}
              ref={(el) => {
                labelDomRefs.current[skill.name] = el;
              }}
              type="button"
              onClick={() => onSelectSkill(skill)}
              style={{ position: "absolute", top: 0, left: 0, opacity: 0 }}
              className={`cursor-pointer whitespace-nowrap rounded-full border font-mono font-bold backdrop-blur-md transition-colors duration-200 ${
                isSel
                  ? "border-[#bef264] bg-[#070912]/95 px-3 py-1 text-[10px] sm:text-xs text-white shadow-[0_0_24px_rgba(190,242,100,0.65)] ring-1 ring-[#bef264]/40"
                  : isBrain
                  ? "border-[#a855f7]/50 bg-[#080914]/90 px-2 py-0.5 text-[8.5px] sm:text-[9.5px] text-[#e0f2fe] hover:border-[#bef264] hover:text-white"
                  : "border-white/20 bg-[#070812]/85 px-2 py-0.5 text-[8.5px] sm:text-[9.5px] text-slate-200 hover:border-[#22d3ee] hover:text-white"
              }`}
            >
              {isSel ? (
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#bef264]" />
                  <span>{skill.name}</span>
                  <span className="rounded bg-[#bef264] px-1.5 py-[1px] text-[9px] text-black">
                    {skill.level}%
                  </span>
                </span>
              ) : (
                getShortLabel(skill.name)
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
