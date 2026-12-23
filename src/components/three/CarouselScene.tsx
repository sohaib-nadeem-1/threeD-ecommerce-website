"use client";

import { MeshReflectorMaterial } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import * as THREE from "three";
import type { SceneQuality } from "@/hooks/useSceneQuality";
import type { ModelKind, Product } from "@/types";
import { LightPool, Particles } from "./Particles";
import { ProductModel } from "./ProductModel";
import { StudioLights } from "./StudioLights";

const RADIUS = 4.6;
const FLOOR = -1.42;

/** Evens out apparent size, since a laptop is wider than a watch. */
const display: Partial<Record<ModelKind, { scale: number; yaw: number; pitch?: number }>> = {
  phone: { scale: 0.98, yaw: -0.42 },
  overEar: { scale: 1, yaw: -0.55 },
  camera: { scale: 0.92, yaw: -0.5 },
  watchRound: { scale: 0.98, yaw: -0.5 },
  laptop: { scale: 0.82, yaw: -0.5, pitch: 0.12 },
  controller: { scale: 0.82, yaw: -0.35, pitch: -0.2 },
  column: { scale: 0.98, yaw: -0.5 },
  tablet: { scale: 0.86, yaw: -0.45 },
};

function RingItem({ product, slot, angle }: { product: Product; slot: number; angle: RefObject<number> }) {
  const anchor = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const { scale = 0.9, yaw = -0.45, pitch = 0 } = display[product.model] ?? {};

  useFrame(({ clock, pointer }) => {
    if (!anchor.current || !body.current) return;
    const a = THREE.MathUtils.degToRad(angle.current) + slot;
    const front = Math.max(0, Math.cos(a));
    const focus = front ** 6;
    anchor.current.position.set(Math.sin(a) * RADIUS, 0, Math.cos(a) * RADIUS);
    anchor.current.scale.setScalar(scale * (0.72 + 0.42 * focus));
    const t = clock.elapsedTime;
    // Side products turn with the ring; the front one settles towards the viewer and sways.
    body.current.rotation.y = yaw + a * 0.55 * (a > Math.PI ? 0 : 1) + focus * (Math.sin(t * 0.5) * 0.22 + pointer.x * 0.35);
    body.current.rotation.x = pitch + focus * -pointer.y * 0.12;
    body.current.position.y = focus * (0.12 + Math.sin(t * 0.9) * 0.05);
  });

  return (
    <group ref={anchor}>
      <group ref={body}>
        <ProductModel product={product} />
      </group>
    </group>
  );
}

function Floor({ reflective }: { reflective: boolean }) {
  return (
    <group rotation-x={-Math.PI / 2} position-y={FLOOR}>
      <mesh>
        <circleGeometry args={[16, 72]} />
        {reflective ? (
          <MeshReflectorMaterial
            resolution={512}
            blur={[260, 80]}
            mixBlur={1}
            mixStrength={9}
            mixContrast={1}
            depthScale={0.6}
            minDepthThreshold={0.3}
            maxDepthThreshold={1.2}
            roughness={0.85}
            metalness={0.6}
            color="#0b0c11"
          />
        ) : (
          <meshStandardMaterial color="#08090c" roughness={0.55} metalness={0.4} />
        )}
      </mesh>
      <mesh position-z={0.004}>
        <ringGeometry args={[RADIUS - 0.008, RADIUS + 0.008, 160]} />
        <meshBasicMaterial color="#5570ff" transparent opacity={0.75} toneMapped={false} />
      </mesh>
      <mesh position={[0, -RADIUS, 0.006]}>
        <ringGeometry args={[1.42, 1.445, 96]} />
        <meshBasicMaterial color="#b9a0ff" toneMapped={false} />
      </mesh>
    </group>
  );
}

function Rig() {
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  useFrame(({ camera, pointer }, delta) => {
    // Step back on narrow screens so the front product always fits.
    const distance = RADIUS + THREE.MathUtils.clamp(7.3 * (1.15 / Math.min(1.15, width / height)), 7.3, 11.5);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.7, 3, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 1.15 + pointer.y * 0.25, 3, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, distance, 4, delta);
    camera.lookAt(0, -0.22, RADIUS * 0.55);
  });
  return null;
}

export function CarouselScene({
  products,
  angle,
  quality,
  active,
}: {
  products: Product[];
  angle: RefObject<number>;
  quality: SceneQuality;
  active: boolean;
}) {
  const high = quality === "high";
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={high ? [1, 1.75] : [1, 1.4]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 27, position: [0, 1.15, RADIUS + 7.3] }}
      style={{ touchAction: "pan-y" }}
    >
      <color attach="background" args={["#050507"]} />
      <fog attach="fog" args={["#050507", 8.2, 16.5]} />
      <StudioLights />
      <LightPool color="#2e6bff" position={[-3.4, 0.8, -5]} scale={[11, 8, 1]} opacity={0.3} />
      <LightPool color="#8b45ff" position={[3.6, 0.4, -5]} scale={[11, 8, 1]} opacity={0.28} />
      <Particles count={high ? 240 : 90} spread={[14, 6, 14]} />
      <Floor reflective={high} />
      {products.map((product, i) => (
        <RingItem key={product.id} product={product} slot={(i / products.length) * Math.PI * 2} angle={angle} />
      ))}
      <Rig />
    </Canvas>
  );
}
