"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MudapediaLedgerCoreProps {
  isReady: boolean;
  isTouchDevice: boolean;
  prefersReducedMotion: boolean;
}

export function MudapediaLedgerCore({
  isReady,
  isTouchDevice,
  prefersReducedMotion,
}: MudapediaLedgerCoreProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const upperBlockRef = useRef<THREE.Group>(null);
  const lowerBlockRef = useRef<THREE.Group>(null);

  // Progress animasi masuk (0 -> 1)
  const entranceProgress = useRef(0);

  // Geometri tepi presisi (EdgesGeometry) tanpa dependency eksternal
  const edgesData = useMemo(() => {
    const mainBox = new THREE.BoxGeometry(1.35, 2.35, 1.35);
    const wingBox = new THREE.BoxGeometry(0.55, 1.45, 0.55);
    const coreOcta = new THREE.OctahedronGeometry(0.52, 0);
    const frameRing = new THREE.BoxGeometry(2.65, 0.06, 2.65);

    return {
      mainEdges: new THREE.EdgesGeometry(mainBox),
      wingEdges: new THREE.EdgesGeometry(wingBox),
      coreEdges: new THREE.EdgesGeometry(coreOcta),
      ringEdges: new THREE.EdgesGeometry(frameRing),
    };
  }, []);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    // 1. Kamera bergerak mundur secara perlahan saat Hero muncul
    if (isReady && !prefersReducedMotion) {
      entranceProgress.current = THREE.MathUtils.lerp(
        entranceProgress.current,
        1,
        clampedDelta * 1.4
      );
    } else if (prefersReducedMotion) {
      entranceProgress.current = 1;
    }

    const t = entranceProgress.current;
    // Camera pullback dari z = 5.4 ke z = 7.4
    const targetCameraZ = THREE.MathUtils.lerp(5.4, 7.4, t);
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCameraZ,
      clampedDelta * 3
    );

    if (!rootGroupRef.current) return;

    // 2. Kemunculan skala objek secara perlahan
    const targetScale = THREE.MathUtils.lerp(0.84, 1, t);
    rootGroupRef.current.scale.setScalar(targetScale);

    // 3. Rotasi elegan & interaksi pointer yang halus
    if (!prefersReducedMotion) {
      const pointerX = isTouchDevice ? 0 : state.pointer.x;
      const pointerY = isTouchDevice ? 0 : state.pointer.y;

      const baseRotationY = elapsed * 0.16;
      const targetRotY = baseRotationY + pointerX * 0.35;
      const targetRotX = 0.18 - pointerY * 0.22;

      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        targetRotY,
        clampedDelta * 2.5
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        clampedDelta * 2.5
      );

      // Pergerakan bernapas modular antar-blok
      if (upperBlockRef.current && lowerBlockRef.current) {
        const pulse = Math.sin(elapsed * 0.9) * 0.06;
        upperBlockRef.current.position.y = 0.42 + pulse;
        lowerBlockRef.current.position.y = -0.42 - pulse;
      }

      if (outerRingRef.current) {
        outerRingRef.current.rotation.y = -elapsed * 0.24;
        outerRingRef.current.rotation.z = Math.sin(elapsed * 0.5) * 0.12;
      }

      if (innerCoreRef.current) {
        innerCoreRef.current.rotation.y = elapsed * 0.55;
        innerCoreRef.current.rotation.x = elapsed * 0.35;
      }
    }
  });

  // Posisi responsif: sedikit ke kanan pada layar desktop lebar, terpusat pada layar sempit
  const desktopOffsetX = isTouchDevice ? 0 : 1.15;

  return (
    <group ref={rootGroupRef} position={[desktopOffsetX, -0.05, 0]}>
      {/* Pilar Monolit Obsidian Utama */}
      <group>
        <mesh>
          <boxGeometry args={[1.35, 2.35, 1.35]} />
          <meshStandardMaterial
            color="#070b14"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>
        <lineSegments geometry={edgesData.mainEdges}>
          <lineBasicMaterial color="#1d63ff" transparent opacity={0.55} />
        </lineSegments>
      </group>

      {/* Modul Kriptografi Atas (Interlocking Block) */}
      <group ref={upperBlockRef} position={[0.62, 0.42, 0.52]}>
        <mesh>
          <boxGeometry args={[0.55, 1.45, 0.55]} />
          <meshStandardMaterial
            color="#0b1120"
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <lineSegments geometry={edgesData.wingEdges}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.65} />
        </lineSegments>
      </group>

      {/* Modul Kriptografi Bawah (Counterweight Block) */}
      <group ref={lowerBlockRef} position={[-0.62, -0.42, -0.52]}>
        <mesh>
          <boxGeometry args={[0.55, 1.45, 0.55]} />
          <meshStandardMaterial
            color="#0b1120"
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <lineSegments geometry={edgesData.wingEdges}>
          <lineBasicMaterial color="#1d63ff" transparent opacity={0.65} />
        </lineSegments>
      </group>

      {/* Cincin Arsitektural Pengorbit (Ledger Frame) */}
      <group ref={outerRingRef} rotation={[0.35, 0.4, -0.22]}>
        <mesh>
          <boxGeometry args={[2.65, 0.06, 2.65]} />
          <meshStandardMaterial
            color="#090f1d"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
        <lineSegments geometry={edgesData.ringEdges}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.45} />
        </lineSegments>
      </group>

      {/* Inti Ledger Biru (Cryptographic Core) */}
      <group position={[0, 0, 0.88]}>
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial
            color="#1d63ff"
            emissive="#1d63ff"
            emissiveIntensity={1.45}
            metalness={0.3}
            roughness={0.15}
          />
        </mesh>
        <lineSegments geometry={edgesData.coreEdges}>
          <lineBasicMaterial color="#93c5fd" transparent opacity={0.9} />
        </lineSegments>
      </group>
    </group>
  );
}