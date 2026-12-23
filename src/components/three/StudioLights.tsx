import { Environment, Lightformer } from "@react-three/drei";

/**
 * The house lighting: silver softbox above, volt from the left, violet from the right.
 * Built in-scene, so no HDR file is downloaded.
 */
export function StudioLights({ shadows = false }: { shadows?: boolean }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[1.5, 5, 4]}
        intensity={2.4}
        color="#fbfbff"
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <pointLight position={[-4, 1, 2.5]} intensity={11} color="#2e6bff" />
      <pointLight position={[4, 0.5, 2]} intensity={11} color="#8b45ff" />
      <Environment resolution={512} frames={1}>
        <color attach="background" args={["#1a1c22"]} />
        <Lightformer form="rect" intensity={5.5} position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[7, 2.4, 1]} color="#f1f4ff" />
        <Lightformer form="rect" intensity={2.4} position={[1.2, 2.4, 6]} scale={[6, 1.5, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={4.2} position={[-5, 0.6, 0.2]} rotation-y={Math.PI / 2} scale={[1, 6, 1]} color="#2e6bff" />
        <Lightformer form="rect" intensity={4.2} position={[5, 0.4, 0]} rotation-y={-Math.PI / 2} scale={[1, 6, 1]} color="#8b45ff" />
        <Lightformer form="rect" intensity={2.2} position={[-2.2, 0.5, 6]} scale={[0.7, 5, 1]} color="#f4f6ff" />
        <Lightformer form="rect" intensity={0.9} position={[0, -4, 0]} rotation-x={-Math.PI / 2} scale={[10, 8, 1]} color="#8d97c4" />
        <Lightformer form="rect" intensity={2.6} position={[-3, 2, -5]} scale={[3, 3, 1]} color="#cdd8ff" />
        <Lightformer form="rect" intensity={1.8} position={[3.5, 1, -5]} scale={[2, 4, 1]} color="#a98cf5" />
      </Environment>
    </>
  );
}
