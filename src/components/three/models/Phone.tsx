import { useMemo } from "react";
import { panel, slab } from "../geometry";
import { Glass, Lens, Metal, Screen, Seam } from "../materials";
import { phoneScreen } from "../textures";
import type { ModelProps } from "./types";

const W = 1.06;
const H = 2.24;
const D = 0.115;

export function Phone({ color, variant }: ModelProps) {
  const dual = variant === "alt";
  const geo = useMemo(
    () => ({
      frame: slab(W, H, D, 0.17, 0.028, 8),
      glass: slab(W - 0.03, H - 0.03, 0.03, 0.155, 0.012, 5),
      screen: panel(W - 0.075, H - 0.075, 0.135),
      pill: panel(0.2, 0.055, 0.028),
      spine: slab(0.33, dual ? 0.68 : 0.98, 0.05, 0.165, 0.016, 6),
      line: panel(0.016, dual ? 1.12 : 0.82, 0.008),
      button: slab(0.03, 0.26, 0.035, 0.014, 0.008, 3),
      buttonShort: slab(0.03, 0.15, 0.035, 0.014, 0.008, 3),
    }),
    [dual],
  );
  const lenses = dual ? [0.17, -0.17] : [0.32, 0, -0.32];
  const spineY = dual ? 0.68 : 0.53;

  return (
    <group>
      <mesh geometry={geo.frame} castShadow>
        <Metal color={color.trim} roughness={0.26} />
      </mesh>
      <mesh geometry={geo.glass} position-z={D / 2 - 0.008}>
        <Glass />
      </mesh>
      <mesh geometry={geo.screen} position-z={D / 2 + 0.0085}>
        <Screen map={phoneScreen()} />
      </mesh>
      <mesh geometry={geo.pill} position={[0, H / 2 - 0.12, D / 2 + 0.01]}>
        <meshBasicMaterial color="#000" />
      </mesh>

      <mesh geometry={geo.glass} position-z={-D / 2 + 0.008}>
        <Glass color={color.hex} roughness={0.34} metalness={0.45} />
      </mesh>
      <group rotation-y={Math.PI} position={[0, 0, -D / 2 - 0.006]}>
        <group position={[-0.28, spineY, 0.012]}>
          <mesh geometry={geo.spine}>
            <Glass color="#07080b" />
          </mesh>
          {lenses.map((y) => (
            <Lens key={y} radius={0.125} depth={0.045} position={[0, y, 0.035]} ring={color.trim} />
          ))}
        </group>
        <mesh geometry={geo.line} position={[-0.28, dual ? -0.32 : -0.47, 0.002]}>
          <Seam />
        </mesh>
      </group>

      <mesh geometry={geo.button} position={[W / 2 + 0.001, 0.3, 0]} rotation-y={Math.PI / 2}>
        <Metal color={color.trim} />
      </mesh>
      {[0.42, 0.22].map((y) => (
        <mesh key={y} geometry={geo.buttonShort} position={[-W / 2 - 0.001, y, 0]} rotation-y={Math.PI / 2}>
          <Metal color={color.trim} />
        </mesh>
      ))}
    </group>
  );
}
