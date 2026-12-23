"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import * as THREE from "three";
import { getProductBySlug, products } from "@/data/products";
import { ProductModel } from "./ProductModel";
import { StudioLights } from "./StudioLights";
import { loadTextureFont } from "./textures";
import { shots } from "./views";

declare global {
  interface Window {
    captureShot?: (slug: string, colorId: string, view: number) => Promise<string>;
    studioProducts?: { slug: string; colors: string[] }[];
  }
}

const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));

function Capture() {
  const { gl, scene, camera } = useThree();
  const [shot, setShot] = useState({ slug: "nexora-n1-pro", colorId: "volt", view: 1 });

  useEffect(() => {
    window.studioProducts = products.map(({ slug, colors }) => ({
      slug,
      colors: colors.map((color) => color.id),
    }));
    window.captureShot = async (slug, colorId, view) => {
      flushSync(() => setShot({ slug, colorId, view }));
      await frame();
      await frame();
      gl.render(scene, camera);
      return gl.domElement.toDataURL("image/webp", 0.9);
    };
    return () => {
      delete window.captureShot;
    };
  }, [camera, gl, scene]);

  const product = getProductBySlug(shot.slug)!;
  const { rotation, zoom = 1, offset = [0, 0] } = shots[product.model][shot.view - 1];
  const [x, y, z] = rotation.map(THREE.MathUtils.degToRad);

  return (
    <group scale={zoom} position={[offset[0], offset[1], 0]}>
      <group rotation={[x, y, z]}>
        <ProductModel
          key={`${shot.slug}-${shot.colorId}`}
          product={product}
          color={product.colors.find((color) => color.id === shot.colorId)}
        />
      </group>
    </group>
  );
}

/** Development-only photo studio. Driven by scripts/render-products.mjs. */
export function StudioCapture() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    loadTextureFont().then(() => setReady(true));
  }, []);

  return (
    <div style={{ width: 1000, height: 1000 }}>
      {ready && (
        <Canvas
          frameloop="demand"
          dpr={1.6}
          gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
          camera={{ fov: 24, position: [0, 0, 7.4] }}
        >
          <StudioLights />
          <Capture />
        </Canvas>
      )}
    </div>
  );
}
