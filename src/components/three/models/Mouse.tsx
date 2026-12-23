import { useMemo } from "react";
import * as THREE from "three";
import { Matte, Metal, Seam } from "../materials";
import type { ModelProps } from "./types";

const LENGTH = 1.05;
const WIDTH = 0.56;
const HEIGHT = 0.62;

/** Point on the shell. u runs nose to tail, v runs left to right over the top. */
function shellPoint(u: number, v: number, lift = 0) {
  const theta = u * Math.PI;
  const phi = v * Math.PI;
  const soft = (n: number, power: number) => Math.sign(n) * Math.pow(Math.abs(n), power);
  const ring = Math.pow(Math.sin(theta), 0.62);
  const waist = 1 - 0.13 * Math.exp(-Math.pow((u - 0.48) / 0.16, 2));
  const hump = 0.62 + 0.4 * Math.sin(Math.PI * Math.pow(u, 0.72));
  return new THREE.Vector3(
    -soft(Math.cos(phi), 0.8) * WIDTH * ring * waist * (1 + lift),
    Math.pow(Math.sin(phi), 0.72) * HEIGHT * ring * hump * (1 + lift),
    soft(Math.cos(theta), 0.9) * LENGTH * (1 + lift * 0.4),
  );
}

function shellGeometry(rows = 72, columns = 56) {
  const positions: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= rows; i++)
    for (let j = 0; j <= columns; j++) positions.push(...shellPoint(i / rows, j / columns));
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < columns; j++) {
      const a = i * (columns + 1) + j;
      const b = a + columns + 1;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

const groove = (points: THREE.Vector3[], radius: number) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 80, radius, 8);

const range = (count: number, map: (t: number) => THREE.Vector3) =>
  Array.from({ length: count }, (_, i) => map(i / (count - 1)));

export function Mouse({ color }: ModelProps) {
  const geo = useMemo(
    () => ({
      shell: shellGeometry(),
      split: groove(range(24, (t) => shellPoint(0.05 + t * 0.4, 0.5)), 0.011),
      cross: groove(range(30, (t) => shellPoint(0.45, 0.06 + t * 0.88)), 0.008),
      light: groove(range(30, (t) => shellPoint(0.08 + t * 0.84, 0.055, 0.004)), 0.009),
      lightRight: groove(range(30, (t) => shellPoint(0.08 + t * 0.84, 0.945, 0.004)), 0.009),
      side: groove(range(16, (t) => shellPoint(0.36 + t * 0.2, 0.17)), 0.028),
    }),
    [],
  );
  const wheel = shellPoint(0.24, 0.5);

  return (
    <group position-y={-0.3} scale={1.12} rotation-y={Math.PI}>
      <group rotation-y={Math.PI}>
        <mesh geometry={geo.shell} castShadow>
          <Matte color={color.hex} roughness={0.42} metalness={0.25} clearcoat={0.35} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={geo.split}>
          <meshBasicMaterial color="#000" />
        </mesh>
        <mesh geometry={geo.cross}>
          <meshBasicMaterial color="#000" />
        </mesh>
        <mesh geometry={geo.light}>
          <Seam />
        </mesh>
        <mesh geometry={geo.lightRight}>
          <Seam color="#8b5bff" />
        </mesh>
        <mesh geometry={geo.side}>
          <Metal color={color.trim} />
        </mesh>
        <group position={[0, wheel.y - 0.055, wheel.z]} rotation-z={Math.PI / 2}>
          <mesh>
            <cylinderGeometry args={[0.13, 0.13, 0.085, 40]} />
            <Matte color="#0a0b0d" />
          </mesh>
          <mesh rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.13, 0.012, 10, 48]} />
            <Metal color={color.trim} roughness={0.15} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
