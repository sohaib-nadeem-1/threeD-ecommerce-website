import { useMemo } from "react";
import { panel, slab } from "../geometry";
import { Glass, Lens, Matte, Metal, Screen, Seam } from "../materials";
import { tabletScreen } from "../textures";
import type { ModelProps } from "./types";

const W = 2.6;
const H = 1.88;
const D = 0.06;

export function Tablet({ color }: ModelProps) {
  const geo = useMemo(
    () => ({
      frame: slab(W, H, D, 0.14, 0.018, 6),
      glass: slab(W - 0.02, H - 0.02, 0.016, 0.13, 0.006, 4),
      screen: panel(W - 0.13, H - 0.13, 0.08),
      spine: slab(0.24, 0.24, 0.04, 0.12, 0.014, 5),
      line: panel(0.014, 0.6, 0.007),
    }),
    [],
  );

  return (
    <group>
      <mesh geometry={geo.frame} castShadow>
        <Metal color={color.hex} roughness={0.34} />
      </mesh>
      <mesh geometry={geo.glass} position-z={D / 2 - 0.004}>
        <Glass />
      </mesh>
      <mesh geometry={geo.screen} position-z={D / 2 + 0.0055}>
        <Screen map={tabletScreen()} />
      </mesh>
      <group rotation-y={Math.PI} position-z={-D / 2 - 0.004}>
        <group position={[-1.08, 0.7, 0.01]}>
          <mesh geometry={geo.spine}>
            <Glass color="#07080b" />
          </mesh>
          <Lens radius={0.085} depth={0.035} position-z={0.03} ring={color.trim} />
        </group>
        <mesh geometry={geo.line} position={[-1.08, 0.2, 0.001]}>
          <Seam />
        </mesh>
      </group>
      <group position={[0.62, 0.02, 0.36]} rotation={[0.5, 0.1, -0.62]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.038, 1.5, 10, 32]} />
          <Matte color={color.trim} roughness={0.4} />
        </mesh>
        <mesh position-y={-0.83}>
          <coneGeometry args={[0.03, 0.11, 24]} />
          <Matte color="#0b0c0f" />
        </mesh>
        <mesh position-y={0.6}>
          <cylinderGeometry args={[0.0388, 0.0388, 0.02, 32]} />
          <Seam />
        </mesh>
      </group>
    </group>
  );
}
