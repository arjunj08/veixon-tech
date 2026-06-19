"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/**
 * Ambient Three.js particle field for the hero. Monochrome points distributed
 * in 3D for genuine depth/parallax over a single faint #3B6EF5 glow, gently
 * orbiting the center. Lazy-loaded by the hero (dynamic import, ssr:false).
 * Honors prefers-reduced-motion by rendering a single static frame
 * (frameloop="demand").
 */
function PointCloud({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, radii, angles, speeds } = useMemo(() => {
    const count =
      typeof window !== "undefined" && window.innerWidth < 768 ? 800 : 1600;
    const positions = new Float32Array(count * 3);
    const radii = new Float32Array(count);
    const angles = new Float32Array(count);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = Math.sqrt(Math.random()) * 7; // even areal density
      const a = Math.random() * Math.PI * 2;
      radii[i] = r;
      angles[i] = a;
      // gentle, slightly varied orbital speed (all same direction)
      speeds[i] = 0.03 + Math.random() * 0.06;
      positions[i * 3] = Math.cos(a) * r * 1.6; // widen x for the hero aspect
      positions[i * 3 + 1] = Math.sin(a) * r;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2; // depth
    }
    return { positions, radii, angles, speeds };
  }, []);

  useFrame((state, delta) => {
    const pts = ref.current;
    if (!pts || !animate) return;
    const attr = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const d = Math.min(delta, 0.05);
    for (let i = 0; i < radii.length; i++) {
      angles[i] += speeds[i] * d;
      const r = radii[i];
      arr[i * 3] = Math.cos(angles[i]) * r * 1.6;
      arr[i * 3 + 1] = Math.sin(angles[i]) * r;
    }
    attr.needsUpdate = true;
    // subtle depth parallax
    pts.rotation.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.12;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#f5f5f7"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
      />
    </points>
  );
}

export default function ParticleField() {
  const reduced = useReducedMotion();

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {/* single faint accent glow, slightly above center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 42%, rgba(59,110,245,0.12), transparent 70%)",
        }}
      />
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduced ? "demand" : "always"}
        style={{ position: "absolute", inset: 0 }}
      >
        <Suspense fallback={null}>
          <PointCloud animate={!reduced} />
        </Suspense>
      </Canvas>
    </div>
  );
}
