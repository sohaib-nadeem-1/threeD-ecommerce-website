import * as THREE from "three";

const cache = new Map<string, THREE.Texture>();
const VOLT: RGB = [46, 107, 255];
const VIOLET: RGB = [139, 69, 255];
const SILVER: RGB = [214, 224, 255];
type RGB = [number, number, number];
type Draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => void;

const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const rgba = ([r, g, b]: RGB, alpha: number) => `rgba(${r | 0},${g | 0},${b | 0},${alpha})`;

function canvasTexture(key: string, width: number, height: number, draw: Draw) {
  const hit = cache.get(key);
  if (hit) return hit;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  cache.set(key, texture);
  return texture;
}

/** The NEXORA wallpaper: a folded ribbon of light drawn as a few hundred fine lines. */
function ribbon(ctx: CanvasRenderingContext2D, w: number, h: number, phase = 0, vertical = true) {
  ctx.fillStyle = "#020309";
  ctx.fillRect(0, 0, w, h);
  const long = vertical ? h : w;
  const wide = vertical ? w : h;
  const lines = 260;
  ctx.globalCompositeOperation = "lighter";
  ctx.lineWidth = Math.max(1.2, wide / 420);
  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1);
    const color = t < 0.55 ? mix(VOLT, VIOLET, t / 0.55) : mix(VIOLET, SILVER, (t - 0.55) / 0.9);
    ctx.strokeStyle = rgba(color, 0.1 + 0.5 * Math.pow(Math.sin(t * Math.PI), 2));
    ctx.beginPath();
    for (let s = 0; s <= 90; s++) {
      const u = s / 90;
      const twist = Math.sin(u * 4.2 + phase + t * 1.9);
      const across =
        wide * (0.5 + 0.3 * Math.sin(u * 3.1 + phase * 1.3) + (t - 0.5) * 0.85 * twist);
      const along = long * (u * 1.1 - 0.05);
      if (vertical) ctx.lineTo(across, along);
      else ctx.lineTo(along, across);
    }
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
}

const FONT = '"Mona Sans Variable", system-ui, sans-serif';

export const phoneScreen = () =>
  canvasTexture("phone", 720, 1536, (ctx, w, h) => {
    ribbon(ctx, w, h, 0.5);
    const shade = ctx.createLinearGradient(0, 0, 0, h);
    shade.addColorStop(0, "rgba(2,3,9,.7)");
    shade.addColorStop(0.35, "rgba(2,3,9,0)");
    shade.addColorStop(0.75, "rgba(2,3,9,0)");
    shade.addColorStop(1, "rgba(2,3,9,.75)");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = `300 190px ${FONT}`;
    ctx.fillText("9:41", w / 2, 370);
    ctx.font = `500 38px ${FONT}`;
    ctx.fillStyle = "rgba(255,255,255,.75)";
    ctx.fillText("Friday 12 June", w / 2, 170);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.fillRect(w / 2 - 110, h - 44, 220, 8);
  });

export const wideScreen = () =>
  canvasTexture("wide", 1536, 1024, (ctx, w, h) => {
    ribbon(ctx, w, h, 2.1, false);
    ctx.fillStyle = "rgba(8,10,18,.72)";
    ctx.fillRect(0, 0, w, 40);
    ctx.fillStyle = "rgba(255,255,255,.8)";
    ctx.font = `500 20px ${FONT}`;
    ctx.fillText("Studio     File     Edit     View     Window", 28, 27);
    ctx.textAlign = "right";
    ctx.fillText("Fri 9:41", w - 28, 27);
    ctx.fillStyle = "rgba(16,18,30,.78)";
    ctx.beginPath();
    ctx.roundRect(w / 2 - 300, h - 104, 600, 78, 20);
    ctx.fill();
    ["#2e6bff", "#8b45ff", "#d6e0ff", "#3f4660", "#6b8fff", "#b18bff", "#1b2140"].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.roundRect(w / 2 - 280 + i * 81, h - 92, 54, 54, 13);
      ctx.fill();
    });
  });

export const squareScreen = () =>
  canvasTexture("square", 1200, 1200, (ctx, w, h) => ribbon(ctx, w, h, 1.2));

/** A drawing in progress, so the stylus has a reason to be there. */
export const tabletScreen = () =>
  canvasTexture("tablet", 1536, 1100, (ctx, w, h) => {
    ribbon(ctx, w, h, 3.4, false);
    ctx.fillStyle = "rgba(10,12,22,.82)";
    ctx.beginPath();
    ctx.roundRect(34, h / 2 - 270, 78, 540, 22);
    ctx.fill();
    ["#ffffff", "#2e6bff", "#8b45ff", "#d6e0ff", "#5b6380"].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(73, h / 2 - 200 + i * 100, i === 0 ? 24 : 18, 0, Math.PI * 2);
      ctx.fill();
    });
  });

