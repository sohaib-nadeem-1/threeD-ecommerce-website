import { useMemo } from "react";
import * as THREE from "three";
import { softCylinder } from "../geometry";
import { Matte, Metal, Seam } from "../materials";
import { fabricTexture } from "../textures";
import type { ModelProps } from "./types";

/** Flat strap swept along a half circle. */
function bandGeometry(radius: number, width: number, thickness: number, sweep: number) {
  const shape = new THREE.Shape();
  shape.absellipse(0, 0, thickness, width, 0, Math.PI * 2, false, 0);
  const curve = new THREE.CatmullRomCurve3(
    Array.from({ length: 33 }, (_, i) => {
      const a = Math.PI / 2 + sweep / 2 - (i / 32) * sweep;
      return new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius * 1.06, 0);
    }),
  );
  return new THREE.ExtrudeGeometry(shape, {
    steps: 90,
    extrudePath: curve,
    curveSegments: 20,
    bevelEnabled: false,
  });
}

export function OverEar({ color, variant }: ModelProps) {
  const small = variant === "alt";
  const cup = small ? 0.4 : 0.5;
  const geo = useMemo(() => {
    const rad = THREE.MathUtils.degToRad;
    return {
      band: bandGeometry(0.93, small ? 0.085 : 0.13, 0.03, rad(196)),
      pad: bandGeometry(0.885, small ? 0.1 : 0.15, 0.045, rad(104)),
      shell: softCylinder(cup, 0.2, 0.075),
      cap: softCylinder(cup * 0.8, 0.05, 0.02),
      cushion: new THREE.TorusGeometry(cup * 0.76, cup * 0.27, 28, 72),
      ring: new THREE.TorusGeometry(cup * 0.835, 0.0085, 12, 96),
      arm: new THREE.CapsuleGeometry(0.034, 0.42, 8, 20),
    };
  }, [cup, small]);

  return (
    <group position-y={-0.05} scale={1.08}>
      <mesh geometry={geo.band} castShadow>
        <Metal color={color.trim} roughness={0.22} />
      </mesh>
      <mesh geometry={geo.pad}>
        <Matte color={color.hex} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.92, -0.42, 0]}>
          <mesh geometry={geo.arm} position={[side * 0.02, 0.36, 0]}>
            <Metal color={color.trim} roughness={0.16} />
          </mesh>
          <group rotation={[0, 0, side * 0.1]}>
            <mesh geometry={geo.shell} rotation-z={Math.PI / 2} castShadow>
              <Matte color={color.hex} roughness={0.5} clearcoat={0.25} />
            </mesh>
            <mesh geometry={geo.cap} rotation-z={Math.PI / 2} position-x={side * 0.092}>
              <Metal color={color.trim} roughness={0.3} />
            </mesh>
            <mesh geometry={geo.ring} rotation-y={Math.PI / 2} position-x={side * 0.099}>
              <Seam />
            </mesh>
            <mesh
              geometry={geo.cushion}
              rotation-y={Math.PI / 2}
              position-x={-side * 0.15}
              scale={[1, 1, 0.95]}
            >
              <Matte color="#0c0d10" roughness={0.85} />
            </mesh>
            <mesh rotation-y={-side * (Math.PI / 2)} position-x={-side * 0.12}>
              <circleGeometry args={[cup * 0.62, 48]} />
              <Matte color="#26282f" map={fabricTexture(18, 18)} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
