"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Sparkles, useTexture } from "@react-three/drei";
import * as THREE from "three";

// Convert (lat, lon) in degrees to 3D Cartesian coordinates matching Three.js SphereGeometry UV mapping
function latLonToVector3(lat: number, lon: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}

function RealisticEarth({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const earthGroupRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 4.5;
  const globeScale = isCompact ? 0.86 : 1;

  const [dayMap, normalMap, specularMap, cloudsMap] = useTexture([
    "/textures/earth-day.jpg",
    "/textures/earth-normal.jpg",
    "/textures/earth-specular.jpg",
    "/textures/earth-clouds.png",
  ]);

  const kolkataPos = useMemo(() => latLonToVector3(22.5726, 88.3639, 1.56), []);
  const kolkataPinTop = useMemo(() => latLonToVector3(22.5726, 88.3639, 1.84), []);

  useFrame((state, delta) => {
    if (earthGroupRef.current) {
      earthGroupRef.current.rotation.y += delta * 0.22;
      earthGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        earthGroupRef.current.rotation.x,
        0.24 - pointerRef.current.y * 0.32,
        0.06
      );
      earthGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        earthGroupRef.current.rotation.z,
        pointerRef.current.x * 0.14,
        0.06
      );
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.06;
    }
    if (pulseRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 3.4) * 0.35;
      pulseRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group scale={globeScale}>
      {/* Oriented so India / Kolkata (~88.36° E) faces the viewer initially */}
      <group ref={earthGroupRef} rotation={[0.24, 3.05, 0]}>
        {/* Real Blue Marble Earth Surface */}
        <mesh>
          <sphereGeometry args={[1.55, 64, 64]} />
          <meshPhongMaterial
            map={dayMap}
            normalMap={normalMap}
            normalScale={new THREE.Vector2(0.85, 0.85)}
            specularMap={specularMap}
            specular={new THREE.Color("#3b82f6")}
            shininess={18}
          />
        </mesh>

        {/* Swirling Earth Cloud Layer */}
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[1.578, 48, 48]} />
          <meshStandardMaterial
            map={cloudsMap}
            transparent
            opacity={0.45}
            depthWrite={false}
          />
        </mesh>

        {/* Real Atmospheric Blue Scattering Halo */}
        <mesh>
          <sphereGeometry args={[1.64, 48, 48]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Kolkata, India Glowing Pin Beacon */}
        <mesh position={kolkataPos}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color="#bef264"
            emissive="#bef264"
            emissiveIntensity={2.4}
          />
        </mesh>

        {/* Pulsing Signal Halo around Kolkata */}
        <mesh ref={pulseRef} position={kolkataPos}>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshBasicMaterial color="#ff2a5f" transparent opacity={0.55} wireframe />
        </mesh>

        {/* Floating Address Label attached to Kolkata */}
        <Html
          position={kolkataPinTop}
          center
          zIndexRange={[10, 0]}
          className="pointer-events-none"
        >
          <div className="whitespace-nowrap rounded-full border border-[#bef264]/80 bg-[#050811]/90 px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#bef264] shadow-[0_0_16px_rgba(190,242,100,0.5)] backdrop-blur">
            ● KOLKATA, IN
          </div>
        </Html>
      </group>
    </group>
  );
}

export default function EarthGlobe3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const handleMove = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
    pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => handleMove(e.clientX, e.clientY)}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#050710] shadow-[0_20px_70px_rgba(56,189,248,0.14)] touch-pan-y"
    >
      {/* Top Live Coordinate Badge */}
      <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold text-[#38bdf8] backdrop-blur">
          <span className="h-2 w-2 animate-ping rounded-full bg-[#bef264]" />
          PLANET EARTH // LIVE BASE
        </span>
        <span className="rounded-full border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[9.5px] text-slate-300 backdrop-blur">
          22.57° N · 88.36° E
        </span>
      </div>

      {/* 3D Photorealistic Rotating Earth Canvas */}
      <div className="h-[260px] sm:h-[295px] w-full">
        <Canvas camera={{ position: [0, 0, 4.75], fov: 44 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 3, 5]} intensity={2.4} color="#fff7ed" />
          <pointLight position={[-5, -2, -4]} intensity={0.7} color="#38bdf8" />
          <Sparkles count={45} scale={9} size={1.6} speed={0.2} color="#e2e8f0" />
          <Suspense fallback={null}>
            <RealisticEarth pointerRef={pointerRef} />
          </Suspense>
        </Canvas>
      </div>

      {/* Bottom Address Strip */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/65 px-4 py-3 backdrop-blur-md">
        <div>
          <div className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400">
            CURRENT ADDRESS
          </div>
          <div className="text-xs sm:text-sm font-bold text-white">
            Kolkata, West Bengal, India
          </div>
        </div>
        <span className="rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300">
          IST (UTC+5:30) · REMOTE READY
        </span>
      </div>
    </div>
  );
}
