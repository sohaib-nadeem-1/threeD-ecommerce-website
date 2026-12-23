"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Rotate3d } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { SceneBoundary } from "@/components/three/SceneBoundary";
import { ProductImage } from "@/components/ui/ProductImage";
import { useSceneQuality } from "@/hooks/useSceneQuality";
import { cn, IMAGE_VIEWS, type ImageView } from "@/lib/utils";
import type { Product, ProductColor } from "@/types";
import { ZoomImage } from "./ZoomImage";

const ModelViewer = dynamic(
  () => import("@/components/three/ModelViewer").then((module) => module.ModelViewer),
  { ssr: false, loading: () => <p className="absolute inset-0 flex items-center justify-center text-mute">Loading 3D view</p> },
);

const thumb =
  "stage relative aspect-square w-20 shrink-0 overflow-hidden rounded-[4px] outline-offset-2 transition-[outline-color,opacity] outline-2 md:w-24";

export function ProductGallery({ product, color }: { product: Product; color: ProductColor }) {
  const [view, setView] = useState<ImageView | "3d">(1);
  const quality = useSceneQuality();
  const canRender3d = quality === "low" || quality === "high";

  return (
    <div className="flex flex-col gap-3">
      <div data-cursor={view === "3d" ? "Drag" : undefined} className="stage relative aspect-square overflow-hidden rounded-[4px] lg:aspect-auto lg:h-[calc(100svh-15rem)] lg:min-h-[30rem]">
        <AnimatePresence initial={false}>
          <motion.div
            key={`${view}-${view === "3d" ? "" : color.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            {view === "3d" ? (
              <SceneBoundary fallback={<ZoomImage product={product} view={1} colorId={color.id} />}>
                <ModelViewer product={product} color={color} />
              </SceneBoundary>
            ) : (
              <ZoomImage product={product} view={view} colorId={color.id} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="no-scrollbar -m-1 flex gap-3 overflow-x-auto p-1">
        {IMAGE_VIEWS.map((option) => (
          <button
            key={option}
            type="button"
            aria-label={`Photo ${option}`}
            aria-pressed={view === option}
            onClick={() => setView(option)}
            className={cn(thumb, view === option ? "outline-white" : "opacity-60 outline-transparent hover:opacity-100")}
          >
            <ProductImage product={product} view={option} colorId={color.id} sizes="96px" decorative />
          </button>
        ))}
        {canRender3d && (
          <button
            type="button"
            aria-pressed={view === "3d"}
            onClick={() => setView("3d")}
            className={cn(thumb, "flex flex-col items-center justify-center gap-1 text-xs font-semibold text-white", view === "3d" ? "outline-white" : "outline-transparent hover:bg-plate")}
          >
            <Rotate3d className="size-6" aria-hidden />
            Rotate
          </button>
        )}
      </div>
    </div>
  );
}
