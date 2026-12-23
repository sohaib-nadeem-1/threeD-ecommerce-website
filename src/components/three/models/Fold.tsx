import { useMemo } from "react";
import * as THREE from "three";
import { panel, slab } from "../geometry";
import { Glass, Lens, Metal, Screen } from "../materials";
import { squareScreen } from "../textures";
import type { ModelProps } from "./types";

const W = 0.98;
const H = 2.0;
const D = 0.065;

/** Splits one picture across both halves of the display. */
function halfScreen(side: -1 | 1) {
  const geometry = panel(W - 0.03, H - 0.06, 0.05);
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) / 2 + (side > 0 ? 0.5 : 0));
  return geometry;
}

export function Fold({ color }: ModelProps) {
  const geo = useMemo(
    () => ({
      frame: slab(W, H, D, 0.1, 0.018, 6),
      back: slab(W - 0.03, H - 0.03, 0.02, 0.09, 0.008, 4),
      left: halfScreen(-1),
      right: halfScreen(1),
      spine: slab(0.26, 0.82, 0.045, 0.13, 0.015, 6),
    }),
    [],
  );
  const angle = THREE.MathUtils.degToRad(24);

  return (
    <group position-z={-0.12}>
      {([-1, 1] as const).map((side) => (
        <group key={side} rotation-y={-side * angle}>
          <group position-x={(side * W) / 2}>
            <mesh geometry={geo.frame} castShadow>
              <Metal color={color.trim} roughness={0.24} />
            </mesh>
            <mesh geometry={side < 0 ? geo.left : geo.right} position={[-side * 0.012, 0, D / 2 + 0.002]}>
              <Screen map={squareScreen()} />
            </mesh>
            <mesh geometry={geo.back} position-z={-D / 2 + 0.002}>
              <Glass color={side > 0 ? color.hex : "#07080b"} roughness={0.3} metalness={0.4} />
            </mesh>
            {side > 0 && (
              <group rotation-y={Math.PI} position={[0.24, 0.48, -D / 2 - 0.012]}>
                <mesh geometry={geo.spine}>
                  <Glass color="#07080b" />
                </mesh>
                {[0.27, 0, -0.27].map((y) => (
                  <Lens key={y} radius={0.1} depth={0.04} position={[0, y, 0.03]} ring={color.trim} />
                ))}
              </group>
            )}
          </group>
        </group>
      ))}
      <mesh position-z={-0.012}>
        <cylinderGeometry args={[0.036, 0.036, H - 0.02, 32]} />
        <Metal color={color.trim} roughness={0.18} />
      </mesh>
    </group>
  );
}
