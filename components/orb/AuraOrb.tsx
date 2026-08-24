"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { AuraResult } from "@/lib/types";

interface OrbMeshProps {
  colorPalette: AuraResult["colorPalette"];
  animationStyle: AuraResult["animationStyle"];
}

const SPEED_BY_STYLE: Record<AuraResult["animationStyle"], number> = {
  calm: 0.3,
  flowing: 0.6,
  energetic: 1.4,
  sharp: 1.0,
};

const DISTORT_BY_STYLE: Record<AuraResult["animationStyle"], number> = {
  calm: 0.25,
  flowing: 0.45,
  energetic: 0.55,
  sharp: 0.15,
};

function OrbMesh({ colorPalette, animationStyle }: OrbMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const speed = SPEED_BY_STYLE[animationStyle];
  const distort = DISTORT_BY_STYLE[animationStyle];

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();

    meshRef.current.rotation.y = t * 0.2 * speed;
    meshRef.current.rotation.x = Math.sin(t * 0.15 * speed) * 0.2;

    const bob = Math.sin(t * speed) * 0.15;
    meshRef.current.position.y = bob;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.4, 64, 64]} />
      <MeshDistortMaterial
        color={colorPalette.primary}
        emissive={colorPalette.glow}
        emissiveIntensity={1.1}
        distort={distort}
        speed={speed * 1.5}
        roughness={0.05}
        metalness={0.1}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

interface AuraOrbProps {
  colorPalette: AuraResult["colorPalette"];
  animationStyle: AuraResult["animationStyle"];
}

export default function AuraOrb({ colorPalette, animationStyle }: AuraOrbProps) {
  return (
    <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
      <div
        className="pointer-events-none absolute inset-0 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${colorPalette.glow}66, transparent 70%)`,
        }}
      />

      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={0.25} />
        <pointLight position={[3, 3, 3]} intensity={2} color={colorPalette.secondary} />
        <pointLight position={[-3, -1, 2]} intensity={1.5} color={colorPalette.glow} />
        <pointLight position={[0, -3, -2]} intensity={0.8} color={colorPalette.primary} />

        <OrbMesh colorPalette={colorPalette} animationStyle={animationStyle} />

        <Sparkles
          count={50}
          scale={4.5}
          size={3}
          speed={0.3}
          color={colorPalette.glow}
        />
      </Canvas>
    </div>
  );
}