export const watchFace = (square: boolean) =>
  canvasTexture(`watch-${square}`, 800, square ? 960 : 800, (ctx, w, h) => {
    const cx = w / 2;
    const cy = h / 2;
    ctx.fillStyle = "#010206";
    ctx.fillRect(0, 0, w, h);
    ctx.lineCap = "round";
    const arc = (radius: number, from: number, to: number, color: string, width: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, from, to);
      ctx.stroke();
    };
    const top = -Math.PI / 2;
    if (!square) {
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        const long = i % 5 === 0;
        ctx.strokeStyle = long ? "#e8ecf7" : "#4b5266";
        ctx.lineWidth = long ? 7 : 3;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 372, cy + Math.sin(a) * 372);
        ctx.lineTo(cx + Math.cos(a) * (long ? 334 : 350), cy + Math.sin(a) * (long ? 334 : 350));
        ctx.stroke();
      }
    }
    arc(285, 0, Math.PI * 2, "rgba(46,107,255,.2)", 26);
    arc(285, top, top + 4.6, "#2e6bff", 26);
    arc(245, 0, Math.PI * 2, "rgba(139,69,255,.2)", 26);
    arc(245, top, top + 3.3, "#8b45ff", 26);
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff";
    ctx.font = `600 150px ${FONT}`;
    ctx.fillText("10:09", cx, cy + 40);
    ctx.fillStyle = "#9aa3ba";
    ctx.font = `500 40px ${FONT}`;
    ctx.fillText("Fri 12", cx, cy - 100);
    ctx.fillText("8,214 steps", cx, cy + 120);
    if (square) {
      ctx.fillStyle = "#d6e0ff";
      ctx.fillText("21°", 100, 90);
      ctx.fillText("62%", w - 100, 90);
      ctx.fillText("Run", 100, h - 60);
      ctx.fillText("5.2 km", w - 110, h - 60);
    }
  });

export const viewfinderScreen = () =>
  canvasTexture("lcd", 960, 640, (ctx, w, h) => {
    ribbon(ctx, w, h, 4.4, false);
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = 3;
    ctx.strokeRect(w / 2 - 70, h / 2 - 70, 140, 140);
    ctx.fillStyle = "#fff";
    ctx.font = `500 34px ${FONT}`;
    ctx.fillText("1/250   f/1.8   ISO 400", 36, h - 36);
  });

/** Tight dot weave for speaker cloth. Tiles in both directions. */
export function fabricTexture(repeatX: number, repeatY: number) {
  const key = `fabric-${repeatX}-${repeatY}`;
  const texture = canvasTexture(key, 64, 64, (ctx, w, h) => {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
    for (const [x, y] of [[16, 16], [48, 48]]) {
      const hole = ctx.createRadialGradient(x, y, 2, x, y, 17);
      hole.addColorStop(0, "#000");
      hole.addColorStop(0.55, "#333");
      hole.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = hole;
      ctx.fillRect(x - 17, y - 17, 34, 34);
    }
  });
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  return texture;
}

export interface KeyCell {
  x: number;
  y: number;
  w: number;
  label: string;
}

/** Lays keyboard rows out as cells. Widths are in key units. */
export function layoutKeys(rows: [string, number][][]) {
  const total = Math.max(...rows.map((row) => row.reduce((sum, [, w]) => sum + w, 0)));
  const cells: KeyCell[] = [];
  rows.forEach((row, r) => {
    let cursor = -total / 2;
    row.forEach(([label, w]) => {
      cells.push({ x: cursor + w / 2, y: (rows.length - 1) / 2 - r, w, label });
      cursor += w;
    });
  });
  return { cells, columns: total, rows: rows.length };
}

const single = (letters: string): [string, number][] =>
  letters.split("").map((letter) => [letter, 1]);

export const KEY_LAYOUT = layoutKeys([
  [["esc", 1], ...["F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12"].map((k): [string, number] => [k, 1]), ["del", 1], ["", 1], ["", 1]],
  [...single("`1234567890-="), ["back", 2], ["home", 1]],
  [["tab", 1.5], ...single("QWERTYUIOP[]"), ["\\", 1.5], ["pgup", 1]],
  [["caps", 1.75], ...single("ASDFGHJKL;'"), ["enter", 2.25], ["pgdn", 1]],
  [["shift", 2.25], ...single("ZXCVBNM,./"), ["shift", 1.75], ["▲", 1], ["end", 1]],
  [["ctrl", 1.25], ["opt", 1.25], ["cmd", 1.25], ["", 6.25], ["fn", 1.5], ["ctrl", 1.5], ["◀", 1], ["▼", 1], ["▶", 1]],
]);

/** Transparent sheet of legends, laid over the key tops in one draw call. */
export const keyLegends = (color: string) =>
  canvasTexture(`legends-${color}`, 2048, 768, (ctx, w, h) => {
    const unitX = w / KEY_LAYOUT.columns;
    const unitY = h / KEY_LAYOUT.rows;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const { x, y, label } of KEY_LAYOUT.cells) {
      ctx.font = `600 ${label.length > 1 ? 24 : 40}px ${FONT}`;
      ctx.fillText(label, w / 2 + x * unitX, h / 2 - y * unitY);
    }
  });

/** Round soft glow used by the particle field and light pools. */
export const glowSprite = () =>
  canvasTexture("glow", 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,.55)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

/** Wide gaussian falloff for light pools, with no visible hot spot. */
export const poolSprite = () =>
  canvasTexture("pool", 256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      g.addColorStop(t, `rgba(255,255,255,${(Math.cos(t * Math.PI) + 1) ** 2 / 4})`);
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

/** Screens are drawn once, so the brand font must be ready before the first draw. */
export const loadTextureFont = () =>
  Promise.all(
    ["300 40px", "500 40px", "600 40px"].map((spec) =>
      document.fonts.load(`${spec} "Mona Sans Variable"`),
    ),
  ).catch(() => undefined);
