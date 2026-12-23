import type { ReactElement } from "react";
import type { ModelKind, Product, ProductColor } from "@/types";
import { Buds } from "./models/Buds";
import { Camera, Compact } from "./models/Camera";
import { Controller } from "./models/Controller";
import { Fold } from "./models/Fold";
import { Keyboard } from "./models/Keyboard";
import { Laptop } from "./models/Laptop";
import { Mouse } from "./models/Mouse";
import { OverEar } from "./models/OverEar";
import { Phone } from "./models/Phone";
import { Column, Orb } from "./models/Speakers";
import { Tablet } from "./models/Tablet";
import { Watch } from "./models/Watch";
import type { ModelProps } from "./models/types";

const models: Record<ModelKind, (props: ModelProps) => ReactElement> = {
  phone: Phone,
  fold: Fold,
  laptop: Laptop,
  overEar: OverEar,
  buds: Buds,
  watchRound: (props) => <Watch {...props} square={false} />,
  watchSquare: (props) => <Watch {...props} square />,
  keyboard: Keyboard,
  mouse: Mouse,
  controller: Controller,
  camera: Camera,
  compact: Compact,
  column: Column,
  orb: Orb,
  tablet: Tablet,
};

export function ProductModel({
  product,
  color = product.colors[0],
}: {
  product: Pick<Product, "model" | "variant" | "colors">;
  color?: ProductColor;
}) {
  const Model = models[product.model];
  return <Model color={color} variant={product.variant} />;
}
