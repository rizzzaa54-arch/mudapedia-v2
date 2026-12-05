"use client";

import { Suspense, useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { useDevicePreferences } from "@/hooks/useDevicePreferences";

interface HeroCanvasProps {
  isReady: boolean;
  isInView: boolean;
  scrollProgress?: MotionValue<number>;
}

const emptySubscribe = () => () => {};

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function CryptographicMonolith({
  isReady,
  isTouchDevice,
  prefersReducedMotion,
  scrollProgress,
}: {
  isReady: boolean;
  isTouchDevice: boolean;
  prefersReducedMotion: boolean;
  scrollProgress?: MotionValue<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  const geometries = useMemo(() => {
    const outerFrame = new THREE.OctahedronGeometry(1.65, 0);
    const innerCore = new THREE.IcosahedronGeometry(0.88, 0);
    const outerRing = new THREE.TorusGeometry(2.25, 0.014, 10, 72);
    const innerRing = new THREE.TorusGeometry(1.92, 0.01, 8, 60);

    return {
      outerFrame,
      outerEdges: new THREE.EdgesGeometry(outerFrame),
      innerCore,
      innerEdges: new THREE.EdgesGeometry(innerCore),
      outerRing,
      innerRing,
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const clampedDelta = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();
    const scroll = scrollProgress ? scrollProgress.get() : 0;

    const targetScale = isReady ? 1 + scroll * 0.14 : 0.86;
    const nextScale = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      targetScale,
      clampedDelta * 4
    );
    groupRef.current.scale.setScalar(nextScale);

    if (prefersReducedMotion) return;

    // Geser posisi 3D menyamping & naik seiring scroll
    const targetX = 1.45 - scroll * 1.95;
    const targetY = 0.05 + Math.sin(elapsed * 0.9) * 0.09 + scroll * 0.35;
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX,
      clampedDelta * 4.5
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      clampedDelta * 4.5
    );

    const pointerX = isTouchDevice ? 0 : state.pointer.x;
    const pointerY = isTouchDevice ? 0 : state.pointer.y;

    // Rotasi multi-sumbu dramatis saat di-scroll (hingga 450 derajat)
    const scrollRotY = scroll * Math.PI * 2.5;
    const scrollRotZ = scroll * 0.65;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      elapsed * 0.14 + scrollRotY + pointerX * 0.28,
      clampedDelta * 4
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.16 + scroll * 0.55 - pointerY * 0.18,
      clampedDelta * 4
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      scrollRotZ,
      clampedDelta * 4
    );

    if (coreRef.current) {
      coreRef.current.rotation.y = -elapsed * 0.36 - scroll * Math.PI * 3;
      coreRef.current.rotation.x = scroll * Math.PI * 1.5;
      coreRef.current.rotation.z += clampedDelta * 0.2;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = 1.05 + scroll * 0.8;
      outerRingRef.current.rotation.z = elapsed * 0.18 + scroll * Math.PI * 2;
      const ringScale = 1 + scroll * 0.22;
      outerRingRef.current.scale.setScalar(ringScale);
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = -elapsed * 0.24 - scroll * Math.PI * 2.5;
      innerRingRef.current.rotation.x = -0.65 - scroll * 0.7;
    }
  });

  return (
    <group ref={groupRef} position={[1.45, 0.05, 0]}>
      {/* Outer Architectural Frame */}
      <lineSegments geometry={geometries.outerEdges}>
        <lineBasicMaterial color="#1d63ff" transparent opacity={0.7} />
      </lineSegments>

      {/* Inner Cryptographic Core */}
      <group ref={coreRef}>
        <mesh geometry={geometries.innerCore}>
          <meshStandardMaterial
            color="#070c17"
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>
        <lineSegments geometry={geometries.innerEdges}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.9} />
        </lineSegments>
      </group>

      {/* Orbital Rings */}
      <mesh ref={outerRingRef} geometry={geometries.outerRing}>
        <meshBasicMaterial color="#1d63ff" transparent opacity={0.5} />
      </mesh>
      <mesh ref={innerRingRef} geometry={geometries.innerRing}>
        <meshBasicMaterial color="#93c5fd" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export function HeroCanvas({
  isReady,
  isInView,
  scrollProgress,
}: HeroCanvasProps) {
  const { isTouchDevice, prefersReducedMotion } = useDevicePreferences();
  const webGLAvailable = useSyncExternalStore(
    emptySubscribe,
    checkWebGLSupport,
    () => null
  );

  if (webGLAvailable === false) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute right-[10%] top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-brand/15 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    >
      {webGLAvailable && (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.2], fov: 38 }}
          frameloop={isInView ? "always" : "never"}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ambientLight intensity={0.4} color="#dbeafe" />
          <directionalLight position={[5, 5, 5]} intensity={2.4} color="#1d63ff" />
          <directionalLight position={[-4, -3, 2]} intensity={1.2} color="#60a5fa" />
          <pointLight position={[1.5, 0, 2.5]} intensity={2.0} color="#1d63ff" />

          <Suspense fallback={null}>
            <CryptographicMonolith
              isReady={isReady}
              isTouchDevice={isTouchDevice}
              prefersReducedMotion={prefersReducedMotion}
              scrollProgress={scrollProgress}
            />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}