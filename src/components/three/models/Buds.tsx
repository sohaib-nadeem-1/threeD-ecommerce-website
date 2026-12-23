import { useMemo } from "react";
import * as THREE from "three";
import { slab } from "../geometry";
import { Glass, Matte, Metal, Seam } from "../materials";
import type { ModelProps } from "./types";

function Bud({ color, side }: ModelProps & { side: -1 | 1 }) {
  return (
    <group scale-x={side}>
      <mesh scale={[1, 1.02, 0.86]} castShadow>
        <sphereGeometry args={[0.235, 48, 36]} />
        <Glass color={color.hex} roughness={0.22} />
      </mesh>
      <mesh position={[-0.17, 0.05, 0.07]} rotation={[0, 0.35, 1.25]}>
        <capsuleGeometry args={[0.105, 0.12, 12, 32]} />
        <Matte color="#0c0d10" roughness={0.9} />
      </mesh>
      <mesh position={[0.09, -0.33, 0]} rotation-z={0.12} scale-z={0.72}>
        <capsuleGeometry args={[0.078, 0.44, 12, 32]} />
        <Glass color={color.hex} roughness={0.22} />
      </mesh>
      <mesh position={[0.162, -0.34, 0]} rotation-z={0.12}>
        <capsuleGeometry args={[0.012, 0.32, 6, 12]} />
        <Seam />
      </mesh>
      <mesh position={[0.125, -0.625, 0]} rotation-z={0.12} scale-z={0.72}>
        <cylinderGeometry args={[0.062, 0.05, 0.05, 32]} />
        <Metal color={color.trim} />
      </mesh>
    </group>
  );
}

export function Buds({ color }: ModelProps) {
  const geo = useMemo(
    () => ({
      half: slab(1.5, 0.52, 0.72, 0.24, 0.17, 12),
      inner: slab(1.36, 0.58, 0.02, 0.22, 0.004, 2),
      hinge: new THREE.CapsuleGeometry(0.03, 0.5, 6, 16),
      light: new THREE.CapsuleGeometry(0.01, 0.16, 4, 10),
    }),
    [],
  );

  return (
    <group position-y={-0.1} scale={1.12}>
      <group position={[0, -0.62, 0]}>
        <mesh geometry={geo.half} castShadow>
          <Metal color={color.hex} roughness={0.36} />
        </mesh>
        <mesh geometry={geo.inner} rotation-x={-Math.PI / 2} position-y={0.253}>
          <Matte color="#08090b" />
        </mesh>
        <mesh geometry={geo.light} rotation-z={Math.PI / 2} position={[0, -0.02, 0.362]}>
          <Seam />
        </mesh>
        <mesh geometry={geo.hinge} rotation-z={Math.PI / 2} position={[0, 0.25, -0.34]}>
          <Metal color={color.trim} />
        </mesh>
        <group position={[0, 0.27, -0.34]} rotation-x={-1.25}>
          <mesh geometry={geo.half} position={[0, 0.12, 0.34]} scale={[1, 0.46, 1]}>
            <Metal color={color.hex} roughness={0.36} />
          </mesh>
        </group>
      </group>
      <group position={[-0.4, 0.55, 0.12]} rotation={[0.1, 0.5, 0.16]}>
        <Bud color={color} side={-1} />
      </group>
      <group position={[0.4, 0.68, 0.12]} rotation={[0.1, -0.5, -0.16]}>
        <Bud color={color} side={1} />
      </group>
    </group>
  );
}
