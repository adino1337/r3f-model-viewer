import { useEffect, useState, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface ModelProps {
  url: string;
  part: string;
}

export default function Model({ url, part }: ModelProps) {
  const { scene } = useGLTF(url);
  const [isEmissiveOn, setIsEmissiveOn] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const originalMaterials = useRef<Record<string, THREE.Material>>({});

  useEffect(() => {
    if (!part) return;

    const mesh = scene.getObjectByName(part);

    if (mesh && mesh instanceof THREE.Mesh) {
      if (!originalMaterials.current[part]) {
        originalMaterials.current[part] = mesh.material.clone();
      }

      const emissiveMat = new THREE.MeshStandardMaterial({
        emissive: new THREE.Color(0xffe417),
        emissiveIntensity: 0,
        color: (mesh.material as THREE.MeshStandardMaterial).color,
        map: (mesh.material as THREE.MeshStandardMaterial).map ?? null,
      });

      mesh.material = emissiveMat;

      intervalRef.current = setInterval(() => {
        setIsEmissiveOn((prev) => !prev);
      }, 500);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      Object.entries(originalMaterials.current).forEach(([key, material]) => {
        const obj = scene.getObjectByName(key);
        if (obj && obj instanceof THREE.Mesh) {
          obj.material = material;
        }
      });

      originalMaterials.current = {};
      setIsEmissiveOn(false);
    };
  }, [part, scene]);

  useEffect(() => {
    if (!part) return;

    const mesh = scene.getObjectByName(part);

    if (mesh && mesh instanceof THREE.Mesh) {
      const material = mesh.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = isEmissiveOn ? 2 : 0;
      material.needsUpdate = true;
    }
  }, [isEmissiveOn, part, scene]);

  return <primitive object={scene} />;
}
