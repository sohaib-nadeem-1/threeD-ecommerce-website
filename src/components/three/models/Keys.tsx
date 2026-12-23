import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { slab } from "../geometry";
import { Matte } from "../materials";
import { KEY_LAYOUT, keyLegends } from "../textures";

interface KeysProps {
  width: number;
  height: number;
  /** Key travel height above the deck. */
  depth: number;
  color: string;
  legend: string;
  accents?: Record<string, string>;
  gap?: number;
}

const matrix = new THREE.Matrix4();
const tint = new THREE.Color();

/** A full keyboard in two draw calls: instanced caps and one sheet of legends. */
export function Keys({ width, height, depth, color, legend, accents, gap = 0.12 }: KeysProps) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const unitX = width / KEY_LAYOUT.columns;
  const unitY = height / KEY_LAYOUT.rows;
  const cap = useMemo(
    () =>
      slab(
        unitX * (1 - gap),
        unitY * (1 - gap),
        depth,
        unitX * 0.16,
        Math.min(unitX * 0.09, depth * 0.45),
        3,
      ),
    [unitX, unitY, depth, gap],
  );

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    KEY_LAYOUT.cells.forEach((cell, i) => {
      matrix.makeScale((cell.w - gap) / (1 - gap), 1, 1);
      matrix.setPosition(cell.x * unitX, cell.y * unitY, depth / 2);
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, tint.set(accents?.[cell.label] ?? color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [accents, color, depth, gap, unitX, unitY]);

  return (
    <group>
      <instancedMesh ref={ref} args={[cap, undefined, KEY_LAYOUT.cells.length]} castShadow>
        <Matte color="#ffffff" roughness={0.6} />
      </instancedMesh>
      <mesh position-z={depth + 0.0015}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={keyLegends(legend)} transparent toneMapped={false} depthWrite={false} />
      </mesh>
    </group>
  );
}
