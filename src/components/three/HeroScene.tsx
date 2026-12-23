"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { RefObject } from "react";
import { useRef } from "react";
import * as THREE from "three";
import { getProductBySlug } from "@/data/products";
import type { SceneQuality } from "@/hooks/useSceneQuality";
import { LightPool, Particles } from "./Particles";
import { ProductModel } from "./ProductModel";
import { StudioLights } from "./StudioLights";

const phone = getProductBySlug("nexora-n1-pro")!;
const smooth = (value: number, from: number, to: number) => THREE.MathUtils.smoothstep(value, from, to);

function HeroPhone({ progress }: { progress: RefObject<number> }) {
  const ref = useRef<THREE.Group>(null);
  const width = useThree((state) => state.viewport.width);
  const compact = width < 3.4;

  useFrame(({ clock, pointer }, delta) => {
    const group = ref.current;
    if (!group) return;
    const p = progress.current;
    const t = clock.elapsedTime;
    const intro = 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - 0.2) / 2)), 4);
    const turn = smooth(p, 0.08, 0.72);
    const damp = (from: number, to: number, speed = 5) => THREE.MathUtils.damp(from, to, speed, delta);

    group.rotation.y = damp(group.rotation.y, -0.42 + (1 - intro) * -2.6 + turn * (Math.PI + 0.02) + pointer.x * 0.28);
    group.rotation.x = damp(group.rotation.x, 0.1 - pointer.y * 0.16 + turn * 0.06);
    group.rotation.z = damp(group.rotation.z, 0.13 - turn * 0.26);
    group.position.x = damp(group.position.x, compact ? 0 : -0.14 + turn * Math.min(1.84, width * 0.21));
    group.position.y = damp(
      group.position.y,
      Math.sin(t * 0.8) * 0.05 + (compact ? 0.1 + turn * 0.5 : 0.05) - (1 - intro) * 2.4,
    );
    group.scale.setScalar(damp(group.scale.x, (compact ? 1.02 : 1.36) + turn * (compact ? 0 : 0.22)));
  });

  return (
    <group ref={ref} rotation={[0.1, -3, 0.13]} position={[0, -2.4, 0]}>
      <ProductModel product={phone} />
    </group>
  );
}

export function HeroScene({
  progress,
  quality,
  active,
}: {
  progress: RefObject<number>;
  quality: SceneQuality;
  active: boolean;
}) {
  const high = quality === "high";
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={high ? [1, 2] : [1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 28, position: [0, 0, 8] }}
      eventSource={typeof document === "undefined" ? undefined : document.body}
      eventPrefix="client"
      style={{ pointerEvents: "none" }}
    >
      <StudioLights shadows={false} />
      <LightPool color="#2e6bff" position={[-1.5, 0.4, -2]} scale={[8, 8, 1]} opacity={0.36} />
      <LightPool color="#8b45ff" position={[1.6, -0.5, -2]} scale={[8, 8, 1]} opacity={0.32} />
      <Particles count={high ? 420 : 150} />
      <HeroPhone progress={progress} />
    </Canvas>
  );
}
