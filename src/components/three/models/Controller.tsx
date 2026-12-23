import { useMemo } from "react";
import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { panel, roundedRect, slab, slabFromShape, softCylinder } from "../geometry";
import { Glass, Matte, Metal, Seam } from "../materials";
import type { ModelProps } from "./types";

/** Outline of the pad, mirrored around the centre line. */
function padShape() {
  const s = new THREE.Shape();
  s.moveTo(0, 0.6);
  s.bezierCurveTo(0.35, 0.6, 0.5, 0.68, 0.78, 0.66);
  s.bezierCurveTo(1.12, 0.63, 1.24, 0.36, 1.33, -0.02);
  s.bezierCurveTo(1.43, -0.42, 1.48, -0.86, 1.17, -0.95);
  s.bezierCurveTo(0.9, -1.02, 0.78, -0.5, 0.46, -0.38);
  s.bezierCurveTo(0.3, -0.33, 0.15, -0.33, 0, -0.33);
  s.bezierCurveTo(-0.15, -0.33, -0.3, -0.33, -0.46, -0.38);
  s.bezierCurveTo(-0.78, -0.5, -0.9, -1.02, -1.17, -0.95);
  s.bezierCurveTo(-1.48, -0.86, -1.43, -0.42, -1.33, -0.02);
  s.bezierCurveTo(-1.24, 0.36, -1.12, 0.63, -0.78, 0.66);
  s.bezierCurveTo(-0.5, 0.68, -0.35, 0.6, 0, 0.6);
  return s;
}

function crossShape() {
  const a = 0.07;
  const b = 0.2;
  const s = new THREE.Shape();
  const points = [[-a, b], [a, b], [a, a], [b, a], [b, -a], [a, -a], [a, -b], [-a, -b], [-a, -a], [-b, -a], [-b, a], [-a, a]];
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
}

function Stick({ x, y, color, trim }: { x: number; y: number; color: string; trim: string }) {
  const cap = useMemo(() => softCylinder(0.165, 0.07, 0.03, 48), []);
  return (
    <group position={[x, y, 0.2]}>
      <mesh position-z={0.012}>
        <torusGeometry args={[0.215, 0.022, 14, 64]} />
        <Metal color={trim} roughness={0.2} />
      </mesh>
      <mesh position-z={0.006}>
        <circleGeometry args={[0.21, 48]} />
        <meshBasicMaterial color="#020203" />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position-z={0.07}>
        <cylinderGeometry args={[0.07, 0.11, 0.15, 32]} />
        <Matte color="#050607" />
      </mesh>
      <mesh geometry={cap} rotation-x={Math.PI / 2} position-z={0.165}>
        <Matte color={color} />
      </mesh>
      <mesh position-z={0.201}>
        <torusGeometry args={[0.105, 0.011, 10, 48]} />
        <Matte color="#33363e" />
      </mesh>
    </group>
  );
}

export function Controller({ color }: ModelProps) {
  const geo = useMemo(
    () => ({
      body: toCreasedNormals(slabFromShape(padShape(), 0.42, 0.17, 14, 40), 0.6),
      cross: slabFromShape(crossShape(), 0.09, 0.02, 4),
      button: softCylinder(0.068, 0.07, 0.022, 36),
      trigger: slab(0.44, 0.2, 0.3, 0.09, 0.05, 6),
      touch: slab(0.52, 0.26, 0.03, 0.05, 0.01, 4),
      line: panel(0.4, 0.014, 0.007),
      small: slabFromShape(roundedRect(0.045, 0.1, 0.022), 0.03, 0.008, 3),
    }),
    [],
  );
  const face: [number, number, string][] = [
    [0, 0.13, "#d6e0ff"],
    [0.13, 0, "#8b45ff"],
    [0, -0.13, "#2e6bff"],
    [-0.13, 0, "#6b7284"],
  ];

  return (
    <group position-y={0.16}>
      <mesh geometry={geo.body} castShadow>
        <Matte color={color.hex} roughness={0.46} clearcoat={0.3} metalness={0.15} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} geometry={geo.trigger} position={[side * 0.8, 0.62, -0.08]} rotation-z={side * -0.09}>
          <Metal color={color.trim} roughness={0.28} />
        </mesh>
      ))}
      <Stick x={-0.82} y={0.24} color="#0b0c0f" trim={color.trim} />
      <Stick x={0.4} y={-0.1} color="#0b0c0f" trim={color.trim} />
      <mesh geometry={geo.cross} position={[-0.4, -0.1, 0.225]}>
        <Metal color={color.trim} roughness={0.35} />
      </mesh>
      <group position={[0.82, 0.24, 0.225]}>
        {face.map(([x, y, tone]) => (
          <mesh key={tone} geometry={geo.button} rotation-x={Math.PI / 2} position={[x, y, 0]}>
            <Glass color={tone} roughness={0.2} />
          </mesh>
        ))}
      </group>
      <mesh geometry={geo.touch} position={[0, 0.32, 0.205]}>
        <Glass color="#07080b" />
      </mesh>
      <mesh geometry={geo.line} position={[0, 0.145, 0.213]}>
        <Seam />
      </mesh>
      {[-0.35, 0.35].map((x) => (
        <mesh key={x} geometry={geo.small} position={[x, 0.36, 0.215]}>
          <Metal color={color.trim} />
        </mesh>
      ))}
    </group>
  );
}
