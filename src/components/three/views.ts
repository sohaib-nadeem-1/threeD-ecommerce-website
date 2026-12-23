import type { ModelKind } from "@/types";

export interface Shot {
  /** Euler rotation of the product, in degrees. */
  rotation: [number, number, number];
  zoom?: number;
  offset?: [number, number];
}

const view = (
  x: number,
  y: number,
  z = 0,
  zoom = 1,
  offset: [number, number] = [0, 0],
): Shot => ({ rotation: [x, y, z], zoom, offset });

/** Four studio angles per model: hero, reverse, profile, detail. */
export const shots: Record<ModelKind, [Shot, Shot, Shot, Shot]> = {
  phone: [view(8, -28, 8, 1.12), view(6, 152, -8, 1.12), view(4, 68, 6, 1.1), view(10, 146, -12, 2.5, [0.3, -1.15])],
  fold: [view(10, -26, 4, 1.05), view(8, 156, -4, 1.05), view(12, 62, 0, 1.08), view(14, 168, -8, 2.3, [0.95, -0.95])],
  laptop: [view(14, -30, 0, 0.82), view(12, 152, 0, 0.82), view(6, -78, 0, 0.9), view(38, -18, 0, 2, [0.35, 0.8])],
  overEar: [view(8, -34, 0, 1.08), view(24, 14, 0, 1.08), view(4, -84, 0, 1.08), view(6, -62, 6, 2.1, [-0.05, 0.9])],
  buds: [view(16, -20, 0, 1.12), view(10, 158, 0, 1.12), view(12, 72, 0, 1.12), view(10, -28, 4, 2.3, [0.95, -1.05])],
  watchRound: [view(12, -30, 0, 1.14), view(8, 22, 0, 1.14), view(4, -74, 0, 1.12), view(14, -34, 6, 2.1, [0.55, 0])],
  watchSquare: [view(12, -30, 0, 1.12), view(8, 22, 0, 1.12), view(4, -74, 0, 1.12), view(14, -34, 6, 2.1, [0.55, 0])],
  keyboard: [view(38, -28, 0, 0.9), view(84, 0, 0, 0.92), view(12, -62, 0, 0.98), view(40, -34, 4, 2.3, [1.2, -0.2])],
  mouse: [view(26, -38, 0, 1.18), view(20, 140, 0, 1.18), view(8, -88, 0, 1.18), view(34, -22, 0, 2.2, [0, 0.35])],
  controller: [view(-14, -24, 0, 0.94), view(-52, 0, 0, 0.94), view(6, 62, 0, 1.0), view(-22, -26, 4, 2.2, [-1.1, -0.35])],
  camera: [view(12, -32, 0, 1.02), view(10, 156, 0, 1.02), view(8, -82, 0, 1.02), view(8, -30, 0, 1.9, [0.4, 0.1])],
  compact: [view(12, -30, 0, 1.04), view(10, 156, 0, 1.04), view(24, -64, 0, 1.04), view(14, -30, 0, 2, [0.1, 0.1])],
  column: [view(18, -34, 0, 1.12), view(4, 0, 0, 1.12), view(56, -24, 0, 1.12), view(34, -30, 0, 2.2, [0, -1.35])],
  orb: [view(8, -26, 0, 1.12), view(4, 118, 0, 1.12), view(4, -84, 0, 1.12), view(16, -22, 0, 2, [0, -0.75])],
  tablet: [view(12, -30, 2, 1.02), view(8, 154, 0, 1.02), view(8, -66, 0, 1.05), view(20, -26, 6, 2.1, [-0.5, 0.4])],
};
