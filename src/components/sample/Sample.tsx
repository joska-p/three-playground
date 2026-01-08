import { useControls } from "leva";
import { geometries } from "@/lib/geometry";
import { materials } from "@/lib/material";
import * as THREE from "three";

export function Sample() {
  const { geometry, color, material } = useControls("Object", {
    geometry: {
      label: "Geometry",
      options: geometries.reduce(
        (accumulator, currentValue) => {
          accumulator[currentValue.label] = currentValue.geometry();
          return accumulator;
        },
        {} as Record<string, THREE.BufferGeometry>,
      ),
    },
    color: {
      label: "Color",
      value: "#cccccc",
    },
    material: {
      label: "Material",
      options: materials.reduce(
        (accumulator, currentValue) => {
          accumulator[currentValue.label] = currentValue.material();
          return accumulator;
        },
        {} as Record<string, THREE.Material>,
      ),
    },
  });

  return (
    <mesh castShadow>
      <primitive object={geometry} />
      <primitive object={material} color={color} />
    </mesh>
  );
}
