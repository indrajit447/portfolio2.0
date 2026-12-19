"use client";

import { useEffect, useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function SpatialCore({
  overdrive,
  pointerRef,
}: {
  overdrive: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const satOrbitRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);

  const { viewport } = useThree();
  const isCompact = viewport.width < 7;
  const corePos: [number, number, number] = isCompact
    ? [0, 0.85, -2.5]
    : [1.55, 0.15, -1.4];
  const coreScale = isCompact ? 0.62 : 1;

  useFrame((state, delta) => {
    const speed = overdrive ? 1.9 : 0.85;
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        pointerRef.current.x * (isCompact ? 0.25 : 0.75),
        0.06
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        pointerRef.current.y * (isCompact ? 0.2 : 0.45),
        0.06
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerRef.current.x * 0.65 + Math.sin(t * 0.35) * 0.08,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointerRef.current.y * 0.38 + Math.cos(t * 0.3) * 0.05,
        0.06
      );
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.32 * speed;
      ring1Ref.current.rotation.x += delta * 0.15 * speed;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.36 * speed;
      ring2Ref.current.rotation.z -= delta * 0.18 * speed;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x -= delta * 0.28 * speed;
      ring3Ref.current.rotation.y += delta * 0.22 * speed;
    }
    if (satOrbitRef.current) {
      satOrbitRef.current.rotation.z += delta * 0.55 * speed;
      satOrbitRef.current.rotation.y += delta * 0.3 * speed;
    }
    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.24 * speed;
      knotRef.current.rotation.y += delta * 0.42 * speed;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Distorted Cyber Core */}
      <Float speed={2.4} rotationIntensity={0.7} floatIntensity={1.0}>
        <mesh
          ref={knotRef}
          position={corePos}
          scale={(overdrive ? 1.15 : 1) * coreScale}
        >
          <icosahedronGeometry args={[1.35, 1]} />
          <MeshDistortMaterial
            color={overdrive ? "#bef264" : "#a855f7"}
            emissive={overdrive ? "#65a30d" : "#4c1d95"}
            emissiveIntensity={overdrive ? 1.0 : 0.6}
            roughness={0.18}
            metalness={0.85}
            distort={0.36}
            speed={2.8}
            wireframe
          />
        </mesh>
      </Float>

      {/* Outer Orbital Neon Ring 1 */}
      <mesh ref={ring1Ref} position={corePos} scale={coreScale} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.022, 16, 100]} />
        <meshStandardMaterial
          color="#ff2a5f"
          emissive="#ff2a5f"
          emissiveIntensity={isCompact ? 0.95 : 1.7}
          transparent
          opacity={isCompact ? 0.5 : 0.9}
        />
      </mesh>

      {/* Outer Orbital Neon Ring 2 */}
      <mesh ref={ring2Ref} position={corePos} scale={coreScale} rotation={[-Math.PI / 4, 0.5, 0]}>
        <torusGeometry args={[2.85, 0.016, 16, 100]} />
        <meshStandardMaterial
          color={overdrive ? "#bef264" : "#22d3ee"}
          emissive={overdrive ? "#bef264" : "#22d3ee"}
          emissiveIntensity={isCompact ? 0.85 : 1.5}
          transparent
          opacity={isCompact ? 0.45 : 0.85}
        />
      </mesh>

      {/* 3rd Lime Gyro Ring */}
      <mesh ref={ring3Ref} position={corePos} scale={coreScale} rotation={[0.5, -0.7, 0]}>
        <torusGeometry args={[1.9, 0.014, 16, 90]} />
        <meshStandardMaterial
          color="#bef264"
          emissive="#bef264"
          emissiveIntensity={1.4}
          transparent
          opacity={isCompact ? 0.35 : 0.65}
        />
      </mesh>

      {/* Orbiting Glowing Energy Satellites */}
      <group ref={satOrbitRef} position={corePos} scale={coreScale}>
        <mesh position={[2.35, 0, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#bef264" emissive="#bef264" emissiveIntensity={2.5} />
        </mesh>
        <mesh position={[-2.0, 1.4, 0.6]}>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.5} />
        </mesh>
        <mesh position={[0, -2.35, 0.4]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color="#ff2a5f" emissive="#ff2a5f" emissiveIntensity={2.5} />
        </mesh>
      </group>

      {/* Floating Satellite Polyhedra */}
      <Float speed={2.0} rotationIntensity={1.3} floatIntensity={1.5}>
        <mesh position={[-3.4, 1.5, -2.5]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#bef264"
            emissive="#bef264"
            emissiveIntensity={0.85}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={2.6} rotationIntensity={1.5} floatIntensity={1.2}>
        <mesh position={[-2.6, -1.6, -1.8]}>
          <tetrahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.95}
            wireframe
          />
        </mesh>
      </Float>

      {/* Subtle Synthwave Cyber Horizon Grid */}
      <mesh position={[0, -3.4, -4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[28, 22, 24, 24]} />
        <meshBasicMaterial
          color={overdrive ? "#bef264" : "#6d28d9"}
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>
    </group>
  );
}

function ParticleField({ overdrive }: { overdrive: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 460;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);
      const r2 = seed2 - Math.floor(seed2);
      const r3 = seed3 - Math.floor(seed3);
      arr[i * 3] = (r1 - 0.5) * 18;
      arr[i * 3 + 1] = (r2 - 0.5) * 12;
      arr[i * 3 + 2] = (r3 - 0.5) * 10 - 2;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * (overdrive ? 0.09 : 0.03);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={overdrive ? 0.055 : 0.04}
        color={overdrive ? "#bef264" : "#a855f7"}
        transparent
        opacity={0.78}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroSpatialScene({ overdrive = false }: { overdrive?: boolean }) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 4, 4]} intensity={2.2} color="#ff2a5f" />
        <pointLight position={[-5, -3, 3]} intensity={1.8} color="#22d3ee" />
        <pointLight position={[0, 5, -2]} intensity={1.5} color="#a855f7" />
        <SpatialCore overdrive={overdrive} pointerRef={pointerRef} />
        <ParticleField overdrive={overdrive} />
        <Sparkles
          count={65}
          scale={11}
          size={2.3}
          speed={overdrive ? 1.5 : 0.45}
          color={overdrive ? "#bef264" : "#22d3ee"}
        />
      </Canvas>
    </div>
  );
}
