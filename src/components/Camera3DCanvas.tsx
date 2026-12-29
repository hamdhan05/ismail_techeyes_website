"use client";

import React, { useRef, useState, useSyncExternalStore, Component, ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Sparkles, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

export type CameraRigMode = "track" | "night" | "orbit";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface PointerRef {
  x: number;
  y: number;
}

function PtzDomeCamera({
  pointerRef,
  mode,
}: {
  pointerRef: React.MutableRefObject<PointerRef>;
  mode: CameraRigMode;
}) {
  const gimbalRef = useRef<THREE.Group>(null);
  const scanRingRef = useRef<THREE.Mesh>(null);
  const isNight = mode === "night";
  const accentColor = isNight ? "#10b981" : "#00a3ff";

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (gimbalRef.current) {
      const targetYaw =
        mode === "orbit"
          ? Math.sin(t * 0.6) * 0.35
          : THREE.MathUtils.clamp(pointerRef.current.x * 0.55, -0.65, 0.65);
      const targetPitch =
        mode === "orbit"
          ? -0.22 + Math.cos(t * 0.45) * 0.1
          : THREE.MathUtils.clamp(-0.2 + pointerRef.current.y * 0.35, -0.55, 0.25);

      gimbalRef.current.rotation.y = THREE.MathUtils.lerp(
        gimbalRef.current.rotation.y,
        targetYaw,
        Math.min(1, delta * 4.5)
      );
      gimbalRef.current.rotation.x = THREE.MathUtils.lerp(
        gimbalRef.current.rotation.x,
        targetPitch,
        Math.min(1, delta * 4.5)
      );
    }

    if (scanRingRef.current) {
      scanRingRef.current.rotation.z = t * 0.8;
    }
  });

  return (
    <group position={[-0.75, 0.6, 0.15]} rotation={[0.1, 0.25, 0]}>
      {/* Wall mount plate */}
      <mesh position={[0, 0.95, -0.78]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.38, 0.42, 0.12, 32]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.82} roughness={0.28} />
      </mesh>
      {/* Arm neck */}
      <mesh position={[0, 0.92, -0.36]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.16, 0.82, 24]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.24} />
      </mesh>
      {/* Top dome cap */}
      <mesh position={[0, 0.68, 0]}>
        <cylinderGeometry args={[0.68, 0.72, 0.48, 36]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.78} roughness={0.26} />
      </mesh>
      {/* Mid matte collar */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.73, 0.73, 0.16, 36]} />
        <meshStandardMaterial color="#0f172a" metalness={0.45} roughness={0.5} />
      </mesh>
      {/* Glowing status trim */}
      <mesh position={[0, 0.27, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.72, 0.022, 16, 48]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Articulated PTZ Eye Ball */}
      <group ref={gimbalRef} position={[0, 0.05, 0]}>
        <mesh>
          <sphereGeometry args={[0.62, 32, 32]} />
          <meshStandardMaterial color="#0b1120" metalness={0.65} roughness={0.3} />
        </mesh>

        {/* Lens Barrel */}
        <mesh position={[0, 0, 0.56]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.25, 0.29, 0.18, 32]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Glass Optic Core */}
        <mesh position={[0, 0, 0.64]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.04, 32]} />
          <meshStandardMaterial
            color="#020617"
            metalness={0.95}
            roughness={0.05}
          />
        </mesh>

        {/* Glowing Cyber Iris Ring */}
        <mesh position={[0, 0, 0.665]}>
          <torusGeometry args={[0.19, 0.018, 16, 36]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={2.8}
          />
        </mesh>

        {/* Center Blue Pupil Glint */}
        <mesh position={[0, 0, 0.665]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive={accentColor}
            emissiveIntensity={3.5}
          />
        </mesh>

        {/* 6 IR LED Emitters */}
        {Array.from({ length: 6 }).map((_, idx) => {
          const angle = (idx / 6) * Math.PI * 2;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 0.29, Math.sin(angle) * 0.29, 0.58]}
            >
              <sphereGeometry args={[0.025, 12, 12]} />
              <meshStandardMaterial
                color={isNight ? "#ef4444" : "#38bdf8"}
                emissive={isNight ? "#ef4444" : "#00a3ff"}
                emissiveIntensity={isNight ? 3.5 : 1.8}
              />
            </mesh>
          );
        })}

        {/* Subtle Volumetric Scanning Beam Cone */}
        <mesh position={[0, 0, 1.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.72, 1.65, 32, 1, true]} />
          <meshBasicMaterial
            color={accentColor}
            transparent
            opacity={isNight ? 0.16 : 0.09}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Holographic Scanning Halo */}
      <mesh ref={scanRingRef} position={[0, -0.1, 0]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[1.05, 0.012, 12, 64]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={2}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  );
}

