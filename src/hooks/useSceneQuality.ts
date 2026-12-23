import { useSyncExternalStore } from "react";

/** none: use images instead. low: phones and small laptops. high: everything on. */
export type SceneQuality = "none" | "low" | "high";

let cached: SceneQuality | null = null;

function detect(): SceneQuality {
  // ?scene=none|low|high forces a tier, which is handy for testing fallbacks.
  const forced = new URLSearchParams(window.location.search).get("scene");
  if (forced === "none" || forced === "low" || forced === "high") return forced;

  const gl = document.createElement("canvas").getContext("webgl2");
  if (!gl) return "none";
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) return "none";

  const small = window.matchMedia("(max-width: 900px), (pointer: coarse)").matches;
  return small || navigator.hardwareConcurrency <= 4 ? "low" : "high";
}

const subscribe = () => () => {};
const read = () => (cached ??= detect());

/** Null until the browser has been checked. */
export const useSceneQuality = (): SceneQuality | null =>
  useSyncExternalStore(subscribe, read, () => null);
