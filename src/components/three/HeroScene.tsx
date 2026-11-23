"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

/**
 * Procedural scene in the logo palette: an orange crescent (the logo's cradle arc), a soft
 * white sphere it holds, a grey ring, and the five coloured dots. No external model.
 */
const dots: [string, [number, number, number]][] = [
  ["#e32b26", [-2.1, -1.7, 0.3]],
  ["#f28c1c", [-1.05, -2.05, 0.5]],
  ["#1f9a52", [0, -2.2, 0.6]],
  ["#8a4bbd", [1.05, -2.05, 0.5]],
  ["#2f7fcf", [2.1, -1.7, 0.3]],
];

function Scene() {
  return (
    <>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.8}>
        <group rotation={[0, 0, 0.5]}>
          {/* Crescent: a 3/4 torus with a thick tube */}
          <mesh>
            <torusGeometry args={[1.45, 0.32, 32, 96, Math.PI * 1.35]} />
            <meshStandardMaterial color="#f28c1c" roughness={0.35} />
          </mesh>
        </group>
        <mesh position={[0.15, 0.05, 0]}>
          <sphereGeometry args={[0.95, 48, 48]} />
          <meshStandardMaterial color="#fffaf3" roughness={0.6} />
        </mesh>
        <mesh rotation={[0, 0, -0.4]}>
          <torusGeometry args={[1.95, 0.05, 16, 128]} />
          <meshStandardMaterial color="#6b6b6b" roughness={0.5} />
        </mesh>
      </Float>
      {dots.map(([c, p], i) => (
        <Float key={c} speed={1.6 + i * 0.2} floatIntensity={1.2}>
          <mesh position={p}>
            <sphereGeometry args={[0.22, 32, 32]} />
            <meshStandardMaterial color={c} roughness={0.35} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, -0.3, 6.4], fov: 45 }}
      aria-hidden
      gl={{ antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 4, 5]} intensity={1.5} />
      <Scene />
    </Canvas>
  );
}
