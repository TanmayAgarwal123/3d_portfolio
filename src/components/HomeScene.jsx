import { Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars, useProgress } from '@react-three/drei'
import Island from '../models/Island';
import Sky from '../models/Sky';
import Bird from '../models/Bird';
import Plane from '../models/Plane';

// Mounts only once every model inside <Suspense> has loaded.
const SceneReady = ({ onReady }) => {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
};

const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 768;

// The whole 3D scene. Kept in its own file so the heavy 3D code downloads
// after the intro card is already on screen.
const HomeScene = ({ isRotating, setIsRotating, setCurrentStage, isDark, navigate, onReady, onProgress }) => {
  const { progress } = useProgress();

  useEffect(() => {
    onProgress(progress);
  }, [progress, onProgress]);

  const adjustIslandForScreenSize = () => {
    let screenScale;
    let screenPosition = [0, -6.5, -43.4];
    let rotation = [0.1, 4.7, 0];

    if(window.innerWidth < 768){
      screenScale = [0.9, 0.9, 0.9];
    }else{
      screenScale = [1, 1, 1];
    }

    return [screenScale, screenPosition, rotation];
  };

  const adjustPlaneForScreenSize = () => {
    let screenScale, screenPosition;

    if(window.innerWidth < 768){
      screenScale = [1.5, 1.5, 1.5];
      screenPosition= [0, -1.5, 0];
    }else{
      screenScale = [3, 3, 3];
      screenPosition= [0, -4, -4];
    }

    return [screenScale, screenPosition];
  };

  const [islandScale, islandPosition, islandrotation] = adjustIslandForScreenSize();
  const [planeScale, planePosition] = adjustPlaneForScreenSize();

  return (
      <Canvas
        className={`w-full h-screen bg-transparent focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-blue-500 ${isRotating ? 'cursor-grabbing' : 'cursor-grab'}`}
        camera={{near:0.1, far:1000}}
        dpr={isSmallScreen ? [1, 1.5] : [1, 2]}
        tabIndex={0}
        role='application'
        aria-label='Interactive 3D island. Drag, or use the left and right arrow keys, to rotate it. Markers on the island open each page.'
      >
        <Suspense fallback={null}>
          <directionalLight position={[1,1,1]} intensity={isDark ? 0.5 : 2} color={isDark ? '#9db4ff' : '#ffffff'}/>
          <ambientLight intensity={isDark ? 0.25 : 0.5} color={isDark ? '#8aa0ff' : '#ffffff'}/>
          <hemisphereLight skyColor = "#b1e1ff" groundColor="#000000" intensity={isDark ? 0.3 : 1}/>
          {isDark && <Stars radius={90} depth={40} count={2500} factor={5} saturation={0} fade speed={1} />}

          <Bird />
          <Sky
            isRotating={isRotating}
            isDark={isDark}
          />
          <Island
            position={islandPosition}
            scale={islandScale}
            rotation={islandrotation}
            isRotating={isRotating}
            setIsRotating={setIsRotating}
            setCurrentStage={setCurrentStage}
            onNavigate={navigate}
            isDark={isDark}
          />
          <Plane
            position={planePosition}
            scale={planeScale}
            isRotating={isRotating}
            rotation = {[0,20,0]}
          />
          {/* Night: a warm spotlight so the plane stays easy to see. */}
          {isDark && (
            <>
              <pointLight position={[planePosition[0] + 1.5, planePosition[1] + 2.5, planePosition[2] + 3]} color="#ffe2b0" intensity={60} distance={14} />
              <pointLight position={[planePosition[0] - 2, planePosition[1] + 1, planePosition[2] + 2.5]} color="#bcd0ff" intensity={25} distance={12} />
            </>
          )}
          <SceneReady onReady={onReady} />
        </Suspense>
      </Canvas>
  )
}

export default HomeScene
