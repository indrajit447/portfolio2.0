"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

function OrbitWireframeSphere({
  accentColor,
  zoomed,
}: {
  accentColor: string;
  zoomed: boolean;
}) {
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const colorTarget = useRef(new THREE.Color(accentColor));

  useFrame((_, delta) => {
    colorTarget.current.set(accentColor);

    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.12;
      const targetScale = zoomed ? 1.55 : 1;
      sphereRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.06
      );
      const mat = sphereRef.current.material as THREE.MeshBasicMaterial;
      mat.color.lerp(colorTarget.current, 0.08);
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.18;
      ringARef.current.rotation.x = THREE.MathUtils.lerp(
        ringARef.current.rotation.x,
        zoomed ? 1.25 : 0.9,
        0.05
      );
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.15;
    }
  });

  return (
    <group>
      <mesh ref={sphereRef}>
        <sphereGeometry args={[2.15, 22, 16]} />
        <meshBasicMaterial
          color={accentColor}
          wireframe
          transparent
          opacity={zoomed ? 0.08 : 0.16}
        />
      </mesh>

      <mesh ref={ringARef} rotation={[0.9, 0.25, 0]}>
        <torusGeometry args={[2.75, 0.014, 12, 90]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.35} />
      </mesh>

      <mesh ref={ringBRef} rotation={[-0.75, 0.4, 0]}>
        <torusGeometry args={[3.05, 0.012, 12, 90]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

export default function OrbitSphereBackdrop3D({
  accentColor,
  zoomed,
}: {
  accentColor: string;
  zoomed: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 46 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <OrbitWireframeSphere accentColor={accentColor} zoomed={zoomed} />
        <Sparkles
          count={45}
          scale={10}
          size={1.8}
          speed={0.35}
          color={accentColor}
        />
      </Canvas>
    </div>
  );
}
