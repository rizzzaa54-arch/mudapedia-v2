"use client";

import { Suspense, useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { useDevicePreferences } from "@/hooks/useDevicePreferences";

interface BlockchainClusterCanvasProps {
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

function BlockchainClusterMesh({
  isTouchDevice,
  prefersReducedMotion,
  scrollProgress,
}: {
  isTouchDevice: boolean;
  prefersReducedMotion: boolean;
  scrollProgress?: MotionValue<number>;
}) {
  const clusterRef = useRef<THREE.Group>(null);
  const node1Ref = useRef<THREE.Group>(null);
  const node2Ref = useRef<THREE.Group>(null);
  const node3Ref = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    const primaryBlock = new THREE.BoxGeometry(1.15, 1.15, 1.15);
    const secondaryBlock = new THREE.BoxGeometry(0.76, 0.76, 0.76);
    const coreOcta = new THREE.OctahedronGeometry(0.36, 0);
    const linkLinePoints = [
      new THREE.Vector3(-1.05, 0.55, 0.2),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(1.08, -0.48, -0.15),
    ];
    const linkGeometry = new THREE.BufferGeometry().setFromPoints(
      linkLinePoints
    );

    return {
      primaryBlock,
      primaryEdges: new THREE.EdgesGeometry(primaryBlock),
      secondaryBlock,
      secondaryEdges: new THREE.EdgesGeometry(secondaryBlock),
      coreOcta,
      coreEdges: new THREE.EdgesGeometry(coreOcta),
      linkGeometry,
    };
  }, []);

  useFrame((state, delta) => {
    if (!clusterRef.current || prefersReducedMotion) return;

    const clampedDelta = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();
    const scroll = scrollProgress ? scrollProgress.get() : 0;

    const pointerX = isTouchDevice ? 0 : state.pointer.x;
    const pointerY = isTouchDevice ? 0 : state.pointer.y;

    // Rotasi 3D penuh mengikuti progres scroll horizontal
    clusterRef.current.rotation.y = THREE.MathUtils.lerp(
      clusterRef.current.rotation.y,
      elapsed * 0.18 + scroll * Math.PI * 2.5 + pointerX * 0.35,
      clampedDelta * 4
    );
    clusterRef.current.rotation.x = THREE.MathUtils.lerp(
      clusterRef.current.rotation.x,
      0.22 + Math.sin(scroll * Math.PI) * 0.45 - pointerY * 0.24,
      clampedDelta * 4
    );
    clusterRef.current.rotation.z = THREE.MathUtils.lerp(
      clusterRef.current.rotation.z,
      scroll * 0.65,
      clampedDelta * 4
    );

    if (node1Ref.current) {
      node1Ref.current.rotation.y = elapsed * 0.32 + scroll * Math.PI * 2;
      node1Ref.current.rotation.x = elapsed * 0.16 + scroll * Math.PI;
    }

    if (node2Ref.current) {
      node2Ref.current.position.x = -1.05 - Math.sin(scroll * Math.PI) * 0.28;
      node2Ref.current.position.y = 0.55 + Math.sin(elapsed * 1.3) * 0.08;
      node2Ref.current.rotation.y = -elapsed * 0.45 - scroll * Math.PI * 2;
    }

    if (node3Ref.current) {
      node3Ref.current.position.x = 1.08 + Math.sin(scroll * Math.PI) * 0.28;
      node3Ref.current.position.y = -0.48 + Math.cos(elapsed * 1.1) * 0.08;
      node3Ref.current.rotation.z = elapsed * 0.38 + scroll * Math.PI * 2;
    }
  });

  return (
    <group ref={clusterRef}>
      {/* Central Ledger Block */}
      <group ref={node1Ref}>
        <mesh geometry={geometries.primaryBlock}>
          <meshStandardMaterial
            color="#070b14"
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
        <lineSegments geometry={geometries.primaryEdges}>
          <lineBasicMaterial color="#1d63ff" transparent opacity={0.85} />
        </lineSegments>
        <mesh geometry={geometries.coreOcta}>
          <meshStandardMaterial
            color="#1d63ff"
            emissive="#1d63ff"
            emissiveIntensity={1.1}
            metalness={0.3}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Upper-Left Node */}
      <group ref={node2Ref} position={[-1.05, 0.55, 0.2]}>
        <mesh geometry={geometries.secondaryBlock}>
          <meshStandardMaterial
            color="#080d18"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
        <lineSegments geometry={geometries.secondaryEdges}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.75} />
        </lineSegments>
      </group>

      {/* Lower-Right Node */}
      <group ref={node3Ref} position={[1.08, -0.48, -0.15]}>
        <mesh geometry={geometries.secondaryBlock}>
          <meshStandardMaterial
            color="#080d18"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
        <lineSegments geometry={geometries.secondaryEdges}>
          <lineBasicMaterial color="#1d63ff" transparent opacity={0.75} />
        </lineSegments>
      </group>

      {/* Inter-node Vector Link */}
      <lineSegments geometry={geometries.linkGeometry}>
        <lineBasicMaterial color="#60a5fa" transparent opacity={0.45} />
      </lineSegments>
    </group>
  );
}

export function BlockchainClusterCanvas({
  isInView,
  scrollProgress,
}: BlockchainClusterCanvasProps) {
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
        className="w-full h-full flex items-center justify-center p-8"
      >
        <div className="relative h-32 w-32 border border-brand/50 bg-obsidian flex items-center justify-center">
          <div className="h-20 w-20 border border-brand-accent/60 rotate-45 flex items-center justify-center">
            <div className="h-4 w-4 bg-brand" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      {webGLAvailable && (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.2], fov: 38 }}
          frameloop={isInView ? "always" : "never"}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ambientLight intensity={0.45} color="#dbeafe" />
          <directionalLight position={[4, 5, 4]} intensity={2.4} color="#1d63ff" />
          <directionalLight position={[-4, -3, 2]} intensity={1.4} color="#60a5fa" />
          <pointLight position={[0, 0, 2]} intensity={2.0} color="#1d63ff" />

          <Suspense fallback={null}>
            <BlockchainClusterMesh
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