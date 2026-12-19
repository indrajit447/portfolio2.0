"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

// Simplified equirectangular [lon, lat] continent polygons for procedural CanvasTexture
const CONTINENTS: [number, number][][] = [
  // North America
  [
    [-168, 65], [-140, 70], [-115, 70], [-95, 68], [-80, 62], [-65, 55],
    [-55, 50], [-65, 44], [-75, 36], [-80, 26], [-84, 30], [-90, 29],
    [-97, 26], [-95, 19], [-88, 16], [-83, 10], [-78, 8], [-85, 11],
    [-94, 15], [-105, 20], [-112, 28], [-117, 32], [-124, 42], [-130, 54],
    [-150, 60], [-164, 58],
  ],
  // Greenland
  [[-52, 60], [-44, 60], [-22, 70], [-18, 80], [-45, 83], [-68, 77], [-55, 68]],
  // South America
  [
    [-78, 10], [-70, 12], [-60, 8], [-50, 2], [-35, -6], [-38, -14],
    [-42, -23], [-50, -30], [-58, -38], [-66, -46], [-68, -54], [-74, -52],
    [-74, -40], [-71, -30], [-71, -18], [-78, -10], [-81, -4], [-79, 2],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 44], [-5, 48], [2, 51], [8, 54], [10, 58],
    [5, 61], [15, 68], [28, 71], [42, 68], [58, 68], [60, 55], [45, 46],
    [35, 45], [29, 41], [24, 38], [18, 40], [15, 38], [12, 44], [6, 43],
    [0, 39], [-5, 36],
  ],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [22, 33], [32, 31], [40, 20],
    [44, 12], [51, 12], [47, 2], [40, -10], [35, -24], [28, -33], [18, -35],
    [14, -22], [12, -10], [9, 4], [2, 6], [-8, 5], [-16, 11],
  ],
  // Asia + India
  [
    [28, 41], [38, 45], [48, 42], [55, 50], [60, 68], [85, 73], [115, 74],
    [145, 70], [175, 66], [162, 55], [142, 52], [135, 44], [128, 36],
    [122, 31], [114, 22], [108, 16], [104, 2], [98, 8], [92, 22],
    [86, 20], [80, 12], [77, 8], [72, 19], [68, 24], [60, 25], [56, 26],
    [48, 29], [36, 28], [34, 36],
  ],
  // Japan
  [[130, 31], [136, 34], [141, 38], [145, 44], [140, 42], [135, 36]],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [140, -38], [130, -32], [115, -34], [113, -26],
  ],
];

function createEarthTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Deep ocean backdrop
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
    oceanGrad.addColorStop(0, "#090f24");
    oceanGrad.addColorStop(0.5, "#060b18");
    oceanGrad.addColorStop(1, "#090f24");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle latitude & longitude graticule lines
    ctx.strokeStyle = "rgba(34, 211, 238, 0.14)";
    ctx.lineWidth = 1;
    for (let lon = -180; lon <= 180; lon += 30) {
      const x = ((lon + 180) / 360) * width;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = ((90 - lat) / 180) * height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw continents with cyber-teal fill & neon edges
    const toXY = ([lon, lat]: [number, number]): [number, number] => [
      ((lon + 180) / 360) * width,
      ((90 - lat) / 180) * height,
    ];

    CONTINENTS.forEach((poly) => {
      ctx.beginPath();
      poly.forEach((pt, idx) => {
        const [x, y] = toXY(pt);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = "rgba(30, 58, 95, 0.92)";
      ctx.fill();
      ctx.strokeStyle = "rgba(34, 211, 238, 0.72)";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Subtle glowing highlight around India / Kolkata region
    const [kx, ky] = toXY([88.3639, 22.5726]);
    const indiaGlow = ctx.createRadialGradient(kx, ky, 2, kx, ky, 48);
    indiaGlow.addColorStop(0, "rgba(190, 242, 100, 0.55)");
    indiaGlow.addColorStop(1, "rgba(190, 242, 100, 0)");
    ctx.fillStyle = indiaGlow;
    ctx.beginPath();
    ctx.arc(kx, ky, 48, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

// Convert (lat, lon) in degrees to 3D Cartesian coordinates matching SphereGeometry UV mapping
function latLonToVector3(lat: number, lon: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}

function RotatingEarth({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const earthGroupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 4.5;
  const globeScale = isCompact ? 0.84 : 1;

  const earthTexture = useMemo(() => createEarthTexture(), []);

  // Start rotated facing India (~88° E) so Kolkata is immediately visible
  const kolkataPos = useMemo(() => latLonToVector3(22.5726, 88.3639, 1.56), []);
  const kolkataPinTop = useMemo(() => latLonToVector3(22.5726, 88.3639, 1.82), []);

  useFrame((state, delta) => {
    if (earthGroupRef.current) {
      earthGroupRef.current.rotation.y += delta * 0.28;
      earthGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        earthGroupRef.current.rotation.x,
        0.22 - pointerRef.current.y * 0.35,
        0.06
      );
      earthGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        earthGroupRef.current.rotation.z,
        pointerRef.current.x * 0.15,
        0.06
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.32;
    }
    if (pulseRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.35;
      pulseRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group scale={globeScale}>
      <group ref={earthGroupRef} rotation={[0.22, -2.95, 0]}>
        {/* Main Earth Sphere */}
        <mesh>
          <sphereGeometry args={[1.55, 48, 48]} />
          <meshStandardMaterial
            map={earthTexture}
            roughness={0.55}
            metalness={0.25}
          />
        </mesh>

        {/* Subtle Atmosphere Glow Shell */}
        <mesh>
          <sphereGeometry args={[1.63, 32, 32]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.1}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Kolkata, India Glowing Beacon Dot */}
        <mesh position={kolkataPos}>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshStandardMaterial
            color="#bef264"
            emissive="#bef264"
            emissiveIntensity={2.2}
          />
        </mesh>

        {/* Pulsing Target Halo around Kolkata */}
        <mesh ref={pulseRef} position={kolkataPos}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshBasicMaterial color="#ff2a5f" transparent opacity={0.45} wireframe />
        </mesh>

        {/* Floating 3D Address Pin on Rotating Earth */}
        <Html
          position={kolkataPinTop}
          center
          zIndexRange={[10, 0]}
          className="pointer-events-none"
        >
          <div className="whitespace-nowrap rounded-full border border-[#bef264]/70 bg-[#06060b]/90 px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#bef264] shadow-[0_0_16px_rgba(190,242,100,0.45)] backdrop-blur">
            ● KOLKATA, IN
          </div>
        </Html>
      </group>

      {/* Tilted Satellite Orbit Ring */}
      <mesh ref={ringRef} rotation={[1.2, 0.35, 0]}>
        <torusGeometry args={[2.05, 0.014, 16, 90]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={1.4}
          transparent
          opacity={0.75}
        />
      </mesh>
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
      className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#080812]/95 shadow-[0_20px_70px_rgba(34,211,238,0.12)] touch-pan-y"
    >
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-45" />

      {/* Top Live Coordinate Badge */}
      <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold text-[#22d3ee] backdrop-blur">
          <span className="h-2 w-2 animate-ping rounded-full bg-[#bef264]" />
          LIVE 3D EARTH // BASE
        </span>
        <span className="rounded-full border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[9.5px] text-slate-300 backdrop-blur">
          22.57° N · 88.36° E
        </span>
      </div>

      {/* 3D Rotating Earth Canvas */}
      <div className="h-[250px] sm:h-[285px] w-full">
        <Canvas camera={{ position: [0, 0, 4.9], fov: 44 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.75} />
          <directionalLight position={[5, 3, 5]} intensity={1.9} color="#ffffff" />
          <pointLight position={[-4, -3, 3]} intensity={1.3} color="#a855f7" />
          <RotatingEarth pointerRef={pointerRef} />
        </Canvas>
      </div>

      {/* Bottom Address Strip */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/60 px-4 py-3 backdrop-blur-md">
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
