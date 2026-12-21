"use client";

import { Suspense, useCallback, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles, useTexture } from "@react-three/drei";
import { ArrowUpRight, Crosshair, RotateCcw } from "lucide-react";
import * as THREE from "three";

const KOLKATA_LAT = 22.5726;
const KOLKATA_LON = 88.3639;
const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${KOLKATA_LAT},${KOLKATA_LON}`;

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
  hovered,
  setHovered,
  focused,
  onFocusClick,
  onProjectPin,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  hovered: boolean;
  setHovered: (v: boolean) => void;
  focused: boolean;
  onFocusClick: () => void;
  onProjectPin: (x: number, y: number, visible: boolean) => void;
}) {
  const outerGroupRef = useRef<THREE.Group>(null);
  const earthGroupRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const pinAnchorRef = useRef<THREE.Group>(null);
  const targetRotYRef = useRef<number | null>(null);
  const wasFocusedRef = useRef(false);

  const { viewport, camera, size } = useThree();
  const isCompact = viewport.width < 4.5;
  const globeScale = isCompact ? 0.86 : 1;

  const projVec = useMemo(() => new THREE.Vector3(), []);
  const deltaVec = useMemo(() => new THREE.Vector3(), []);
  const camDirVec = useMemo(() => new THREE.Vector3(), []);
  const camPosVec = useMemo(() => new THREE.Vector3(), []);

  const [dayMap, normalMap, specularMap, cloudsMap] = useTexture([
    "/textures/earth-day.jpg",
    "/textures/earth-normal.jpg",
    "/textures/earth-specular.jpg",
    "/textures/earth-clouds.png",
  ]);

  const kolkataPos = useMemo(
    () => latLonToVector3(KOLKATA_LAT, KOLKATA_LON, 1.56),
    []
  );
  const kolkataPinTop = useMemo(
    () => latLonToVector3(KOLKATA_LAT, KOLKATA_LON, 1.84),
    []
  );

  // Exact Y rotation that faces Kolkata (+88.36° E) directly toward +Z camera
  const baseFocusRotY = useMemo(() => {
    const [kx, , kz] = latLonToVector3(KOLKATA_LAT, KOLKATA_LON, 1);
    return -Math.atan2(kx, kz);
  }, []);
  const focusRotX = useMemo(() => KOLKATA_LAT * (Math.PI / 180), []);

  useFrame((state, delta) => {
    if (earthGroupRef.current) {
      if (focused && !wasFocusedRef.current) {
        const currentY = earthGroupRef.current.rotation.y;
        const k = Math.round((currentY - baseFocusRotY) / (Math.PI * 2));
        targetRotYRef.current = baseFocusRotY + k * Math.PI * 2;
      }
      wasFocusedRef.current = focused;

      if (focused && targetRotYRef.current !== null) {
        earthGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          earthGroupRef.current.rotation.y,
          targetRotYRef.current,
          0.08
        );
        earthGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          earthGroupRef.current.rotation.x,
          focusRotX,
          0.08
        );
        earthGroupRef.current.rotation.z = THREE.MathUtils.lerp(
          earthGroupRef.current.rotation.z,
          0,
          0.08
        );
      } else {
        targetRotYRef.current = null;
        const spinSpeed = hovered ? 0.04 : 0.22;
        earthGroupRef.current.rotation.y += delta * spinSpeed;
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
    }

    // Smoothly zoom globe closer when locked on Kolkata
    if (outerGroupRef.current) {
      const targetScale = focused ? globeScale * (isCompact ? 1.42 : 1.55) : globeScale;
      const nextScale = THREE.MathUtils.lerp(
        outerGroupRef.current.scale.x,
        targetScale,
        0.07
      );
      outerGroupRef.current.scale.setScalar(nextScale);
    }

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * (focused ? 0.025 : 0.06);
    }

    if (pulseRef.current) {
      const base = hovered || focused ? 1.35 : 1;
      const s = base + Math.sin(state.clock.elapsedTime * 4) * 0.35;
      pulseRef.current.scale.set(s, s, s);
    }

    const anchor = pinAnchorRef.current;
    if (anchor && outerGroupRef.current) {
      outerGroupRef.current.updateMatrixWorld(true);
      camera.getWorldDirection(camDirVec);
      camPosVec.setFromMatrixPosition(camera.matrixWorld);
      projVec.setFromMatrixPosition(anchor.matrixWorld);
      const isBehind = deltaVec.copy(projVec).sub(camPosVec).angleTo(camDirVec) > Math.PI / 2;
      if (isBehind) {
        onProjectPin(0, 0, false);
      } else {
        projVec.project(camera);
        const x = (projVec.x * 0.5 + 0.5) * size.width;
        const y = (-projVec.y * 0.5 + 0.5) * size.height;
        onProjectPin(x, y, true);
      }
    }
  });

  return (
    <group ref={outerGroupRef} scale={globeScale}>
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
            opacity={focused ? 0.28 : 0.45}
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

        {/* Interactive Red Location Beacon at Kolkata, India */}
        <group
          position={kolkataPos}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "auto";
          }}
          onClick={(e) => {
            e.stopPropagation();
            onFocusClick();
          }}
        >
          {/* Invisible larger hit target for easy clicking/tapping */}
          <mesh>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>

          {/* Bright Red Core Beacon */}
          <mesh scale={hovered || focused ? 1.45 : 1}>
            <sphereGeometry args={[0.062, 16, 16]} />
            <meshStandardMaterial
              color="#ff2a5f"
              emissive="#ff2a5f"
              emissiveIntensity={hovered || focused ? 3.2 : 2.2}
            />
          </mesh>

          {/* Pulsing Red Signal Halo */}
          <mesh ref={pulseRef}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshBasicMaterial
              color="#ff2a5f"
              transparent
              opacity={hovered || focused ? 0.8 : 0.55}
              wireframe
            />
          </mesh>
        </group>

        {/* Interactive Floating Address Pin anchor attached to Kolkata */}
        <group ref={pinAnchorRef} position={kolkataPinTop} />
      </group>
    </group>
  );
}

export default function EarthGlobe3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const pinBtnRef = useRef<HTMLButtonElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleProjectPin = useCallback((x: number, y: number, visible: boolean) => {
    const btn = pinBtnRef.current;
    if (!btn) return;
    if (!visible) {
      btn.style.opacity = "0";
      btn.style.pointerEvents = "none";
      return;
    }
    btn.style.opacity = "1";
    btn.style.pointerEvents = "auto";
    btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
  }, []);

  const handleMove = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
    pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
  };

  const handleBeaconClick = () => {
    if (!focused) {
      setFocused(true);
    } else {
      window.open(GOOGLE_MAPS_URL, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => handleMove(e.clientX, e.clientY)}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#050710] shadow-[0_20px_70px_rgba(56,189,248,0.14)] touch-pan-y"
    >
      {/* Top Live Coordinate Badge */}
      <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold text-[#38bdf8] backdrop-blur">
          <span
            className={`h-2 w-2 rounded-full ${
              focused ? "bg-[#ff2a5f] animate-pulse" : "bg-[#ff2a5f] animate-ping"
            }`}
          />
          {focused ? "LOCKED // EXACT LOCATION" : "CLICK RED PIN // ZOOM"}
        </span>

        {focused ? (
          <button
            type="button"
            onClick={() => setFocused(false)}
            className="pointer-events-auto inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-black/80 px-2.5 py-1 font-mono text-[9.5px] font-semibold text-white backdrop-blur transition hover:border-[#bef264] hover:text-[#bef264]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>RESET ORBIT</span>
          </button>
        ) : (
          <span className="rounded-full border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[9.5px] text-slate-300 backdrop-blur">
            22.57° N · 88.36° E
          </span>
        )}
      </div>

      {/* Hover / Focus Floating Callout */}
      {(hovered || focused) && (
        <div className="pointer-events-none absolute left-3.5 bottom-[74px] z-20 rounded-xl border border-[#ff2a5f]/50 bg-black/80 px-3 py-1.5 font-mono text-[10px] text-white backdrop-blur-md">
          {focused
            ? "ZOOMED TO KOLKATA · CLICK PIN OR MAPS TO OPEN ↗"
            : "CLICK RED BEACON TO FLY TO EXACT LOCATION"}
        </div>
      )}

      {/* 3D Photorealistic Rotating Earth Canvas */}
      <div className="relative h-[260px] sm:h-[295px] w-full overflow-hidden">
        <Canvas camera={{ position: [0, 0, 4.75], fov: 44 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 3, 5]} intensity={2.4} color="#fff7ed" />
          <pointLight position={[-5, -2, -4]} intensity={0.7} color="#38bdf8" />
          <Sparkles count={45} scale={9} size={1.6} speed={0.2} color="#e2e8f0" />
          <Suspense fallback={null}>
            <RealisticEarth
              pointerRef={pointerRef}
              hovered={hovered}
              setHovered={setHovered}
              focused={focused}
              onFocusClick={handleBeaconClick}
              onProjectPin={handleProjectPin}
            />
          </Suspense>
        </Canvas>

        {/* React-native 3D-projected Kolkata pin button */}
        <button
          ref={pinBtnRef}
          type="button"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={handleBeaconClick}
          style={{ position: "absolute", top: 0, left: 0, opacity: 0, zIndex: 10 }}
          className={`cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-bold backdrop-blur transition-colors ${
            focused
              ? "border-[#ff2a5f] bg-[#ff2a5f] text-white shadow-[0_0_22px_rgba(255,42,95,0.8)]"
              : hovered
              ? "border-[#ff2a5f] bg-[#0a0610]/95 text-[#ff2a5f] shadow-[0_0_18px_rgba(255,42,95,0.65)]"
              : "border-[#ff2a5f]/70 bg-[#050811]/90 text-white shadow-[0_0_14px_rgba(255,42,95,0.45)]"
          }`}
        >
          ● {focused ? "KOLKATA, WB, INDIA" : hovered ? "GO TO KOLKATA ↗" : "KOLKATA, IN"}
        </button>
      </div>

      {/* Bottom Address Strip */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/70 px-4 py-3 backdrop-blur-md">
        <div>
          <div className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400">
            CURRENT ADDRESS
          </div>
          <div className="text-xs sm:text-sm font-bold text-white">
            Kolkata, West Bengal, India
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFocused((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold transition ${
              focused
                ? "border-[#ff2a5f] bg-[#ff2a5f] text-white"
                : "border-white/15 bg-white/5 text-slate-200 hover:border-[#ff2a5f] hover:text-[#ff2a5f]"
            }`}
          >
            <Crosshair className="h-3 w-3" />
            <span>{focused ? "ZOOMED" : "LOCATE"}</span>
          </button>

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-[#bef264]/45 bg-[#bef264]/15 px-2.5 py-1 font-mono text-[10px] font-bold text-[#bef264] transition hover:bg-[#bef264] hover:text-black"
          >
            <span>MAPS</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
