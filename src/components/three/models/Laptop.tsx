import { useMemo } from "react";
import * as THREE from "three";
import { panel, slab } from "../geometry";
import { Glass, Matte, Metal, Screen, Seam } from "../materials";
import { wideScreen } from "../textures";
import { Keys } from "./Keys";
import type { ModelProps } from "./types";

export function Laptop({ color, variant }: ModelProps) {
  const air = variant === "alt";
  const W = 2.7;
  const H = 1.78;
  const base = air ? 0.075 : 0.11;
  const geo = useMemo(
    () => ({
      deck: slab(W, H, base, 0.12, 0.028, 6),
      well: slab(W - 0.36, 0.86, 0.012, 0.03, 0.004, 2),
      pad: slab(0.98, 0.56, 0.012, 0.04, 0.004, 3),
      lid: slab(W, H, 0.05, 0.12, 0.018, 6),
      bezel: panel(W - 0.03, H - 0.03, 0.105),
      screen: panel(W - 0.12, H - 0.13, 0.07),
      mark: panel(0.5, 0.022, 0.011),
      hinge: slab(W * 0.72, 0.06, 0.06, 0.028, 0.012, 3),
    }),
    [base],
  );

  return (
    <group position={[0, -0.62, 0.1]}>
      <group rotation-x={-Math.PI / 2}>
        <mesh geometry={geo.deck} castShadow receiveShadow>
          <Metal color={color.hex} />
        </mesh>
        <mesh geometry={geo.well} position={[0, 0.24, base / 2 - 0.004]}>
          <Matte color="#08090b" />
        </mesh>
        <group position={[0, 0.24, base / 2 + 0.002]}>
          <Keys width={W - 0.42} height={0.82} depth={0.02} color="#16181d" legend="#c9d3ea" gap={0.14} />
        </group>
        <mesh geometry={geo.pad} position={[0, -0.53, base / 2 - 0.004]}>
          <Metal color={color.hex} roughness={0.2} />
        </mesh>
      </group>
      <mesh geometry={geo.hinge} position={[0, base / 2 + 0.005, -H / 2 + 0.03]}>
        <Metal color="#111216" />
      </mesh>
      <group
        position={[0, base / 2 + 0.02, -H / 2 + 0.03]}
        rotation-x={THREE.MathUtils.degToRad(-17)}
      >
        <group position-y={H / 2}>
          <mesh geometry={geo.lid} castShadow>
            <Metal color={color.hex} />
          </mesh>
          <mesh geometry={geo.bezel} position-z={0.0262}>
            <Glass />
          </mesh>
          <mesh geometry={geo.screen} position={[0, 0.012, 0.028]}>
            <Screen map={wideScreen()} />
          </mesh>
          <mesh geometry={geo.mark} position-z={-0.0262} rotation-y={Math.PI}>
            <Seam />
          </mesh>
        </group>
      </group>
    </group>
  );
}
