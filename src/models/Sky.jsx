import { useEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

import skyScene from "../assets/3d/sky.glb?url";

// 3D Model from: https://sketchfab.com/3d-models/phoenix-bird-844ba0cf144a413ea92c779f18912042
export function Sky({ isRotating, isDark }) {
  const sky = useGLTF(skyScene);
  const skyRef = useRef();

  // Night sky: tint the sky texture dark blue while dark mode is on.
  useEffect(() => {
    sky.scene.traverse((child) => {
      const material = child.isMesh && child.material;
      if (!material?.emissive) return;
      // The sky texture is drawn through the emissive channel.
      if (!material.userData.dayEmissive) {
        material.userData.dayEmissive = material.emissive.clone();
      }
      if (isDark) material.emissive.set("#2b3a78");
      else material.emissive.copy(material.userData.dayEmissive);
    });
  }, [sky, isDark]);

  // Note: Animation names can be found on the Sketchfab website where the 3D model is hosted.
  // It ensures smooth animations by making the rotation frame rate-independent.
  // 'delta' represents the time in seconds since the last frame.
  useFrame((_, delta) => {
    if (isRotating) {
      skyRef.current.rotation.y += 0.25 * delta; // Adjust the rotation speed as needed
    }
  });

  return (
    <mesh ref={skyRef}>
      <primitive object={sky.scene} />
    </mesh>
  );
}

export default Sky;