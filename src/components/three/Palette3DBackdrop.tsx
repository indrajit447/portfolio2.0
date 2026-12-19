"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function HoloConsoleCore({
  accentColor,
  activeIndex,
}: {
  accentColor: string;
  activeIndex: number;
}) {
  const knotRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const colorTarget = useRef(new THREE.Color(accentColor));

  useFrame((_, delta) => {
    colorTarget.current.set(accentColor);

    if (knotRef.current) {
      knotRef.current.rotation.y += delta * 0.55;
      knotRef.current.rotation.x = THREE.MathUtils.lerp(
        knotRef.current.rotation.x,
        activeIndex * 0.28,
        0.08
      );
      const mat = knotRef.current.material as THREE.MeshStandardMaterial;
      mat.color.lerp(colorTarget.current, 0.1);
      mat.emissive.lerp(colorTarget.current, 0.1);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.45;
      ringRef.current.rotation.y += delta * 0.25;
      const mat = ringRef.current.material as THREE.MeshStandardMaterial;
      mat.color.lerp(colorTarget.current, 0.1);
      mat.emissive.lerp(colorTarget.current, 0.1);
    }
  });

  return (
    <group position={[2.2, 0.15, -1.2]}>
      <Float speed={2.4} rotationIntensity={0.5} floatIntensity={0.6}>
        <mesh ref={knotRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.85}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>
      </Float>

      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.65, 0.02, 16, 80]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.2}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

export default function Palette3DBackdrop({
  accentColor,
  activeIndex,
}: {
  accentColor: string;
  activeIndex: number;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-85">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 4, 4]} intensity={1.8} color={accentColor} />
        <HoloConsoleCore accentColor={accentColor} activeIndex={activeIndex} />
        <Sparkles
          count={32}
          scale={7}
          size={1.8}
          speed={0.5}
          color={accentColor}
        />
      </Canvas>
    </div>
  );
}
