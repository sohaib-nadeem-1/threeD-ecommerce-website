"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { glowSprite, poolSprite } from "./textures";

const palette = ["#3d7bff", "#9a5cff", "#d3d8e3", "#ffffff"].map((hex) => new THREE.Color(hex));

/** Deterministic pseudo-random, so renders stay pure. */
const noise = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

export function Particles({ count, spread = [13, 7, 7] }: { count: number; spread?: [number, number, number] }) {
  const ref = useRef<THREE.Points>(null);
  const [sx, sy, sz] = spread;
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions.set(
        [(noise(i + 1) - 0.5) * sx, (noise(i + 311) - 0.5) * sy, (noise(i + 733) - 0.6) * sz],
        i * 3,
      );
      const color = palette[Math.floor(noise(i + 97) * palette.length)];
      const dim = 0.25 + noise(i + 541) * 0.75;
      colors.set([color.r * dim, color.g * dim, color.b * dim], i * 3);
    }
    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    result.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return result;
  }, [count, sx, sy, sz]);

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.y = Math.sin(t * 0.12) * 0.35;
    ref.current.rotation.y = t * 0.012 + pointer.x * 0.05;
    ref.current.rotation.x = -pointer.y * 0.03;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        map={glowSprite()}
        size={0.055}
        vertexColors
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/** Soft pool of coloured light behind a product. */
export function LightPool({ color, position, scale, opacity = 0.3 }: { color: string; position: [number, number, number]; scale: [number, number, number]; opacity?: number }) {
  return (
    <sprite position={position} scale={scale}>
      <spriteMaterial
        map={poolSprite()}
        color={color}
        transparent
        opacity={opacity}
        fog={false}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  );
}
