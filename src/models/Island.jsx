/**
 * IMPORTANT: Loading glTF models into a Three.js scene is a lot of work.
 * Before we can configure or animate our model’s meshes, we need to iterate through
 * each part of our model’s meshes and save them separately.
 *
 * But luckily there is an app that turns gltf or glb files into jsx components
 * For this model, visit https://gltf.pmnd.rs/
 * And get the code. And then add the rest of the things.
 * YOU DON'T HAVE TO WRITE EVERYTHING FROM SCRATCH
 */

import { a } from "@react-spring/three";
import { useEffect, useRef } from "react";
import { Html, useGLTF } from "@react-three/drei";
import { Vector3 } from "three";
import { useFrame, useThree } from "@react-three/fiber";

import "./draco";
import islandScene from "../assets/3d/island.glb?url";

// Clickable markers that sit on the island and jump straight to a page.
// Positions are in the island's own coordinates, so they turn with it.
const landmarks = [
  { label: "About", to: "/about", position: [8, 8, -1.5] },
  { label: "Projects", to: "/projects", position: [2, 12, -20] },
  { label: "Videos", to: "/videos", position: [0, 11, 14] },
  { label: "Contact", to: "/contact", position: [2, 4, 44] },
];

const worldPosition = new Vector3();
const centerPosition = new Vector3();

const Landmark = ({ label, position, onSelect }) => {
  const anchorRef = useRef();
  const buttonRef = useRef();

  // Hide a marker while its landmark is on the far side of the island.
  useFrame(() => {
    if (!anchorRef.current || !buttonRef.current) return;
    anchorRef.current.getWorldPosition(worldPosition);
    const parent = anchorRef.current.parent;
    if (!parent) return;
    parent.getWorldPosition(centerPosition);
    // Landmarks near the middle get hidden by the house sooner than ones on the rim.
    const reach = Math.hypot(position[0], position[2]) * 0.7;
    const visible = worldPosition.z > centerPosition.z - reach;
    buttonRef.current.style.opacity = visible ? 1 : 0;
    buttonRef.current.style.visibility = visible ? "visible" : "hidden";
  });

  return (
    <group ref={anchorRef} position={position}>
      <Html center zIndexRange={[5, 0]}>
        <button
          ref={buttonRef}
          type="button"
          onClick={onSelect}
          onPointerDown={(event) => event.stopPropagation()}
          className="landmark"
          aria-label={`Go to ${label}`}
        >
          <span className="landmark-dot" aria-hidden="true" />
          <span className="landmark-label">{label}</span>
        </button>
      </Html>
    </group>
  );
};

const Island = ({
  isRotating,
  setIsRotating,
  setCurrentStage,
  currentFocusPoint,
  onNavigate,
  isDark,
  ...props
}) => {
  const islandRef = useRef();
  const { gl, viewport } = useThree();
  const { nodes, materials } = useGLTF(islandScene);
  const lastX = useRef(0);
  const rotationSpeed = useRef(0);
  const dampingFactor = 0.95;


  const handlePointerDown = (event) => {
    event.stopPropagation();
    event.preventDefault();
    setIsRotating(true);
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    lastX.current = clientX;
  };

  const handlePointerUp = (event) => {
    event.stopPropagation();
    event.preventDefault();
    setIsRotating(false);
  };

  const handlePointerMove = (event) => {
    event.stopPropagation();
    event.preventDefault();
    if (isRotating) {
      const clientX = event.touches ? event.touches[0].clientX : event.clientX;
      const delta = (clientX - lastX.current) / viewport.width;

      islandRef.current.rotation.y += delta * 0.01 * Math.PI;
      lastX.current = clientX;
      rotationSpeed.current = delta * 0.01 * Math.PI;
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      if (!isRotating) setIsRotating(true);
      islandRef.current.rotation.y += 0.01 * Math.PI;
      rotationSpeed.current = 0.007;
    } else if (event.key === "ArrowRight") {
      if (!isRotating) setIsRotating(true);

      islandRef.current.rotation.y -= 0.01 * Math.PI;
      rotationSpeed.current = -0.007;
    }
  };

  const handleKeyUp = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      setIsRotating(false);
    }
  };

  useFrame((_, delta) => {
    if (!isRotating) {
      rotationSpeed.current *= dampingFactor;

      if (Math.abs(rotationSpeed.current) < 0.001) {
        rotationSpeed.current = 0;
      }

      islandRef.current.rotation.y += rotationSpeed.current;
    } else {
      // Rotate island at same speed as sky when dragging
      islandRef.current.rotation.y -= 0.25 * delta;
      const rotation = islandRef.current.rotation.y;

      const normalizedRotation =
        ((rotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

      // Each stage owns a continuous slice of the turn, so there is always
      // a card on screen wherever the island stops.
      if (normalizedRotation >= 0.2 && normalizedRotation < 1.8) {
        setCurrentStage(3);
      } else if (normalizedRotation >= 1.8 && normalizedRotation < 3.4) {
        setCurrentStage(2);
      } else if (normalizedRotation >= 3.4 && normalizedRotation < 5.2) {
        setCurrentStage(1);
      } else {
        setCurrentStage(4);
      }
    }
  });
  
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    return () => {
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, [gl, handlePointerDown, handlePointerUp, handlePointerMove]);

  // This function is called on each frame update
  

  return (
    <a.group ref={islandRef} {...props}>
      {onNavigate &&
        landmarks.map((landmark) => (
          <Landmark key={landmark.to} {...landmark} onSelect={() => onNavigate(landmark.to)} />
        ))}
      {isDark && (
        <>
          <pointLight position={[0, 6, 12]} color="#ffb347" intensity={900} distance={45} />
          <pointLight position={[16, 5, 8]} color="#ffc266" intensity={500} distance={30} />
          <pointLight position={[-14, 5, 10]} color="#ffc266" intensity={500} distance={30} />
        </>
      )}
      <mesh
        geometry={nodes.polySurface944_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface945_tree1_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface946_tree2_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface947_tree1_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface948_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface949_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.pCube11_rocks1_0.geometry}
        material={materials.PaletteMaterial001}
      />
    </a.group>
  );
}

export default Island;