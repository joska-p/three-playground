import { folder, useControls } from "leva";

export function DirectionalLight() {
  const { intensity, color, x, y, z } = useControls("Lighting", {
    Directional: folder({
      intensity: {
        value: 1,
        label: "Intensity",
        min: 0,
        max: 5,
        step: 0.1,
      },
      color: { value: "#ffffff", label: "color" },
      x: {
        value: 10,
        label: "Position X",
        min: -20,
        max: 20,
        step: 1,
      },
      y: {
        value: 10,
        label: "Position Y",
        min: -20,
        max: 20,
        step: 1,
      },
      z: {
        value: 10,
        label: "Position Z",
        min: -20,
        max: 20,
        step: 1,
      },
    }),
  });

  return (
    <directionalLight
      position={[x, y, z]}
      color={color}
      intensity={intensity}
      castShadow
    />
  );
}