function BulletCamera({
  pointerRef,
  mode,
}: {
  pointerRef: React.MutableRefObject<PointerRef>;
  mode: CameraRigMode;
}) {
  const headRef = useRef<THREE.Group>(null);
  const isNight = mode === "night";
  const accentColor = isNight ? "#10b981" : "#00a3ff";

  useFrame((_, delta) => {
    if (!headRef.current) return;
    const targetY =
      mode === "orbit"
        ? -0.35
        : THREE.MathUtils.clamp(-0.35 + pointerRef.current.x * 0.3, -0.7, 0.1);
    const targetX =
      mode === "orbit"
        ? 0.08
        : THREE.MathUtils.clamp(0.08 + pointerRef.current.y * 0.22, -0.25, 0.35);

    headRef.current.rotation.y = THREE.MathUtils.lerp(
      headRef.current.rotation.y,
      targetY,
      Math.min(1, delta * 3.8)
    );
    headRef.current.rotation.x = THREE.MathUtils.lerp(
      headRef.current.rotation.x,
      targetX,
      Math.min(1, delta * 3.8)
    );
  });

  return (
    <group position={[1.15, -0.52, 0.35]}>
      {/* Base Stand */}
      <mesh position={[0.45, 0.55, -0.45]}>
        <cylinderGeometry args={[0.24, 0.28, 0.1, 24]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0.28, 0.3, -0.28]} rotation={[0.6, 0, 0.6]}>
        <cylinderGeometry args={[0.07, 0.08, 0.65, 16]} />
        <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Articulated Bullet Body */}
      <group ref={headRef}>
        {/* Main Chassis */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.36, 1.28, 32]} />
          <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.3} />
        </mesh>

        {/* Protective Top Visor Hood */}
        <mesh position={[0, 0.16, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry
            args={[0.42, 0.42, 1.4, 32, 1, false, -Math.PI * 0.42, Math.PI * 0.84]}
          />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.22} side={THREE.DoubleSide} />
        </mesh>

        {/* Rear Accent Cap */}
        <mesh position={[0, 0, -0.65]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.34, 0.3, 0.08, 28]} />
          <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.4} />
        </mesh>

        {/* Front Glass Faceplate */}
        <mesh position={[0, 0, 0.64]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.04, 32]} />
          <meshStandardMaterial color="#020617" metalness={0.9} roughness={0.08} />
        </mesh>

        {/* Glowing Outer Telemetry Ring */}
        <mesh position={[0, 0, 0.67]}>
          <torusGeometry args={[0.27, 0.02, 16, 40]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={2.6}
          />
        </mesh>

        {/* Optic Lens */}
        <mesh position={[0, 0, 0.68]}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive={accentColor}
            emissiveIntensity={1.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Scanning Projection Cone */}
        <mesh position={[0, 0, 1.42]} rotation={[-Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.56, 1.5, 32, 1, true]} />
          <meshBasicMaterial
            color={accentColor}
            transparent
            opacity={isNight ? 0.14 : 0.08}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}

