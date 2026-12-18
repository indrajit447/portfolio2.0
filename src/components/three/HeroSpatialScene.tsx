"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function SpatialCore({ overdrive }: { overdrive: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 7;
  const corePos: [number, number, number] = isCompact ? [0, 0.85, -2.5] : [2.2, 0.2, -1.5];
  const coreScale = isCompact ? 0.62 : 1;

  useFrame((state, delta) => {
    const speed = overdrive ? 1.8 : 0.7;
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.45,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.25,
        0.05
      );
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.28 * speed;
      ring1Ref.current.rotation.x += delta * 0.12 * speed;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.32 * speed;
      ring2Ref.current.rotation.z -= delta * 0.14 * speed;
    }
    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.2 * speed;
      knotRef.current.rotation.y += delta * 0.35 * speed;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Distorted Cyber Core */}
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.9}>
        <mesh
          ref={knotRef}
          position={corePos}
          scale={(overdrive ? 1.15 : 1) * coreScale}
        >
          <icosahedronGeometry args={[1.35, 1]} />
          <MeshDistortMaterial
            color={overdrive ? "#bef264" : "#a855f7"}
            emissive={overdrive ? "#65a30d" : "#4c1d95"}
            emissiveIntensity={overdrive ? 0.9 : 0.55}
            roughness={0.18}
            metalness={0.85}
            distort={0.32}
            speed={2.4}
            wireframe
          />
        </mesh>
      </Float>

      {/* Outer Orbital Neon Ring 1 */}
      <mesh ref={ring1Ref} position={corePos} scale={coreScale} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#ff2a5f"
          emissive="#ff2a5f"
          emissiveIntensity={isCompact ? 0.9 : 1.6}
          transparent
          opacity={isCompact ? 0.5 : 0.9}
        />
      </mesh>

      {/* Outer Orbital Neon Ring 2 */}
      <mesh ref={ring2Ref} position={corePos} scale={coreScale} rotation={[-Math.PI / 4, 0.5, 0]}>
        <torusGeometry args={[2.85, 0.015, 16, 100]} />
        <meshStandardMaterial
          color={overdrive ? "#bef264" : "#22d3ee"}
          emissive={overdrive ? "#bef264" : "#22d3ee"}
          emissiveIntensity={isCompact ? 0.8 : 1.4}
          transparent
          opacity={isCompact ? 0.45 : 0.85}
        />
      </mesh>

      {/* Floating Satellite Polyhedra */}
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.4}>
        <mesh position={[-3.4, 1.5, -2.5]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#bef264"
            emissive="#bef264"
            emissiveIntensity={0.8}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={1.4} floatIntensity={1.1}>
        <mesh position={[-2.6, -1.6, -1.8]}>
          <tetrahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.9}
            wireframe
          />
        </mesh>
      </Float>
    </group>
  );
}

function ParticleField({ overdrive }: { overdrive: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 420;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread for SSR/hydration safety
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
      pointsRef.current.rotation.y += delta * (overdrive ? 0.08 : 0.025);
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
        size={overdrive ? 0.055 : 0.038}
        color={overdrive ? "#bef264" : "#a855f7"}
        transparent
        opacity={0.75}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroSpatialScene({ overdrive = false }: { overdrive?: boolean }) {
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
        <SpatialCore overdrive={overdrive} />
        <ParticleField overdrive={overdrive} />
        <Sparkles
          count={55}
          scale={10}
          size={2.2}
          speed={overdrive ? 1.4 : 0.4}
          color={overdrive ? "#bef264" : "#22d3ee"}
        />
      </Canvas>
    </div>
  );
}
