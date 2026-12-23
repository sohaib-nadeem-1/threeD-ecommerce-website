import * as THREE from "three";
import type { ThreeElements } from "@react-three/fiber";

type Extra = Omit<ThreeElements["meshPhysicalMaterial"], "args">;

/** Bead-blasted metal. */
export const Metal = ({ color, ...rest }: Extra) => (
  <meshPhysicalMaterial color={color} metalness={0.92} roughness={0.32} {...rest} />
);

/** Tinted glass with a clear top coat. */
export const Glass = ({ color = "#050608", ...rest }: Extra) => (
  <meshPhysicalMaterial
    color={color}
    metalness={0.25}
    roughness={0.16}
    clearcoat={1}
    clearcoatRoughness={0.04}
    {...rest}
  />
);

/** Soft-touch polymer, rubber and leather. */
export const Matte = ({ color = "#101114", ...rest }: Extra) => (
  <meshPhysicalMaterial color={color} metalness={0.05} roughness={0.72} sheen={0.35} {...rest} />
);

/** Self-lit display. Tone mapping is skipped so the picture stays true. */
export const Screen = ({ map }: { map: THREE.Texture }) => (
  <meshBasicMaterial map={map} toneMapped={false} />
);

/** The thin line of light every NEXORA product carries. */
export const Seam = ({ color = "#5b8cff" }: { color?: string }) => (
  <meshBasicMaterial color={color} toneMapped={false} />
);

/** Camera lens: black barrel, coated front element, highlight ring. */
export function Lens({
  radius,
  depth = 0.05,
  ring = "#8d929c",
  ...rest
}: { radius: number; depth?: number; ring?: string } & ThreeElements["group"]) {
  return (
    <group {...rest}>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[radius, radius * 1.04, depth, 48]} />
        <Metal color={ring} roughness={0.22} />
      </mesh>
      <mesh position-z={depth / 2 + 0.001}>
        <circleGeometry args={[radius * 0.88, 48]} />
        <Glass color="#020203" />
      </mesh>
      <mesh position-z={depth / 2 + 0.003}>
        <ringGeometry args={[radius * 0.5, radius * 0.56, 48]} />
        <Metal color="#2b2f3a" />
      </mesh>
      <mesh position-z={depth / 2 - radius * 0.28} scale-z={0.7}>
        <sphereGeometry args={[radius * 0.46, 32, 24]} />
        <meshPhysicalMaterial
          color="#120a2e"
          metalness={0.6}
          roughness={0.05}
          clearcoat={1}
          iridescence={1}
          iridescenceIOR={1.7}
        />
      </mesh>
    </group>
  );
}
