"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import type { Product, ProductColor } from "@/types";
import { ProductModel } from "./ProductModel";
import { StudioLights } from "./StudioLights";
import { shots } from "./views";

/** Drag-to-rotate view of the real model on the product page. */
export function ModelViewer({ product, color }: { product: Product; color: ProductColor }) {
  const { rotation } = shots[product.model][0];
  return (
    <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true }} camera={{ fov: 26, position: [0, 0, 7.6] }}>
      <StudioLights />
      <group rotation={[THREE.MathUtils.degToRad(rotation[0]), THREE.MathUtils.degToRad(rotation[1]), 0]}>
        <ProductModel key={color.id} product={product} color={color} />
      </group>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={1.4} minPolarAngle={0.6} maxPolarAngle={2.3} />
    </Canvas>
  );
}
