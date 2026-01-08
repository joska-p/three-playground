import { Canvas } from "@react-three/fiber";
import { OrbitControls, GizmoHelper, GizmoViewport } from "@react-three/drei";
import { AmbientLight } from "./lighting/AmbientLight";
import { PointLight } from "./lighting/PointLight";
import { DirectionalLight } from "./lighting/DirectionalLight";
import { SpotLight } from "./lighting/SpotLight";
import { Sample } from "./sample/Sample";

const cameraOptions = {
  position: [0, 4, 15],
  fov: 45,
} as const;

export function Scene() {
  return (
    <div className="grow">
      <Canvas camera={cameraOptions} shadows>
        <AmbientLight />
        <PointLight />
        <DirectionalLight />
        <SpotLight />
        <Sample />
        <mesh
          position={[0, -5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial />
        </mesh>
        <OrbitControls />

        <GizmoHelper alignment="bottom-left" margin={[80, 80]}>
          <GizmoViewport />
        </GizmoHelper>
      </Canvas>
    </div>
  );
}