function Scene({
  pointerRef,
  mode,
}: {
  pointerRef: React.MutableRefObject<PointerRef>;
  mode: CameraRigMode;
}) {
  const isNight = mode === "night";
  return (
    <>
      <ambientLight intensity={isNight ? 0.45 : 0.75} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <pointLight
        position={[-3, 2, 3]}
        intensity={4.5}
        color={isNight ? "#10b981" : "#00a3ff"}
      />
      <pointLight position={[3, -2, 2]} intensity={2.5} color="#2563eb" />

      <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
        <PtzDomeCamera pointerRef={pointerRef} mode={mode} />
        <BulletCamera pointerRef={pointerRef} mode={mode} />
      </Float>

      <Sparkles
        count={42}
        scale={[6, 4.5, 3]}
        size={1.6}
        speed={0.35}
        color={isNight ? "#34d399" : "#38bdf8"}
        opacity={0.55}
      />

      <ContactShadows
        position={[0, -1.7, 0]}
        opacity={0.45}
        scale={8}
        blur={2.4}
        far={4}
        color="#00a3ff"
      />

      {mode === "orbit" && (
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
      )}
    </>
  );
}

function Fallback25DRig({
  pointer,
  mode,
}: {
  pointer: PointerRef;
  mode: CameraRigMode;
}) {
  const isNight = mode === "night";
  return (
    <div
      className="relative flex h-full w-full items-center justify-center transition-transform duration-300 ease-out"
      style={{
        transform: `perspective(1000px) rotateY(${pointer.x * 10}deg) rotateX(${-pointer.y * 8}deg)`,
      }}
    >
      <div
        className={`relative flex h-72 w-72 items-center justify-center rounded-full border ${
          isNight
            ? "border-emerald-400/40 bg-emerald-500/10 shadow-[0_0_90px_rgba(16,185,129,0.28)]"
            : "border-[#00a3ff]/40 bg-[#00a3ff]/10 shadow-[0_0_90px_rgba(0,163,255,0.28)]"
        }`}
      >
        <div className="absolute inset-4 animate-spin rounded-full border border-dashed border-[#00a3ff]/40 [animation-duration:18s]" />
        <div className="absolute inset-10 rounded-full border border-white/15 bg-gradient-to-br from-slate-800 via-slate-950 to-black shadow-2xl" />
        <div
          className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#00a3ff]/80 bg-[#020617] shadow-[0_0_40px_rgba(0,163,255,0.5)] transition-transform duration-150"
          style={{
            transform: `translate(${pointer.x * 14}px, ${pointer.y * 10}px)`,
          }}
        >
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-[#2563eb] to-[#38bdf8] shadow-[0_0_24px_#00a3ff]" />
          <div className="absolute right-6 top-6 h-3 w-3 rounded-full bg-white/90" />
        </div>
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Camera3DCanvas({
  mode,
  useLiteMode,
}: {
  mode: CameraRigMode;
  useLiteMode: boolean;
}) {
  const pointerRef = useRef<PointerRef>({ x: 0, y: 0 });
  const [fallbackPointer, setFallbackPointer] = useState<PointerRef>({ x: 0, y: 0 });
  const webglReady = useSyncExternalStore(
    emptySubscribe,
    checkWebGLSupport,
    () => true
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x: nx, y: ny };
    if (useLiteMode || !webglReady) {
      setFallbackPointer({ x: nx, y: ny });
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    setFallbackPointer({ x: 0, y: 0 });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[380px] w-full cursor-crosshair sm:h-[460px] lg:h-[520px]"
    >
      {useLiteMode || !webglReady ? (
        <Fallback25DRig pointer={fallbackPointer} mode={mode} />
      ) : (
        <WebGLErrorBoundary fallback={<Fallback25DRig pointer={fallbackPointer} mode={mode} />}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0.1, 0.25, 4.9], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <Scene pointerRef={pointerRef} mode={mode} />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
