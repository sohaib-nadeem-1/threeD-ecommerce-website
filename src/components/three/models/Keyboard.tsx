import { useMemo } from "react";
import { slab, softCylinder } from "../geometry";
import { Matte, Metal, Seam } from "../materials";
import { Keys } from "./Keys";
import type { ModelProps } from "./types";

const W = 2.9;
const H = 1.24;
const ACCENTS = { esc: "#2e6bff", enter: "#8b45ff" };

export function Keyboard({ color }: ModelProps) {
  const light = color.id === "silver";
  const geo = useMemo(
    () => ({
      body: slab(W, H, 0.24, 0.11, 0.045, 8),
      light: slab(W + 0.006, H + 0.006, 0.018, 0.112, 0.006, 2),
      well: slab(W - 0.14, H - 0.16, 0.03, 0.05, 0.008, 2),
      knob: softCylinder(0.085, 0.13, 0.018, 56),
    }),
    [],
  );

  return (
    <group rotation-x={-Math.PI / 2} position-y={-0.05}>
      <mesh geometry={geo.body} castShadow receiveShadow>
        <Metal color={color.hex} roughness={0.36} />
      </mesh>
      <mesh geometry={geo.light} position-z={-0.05}>
        <Seam color="#6a5cff" />
      </mesh>
      <mesh geometry={geo.well} position-z={0.11}>
        <Matte color="#07080a" />
      </mesh>
      <group position-z={0.13}>
        <Keys
          width={W - 0.18}
          height={H - 0.2}
          depth={0.11}
          color={light ? "#e4e6eb" : "#202329"}
          legend={light ? "#30343d" : "#cfd8ee"}
          accents={ACCENTS}
          gap={0.09}
        />
      </group>
      <mesh geometry={geo.knob} rotation-x={Math.PI / 2} position={[W / 2 - 0.175, H / 2 - 0.187, 0.21]}>
        <Metal color={color.trim} roughness={0.2} />
      </mesh>
    </group>
  );
}
