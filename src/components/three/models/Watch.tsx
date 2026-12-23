import { useMemo } from "react";
import * as THREE from "three";
import { panel, slab, slabFromShape, softCylinder } from "../geometry";
import { Glass, Matte, Metal, Screen, Seam } from "../materials";
import { watchFace } from "../textures";
import type { ModelProps } from "./types";

/** Closed loop seen from the side, extruded across the wrist. */
function strapGeometry(width: number) {
  const outer = new THREE.Shape();
  outer.absellipse(0, 0, 0.78, 0.98, 0, Math.PI * 2, false, 0);
  const inner = new THREE.Path();
  inner.absellipse(0, 0, 0.69, 0.89, 0, Math.PI * 2, true, 0);
  outer.holes.push(inner);
  const geometry = slabFromShape(outer, width, 0.025, 4, 96);
  geometry.rotateY(Math.PI / 2);
  return geometry;
}

export function Watch({ color, square }: ModelProps & { square: boolean }) {
  const geo = useMemo(
    () => ({
      strap: strapGeometry(square ? 0.62 : 0.56),
      round: softCylinder(0.68, 0.24, 0.07, 96),
      roundGlass: softCylinder(0.615, 0.05, 0.03, 96),
      bezel: new THREE.TorusGeometry(0.635, 0.024, 16, 96),
      square: slab(1.04, 1.24, 0.24, 0.3, 0.085, 10),
      squareGlass: slab(0.97, 1.17, 0.06, 0.27, 0.028, 8),
      squareScreen: panel(0.88, 1.08, 0.22),
      crown: softCylinder(0.085, 0.09, 0.02, 40),
    }),
    [square],
  );
  const edge = square ? 0.54 : 0.7;

  return (
    <group position-z={-0.35} scale={1.12}>
      <mesh geometry={geo.strap}>
        <Matte color={color.id === "silver" ? "#d5d8de" : color.hex} roughness={0.68} />
      </mesh>
      <group position-z={0.8}>
        <mesh geometry={square ? geo.square : geo.round} rotation-x={square ? 0 : Math.PI / 2} castShadow>
          <Metal color={color.trim} roughness={0.24} />
        </mesh>
        {square ? (
          <>
            <mesh geometry={geo.squareGlass} position-z={0.1}>
              <Glass />
            </mesh>
            <mesh geometry={geo.squareScreen} position-z={0.1315}>
              <Screen map={watchFace(true)} />
            </mesh>
          </>
        ) : (
          <>
            <mesh geometry={geo.roundGlass} rotation-x={Math.PI / 2} position-z={0.108}>
              <Glass />
            </mesh>
            <mesh geometry={geo.bezel} position-z={0.118}>
              <Metal color={color.hex} roughness={0.18} />
            </mesh>
            <mesh position-z={0.1345}>
              <circleGeometry args={[0.575, 72]} />
              <Screen map={watchFace(false)} />
            </mesh>
          </>
        )}
        <mesh geometry={geo.crown} rotation-z={Math.PI / 2} position={[edge, square ? 0.2 : 0, 0]}>
          <Metal color={color.trim} roughness={0.18} />
        </mesh>
        <mesh rotation-y={Math.PI / 2} position={[edge + 0.047, square ? 0.2 : 0, 0]}>
          <torusGeometry args={[0.05, 0.007, 10, 40]} />
          <Seam />
        </mesh>
      </group>
    </group>
  );
}
