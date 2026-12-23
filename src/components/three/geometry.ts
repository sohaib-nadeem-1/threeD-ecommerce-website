import * as THREE from "three";

/** Rounded rectangle centred on the origin. */
export function roundedRect(width: number, height: number, radius: number) {
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);
  const shape = new THREE.Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.absarc(x + width - r, y + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(x + width, y + height - r);
  shape.absarc(x + width - r, y + height - r, r, 0, Math.PI / 2, false);
  shape.lineTo(x + r, y + height);
  shape.absarc(x + r, y + height - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(x, y + r);
  shape.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return shape;
}

/** Extrudes a shape with softened edges, keeping its outer size and centring it on Z. */
export function slabFromShape(shape: THREE.Shape, depth: number, bevel: number, segments = 6, curveSegments = 20) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.0001, depth - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: segments,
    curveSegments,
  });
  geometry.translate(0, 0, -(depth - bevel * 2) / 2);
  return geometry;
}

export const slab = (
  width: number,
  height: number,
  depth: number,
  radius: number,
  bevel: number,
  segments = 6,
) => slabFromShape(roundedRect(width, height, radius), depth, bevel, segments);

/** Flat rounded panel with 0–1 UVs, used for displays. */
export function panel(width: number, height: number, radius: number) {
  const geometry = new THREE.ShapeGeometry(roundedRect(width, height, radius), 20);
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / width + 0.5, position.getY(i) / height + 0.5);
  }
  return geometry;
}

/** Lathe from [radius, height] pairs. */
export const lathe = (points: [number, number][], segments = 72) =>
  new THREE.LatheGeometry(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
    segments,
  );

/** Cylinder with rounded rims, standing on Y. */
export function softCylinder(radius: number, height: number, round: number, segments = 72) {
  const points: [number, number][] = [[0, -height / 2]];
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const a = -Math.PI / 2 + (i / steps) * (Math.PI / 2);
    points.push([radius - round + Math.cos(a) * round, -height / 2 + round + Math.sin(a) * round]);
  }
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * (Math.PI / 2);
    points.push([radius - round + Math.cos(a) * round, height / 2 - round + Math.sin(a) * round]);
  }
  points.push([0, height / 2]);
  return lathe(points, segments);
}
