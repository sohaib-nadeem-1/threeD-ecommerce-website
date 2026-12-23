import { useMemo } from "react";
import * as THREE from "three";
import { lathe, panel, slab, softCylinder } from "../geometry";
import { Glass, Matte, Metal, Screen, Seam } from "../materials";
import { viewfinderScreen } from "../textures";
import type { ModelProps } from "./types";

/** Ribbed rubber ring for zoom and focus. */
function GripRing({ radius, depth, z }: { radius: number; depth: number; z: number }) {
  const geometry = useMemo(() => {
    const ribs = 60;
    const shape = new THREE.Shape();
    for (let i = 0; i <= ribs * 4; i++) {
      const a = (i / (ribs * 4)) * Math.PI * 2;
      const r = radius + (i % 4 < 2 ? 0.014 : 0);
      if (i) shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      else shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  }, [radius, depth]);
  return (
    <mesh geometry={geometry} position-z={z}>
      <Matte color="#0a0b0d" />
    </mesh>
  );
}

function FrontGlass({ radius, z }: { radius: number; z: number }) {
  return (
    <group position-z={z}>
      <mesh>
        <circleGeometry args={[radius, 64]} />
        <meshBasicMaterial color="#020204" />
      </mesh>
      {[0.78, 0.55].map((scale, i) => (
        <mesh key={scale} position-z={0.004 + i * 0.002}>
          <torusGeometry args={[radius * scale, 0.012, 10, 64]} />
          <Metal color="#23262e" />
        </mesh>
      ))}
      <mesh scale-z={0.28}>
        <sphereGeometry args={[radius * 0.97, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          color="#1a1140"
          metalness={0.2}
          roughness={0.02}
          transparent
          opacity={0.5}
          clearcoat={1}
          iridescence={1}
          iridescenceIOR={1.9}
        />
      </mesh>
    </group>
  );
}

export function Camera({ color }: ModelProps) {
  const geo = useMemo(
    () => ({
      body: slab(2.1, 1.26, 0.52, 0.16, 0.05, 6),
      wrap: slab(2.115, 0.84, 0.535, 0.05, 0.03, 4),
      grip: slab(0.46, 1.2, 0.5, 0.18, 0.13, 10),
      prism: slab(0.74, 0.4, 0.56, 0.12, 0.05, 6),
      eyecup: slab(0.46, 0.3, 0.12, 0.08, 0.04, 5),
      dial: softCylinder(0.17, 0.13, 0.022, 56),
      shutter: softCylinder(0.085, 0.07, 0.02, 40),
      lcd: slab(1.24, 0.86, 0.04, 0.05, 0.012, 4),
      screen: panel(1.14, 0.76, 0.02),
      barrel: lathe([[0, 0], [0.56, 0], [0.56, 0.1], [0.51, 0.13], [0.51, 0.62], [0.55, 0.68], [0.55, 0.94], [0.5, 0.97], [0.47, 0.9], [0, 0.9]], 96),
      button: softCylinder(0.05, 0.04, 0.012, 28),
    }),
    [],
  );

  return (
    <group position={[0, -0.1, -0.22]}>
      <mesh geometry={geo.body} castShadow>
        <Metal color={color.hex} roughness={0.42} />
      </mesh>
      <mesh geometry={geo.wrap} position-y={-0.08}>
        <Matte color="#0b0c0f" roughness={0.9} />
      </mesh>
      <mesh geometry={geo.grip} position={[-0.86, -0.03, 0.26]} castShadow>
        <Matte color="#0b0c0f" roughness={0.88} />
      </mesh>
      <mesh geometry={geo.prism} position={[0.12, 0.74, -0.02]}>
        <Metal color={color.hex} roughness={0.4} />
      </mesh>
      <mesh geometry={geo.eyecup} position={[0.12, 0.72, -0.34]}>
        <Matte />
      </mesh>
      <mesh geometry={geo.dial} position={[0.76, 0.69, -0.02]}>
        <Metal color={color.trim} roughness={0.24} />
      </mesh>
      <mesh geometry={geo.dial} position={[-0.55, 0.68, -0.08]} scale={[0.85, 0.8, 0.85]}>
        <Metal color={color.trim} roughness={0.24} />
      </mesh>
      <mesh geometry={geo.shutter} position={[-0.87, 0.6, 0.3]} rotation-x={0.35}>
        <Metal color={color.trim} roughness={0.15} />
      </mesh>

      <group position={[0.12, -0.02, 0.24]}>
        <mesh geometry={geo.barrel} rotation-x={Math.PI / 2} castShadow>
          <Metal color={color.hex} roughness={0.34} side={THREE.DoubleSide} />
        </mesh>
        <GripRing radius={0.515} depth={0.2} z={0.38} />
        <GripRing radius={0.552} depth={0.13} z={0.75} />
        <mesh position-z={0.28}>
          <torusGeometry args={[0.513, 0.009, 10, 96]} />
          <Seam />
        </mesh>
        <FrontGlass radius={0.47} z={0.905} />
      </group>

      <mesh geometry={geo.lcd} position={[0.16, -0.1, -0.27]}>
        <Glass />
      </mesh>
      <mesh geometry={geo.screen} position={[0.16, -0.1, -0.2915]} rotation-y={Math.PI}>
        <Screen map={viewfinderScreen()} />
      </mesh>
      <mesh geometry={geo.dial} rotation-x={Math.PI / 2} position={[-0.74, -0.06, -0.24]}>
        <Metal color={color.trim} />
      </mesh>
      {[0.28, -0.4].map((y) => (
        <mesh key={y} geometry={geo.button} rotation-x={Math.PI / 2} position={[-0.74, y, -0.27]}>
          <Metal color={color.trim} />
        </mesh>
      ))}
    </group>
  );
}

export function Compact({ color }: ModelProps) {
  const geo = useMemo(
    () => ({
      body: slab(2.2, 1.24, 0.36, 0.2, 0.05, 8),
      wrap: slab(2.21, 0.78, 0.37, 0.04, 0.03, 4),
      window: slab(0.34, 0.18, 0.03, 0.04, 0.01, 4),
      dial: softCylinder(0.17, 0.1, 0.018, 56),
      shutter: softCylinder(0.1, 0.06, 0.018, 40),
      barrel: lathe([[0, 0], [0.52, 0], [0.52, 0.12], [0.47, 0.15], [0.47, 0.34], [0.43, 0.36], [0.4, 0.3], [0, 0.3]], 96),
      lcd: slab(1.36, 0.9, 0.03, 0.05, 0.01, 4),
      screen: panel(1.26, 0.8, 0.02),
    }),
    [],
  );

  return (
    <group>
      <mesh geometry={geo.body} castShadow>
        <Metal color={color.hex} roughness={0.36} />
      </mesh>
      <mesh geometry={geo.wrap} position-y={-0.06}>
        <Matte color="#0b0c0f" roughness={0.92} />
      </mesh>
      <mesh geometry={geo.window} position={[0.72, 0.45, 0.175]}>
        <Glass color="#0a0820" />
      </mesh>
      <mesh geometry={geo.dial} position={[-0.42, 0.65, 0]}>
        <Metal color={color.trim} roughness={0.24} />
      </mesh>
      <mesh geometry={geo.shutter} position={[-0.8, 0.64, 0]}>
        <Metal color={color.trim} roughness={0.16} />
      </mesh>
      <group position={[0.06, -0.06, 0.17]}>
        <mesh geometry={geo.barrel} rotation-x={Math.PI / 2}>
          <Metal color={color.hex} roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
        <GripRing radius={0.472} depth={0.1} z={0.18} />
        <mesh position-z={0.14}>
          <torusGeometry args={[0.49, 0.008, 10, 96]} />
          <Seam />
        </mesh>
        <FrontGlass radius={0.4} z={0.305} />
      </group>
      <mesh geometry={geo.lcd} position={[0.26, -0.06, -0.185]}>
        <Glass />
      </mesh>
      <mesh geometry={geo.screen} position={[0.26, -0.06, -0.2015]} rotation-y={Math.PI}>
        <Screen map={viewfinderScreen()} />
      </mesh>
    </group>
  );
}
