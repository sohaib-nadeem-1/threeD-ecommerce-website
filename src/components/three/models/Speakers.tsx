import { useMemo } from "react";
import * as THREE from "three";
import { slab, softCylinder } from "../geometry";
import { Glass, Matte, Metal, Seam } from "../materials";
import { fabricTexture } from "../textures";
import type { ModelProps } from "./types";

const cloth = (color: string) => (color === "#c9ccd3" ? "#b9bdc6" : color);

export function Column({ color }: ModelProps) {
  const geo = useMemo(
    () => ({
      cloth: slab(1.06, 1.06, 1.9, 0.38, 0.03, 4),
      ring: slab(1.09, 1.09, 0.05, 0.39, 0.015, 4),
      top: slab(1.05, 1.05, 0.07, 0.38, 0.03, 6),
      light: slab(1.1, 1.1, 0.018, 0.392, 0.006, 2),
      touch: new THREE.TorusGeometry(0.24, 0.011, 12, 80),
    }),
    [],
  );
  // Extruded sides use real-world UVs, so the weave stays square around the corners.
  const weave = fabricTexture(9, 9);

  return (
    <group rotation-x={-Math.PI / 2}>
      <mesh geometry={geo.cloth} castShadow>
        <Matte color={cloth(color.hex)} map={weave} bumpMap={weave} bumpScale={1.2} roughness={0.95} />
      </mesh>
      <mesh geometry={geo.ring} position-z={-0.95}>
        <Metal color={color.trim} />
      </mesh>
      <mesh geometry={geo.light} position-z={0.965}>
        <Seam />
      </mesh>
      <mesh geometry={geo.top} position-z={1.005}>
        <Glass color="#07080b" />
      </mesh>
      <mesh geometry={geo.touch} position-z={1.042}>
        <Seam color="#8b5bff" />
      </mesh>
    </group>
  );
}

export function Orb({ color }: ModelProps) {
  const geo = useMemo(() => {
    const cut = 0.62;
    return {
      ball: new THREE.SphereGeometry(1, 96, 64, 0, Math.PI * 2, cut, Math.PI - cut),
      face: softCylinder(Math.sin(cut) * 1.0, 0.06, 0.02, 80),
      radius: Math.sin(cut),
      height: Math.cos(cut),
      foot: softCylinder(0.52, 0.12, 0.04, 72),
    };
  }, []);
  const weave = fabricTexture(74, 38);

  return (
    <group>
      <group rotation-x={0.72}>
        <mesh geometry={geo.ball} castShadow>
          <Matte color={cloth(color.hex)} map={weave} bumpMap={weave} bumpScale={1} roughness={0.95} />
        </mesh>
        <mesh geometry={geo.face} position-y={geo.height}>
          <Glass color="#07080b" />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position-y={geo.height + 0.012}>
          <torusGeometry args={[geo.radius, 0.014, 12, 120]} />
          <Seam color="#7d6bff" />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position-y={geo.height + 0.031}>
          <torusGeometry args={[0.16, 0.009, 12, 64]} />
          <Metal color={color.trim} />
        </mesh>
      </group>
      <mesh geometry={geo.foot} position-y={-0.98}>
        <Metal color={color.trim} />
      </mesh>
    </group>
  );
}
