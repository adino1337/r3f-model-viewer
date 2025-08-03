import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Model from "./Model";

interface ModelViewer {
  part: string;
  model: string;
}

export default function ModelViewer({ part, model }: ModelViewer) {
  return (
    <Canvas camera={{ position: [0, 2, 10], fov: 50 }}>
      <ambientLight intensity={0.4} />
      <Environment preset="sunset" />
      <Suspense fallback={null}>
        <Model url={model} part={part} />
      </Suspense>
      <OrbitControls />
    </Canvas>
  );
}
