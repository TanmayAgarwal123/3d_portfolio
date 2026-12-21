import { useState, Suspense, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars, useProgress } from '@react-three/drei'
import { Link, useNavigate } from 'react-router-dom'
import Island from '../models/Island';
import Sky from '../models/Sky';
import Bird from '../models/Bird';
import Plane from '../models/Plane';
import HomeInfo from '../components/HomeInfo';
import useTheme from '../hooks/useTheme';
import { nowStatus } from '../constants';

import sakura from '../assets/sakura.mp3';
import { soundoff, soundon } from '../assets/icons';

// Mounts only once every model inside <Suspense> has loaded.
const SceneReady = ({ onReady }) => {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
};

// Shown while the 3D scene downloads, so the first screen is never blank.
const IntroCard = ({ visible }) => {
  const { progress } = useProgress();
  const percent = Math.min(100, Math.round(progress));

  return (
    <div
      className={`absolute inset-0 z-[5] flex items-center justify-center transition-opacity duration-700 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <img
        src='/island-still.jpg'
        alt=''
        className='absolute inset-0 w-full h-full object-cover'
        fetchpriority='high'
      />
      <div className='absolute inset-0 bg-white/30 dark:bg-slate-900/60 backdrop-blur-[2px]' />
      <div className='relative mx-5 max-w-lg w-full rounded-2xl bg-white/90 dark:bg-slate-800/90 shadow-2xl px-8 py-8 text-center font-poppins'>
        <p className='text-sm font-semibold uppercase tracking-widest text-blue-500'>Welcome</p>
        <p className='mt-2 text-3xl sm:text-4xl font-semibold text-black-500 dark:text-white'>
          Tanmay <span className='blue-gradient_text'>Agarwal</span>
        </p>
        <p className='mt-3 text-slate-600 dark:text-slate-300'>
          Software Engineer and AI/ML builder. I ship full-stack products and research on LLM agents.
        </p>
        <div
          className='mt-6 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden'
          role='progressbar'
          aria-label='Loading the 3D island'
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div
            className='h-full rounded-full bg-gradient-to-r from-[#00c6ff] to-[#0072ff] transition-[width] duration-300'
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>Loading the island… {percent}%</p>
      </div>
    </div>
  );
};

const Home = () => {
  const audioRef = useRef(new Audio(sakura));
  audioRef.current.volume = 0.4;
  audioRef.current.loop = true;
  const [isRotating, setIsRotating] = useState(false);
  const [currentStage, setCurrentStage] = useState(1)
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const isDark = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const audio = audioRef.current;
    if (isPlayingMusic) {
      // Browsers may block autoplay until the first click; that is fine.
      audio.play().catch(() => {});
    }
    return () => {
      audio.pause();
    }
  }, [isPlayingMusic]);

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
    <section className='w-full h-screen relative overflow-hidden'>
      <IntroCard visible={!sceneReady} />

      {sceneReady && nowStatus && (
        <div className='absolute top-[74px] left-0 right-0 z-10 flex justify-center px-4 pointer-events-none'>
          <p className='pointer-events-auto max-w-full text-center leading-tight rounded-2xl bg-white/85 dark:bg-slate-800/85 backdrop-blur px-4 py-1.5 text-xs sm:text-sm font-poppins text-black-500 dark:text-white shadow-md'>
            <span className='inline-block w-2 h-2 rounded-full bg-green-500 mr-2 align-middle animate-pulse' aria-hidden='true' />
            <span className='font-semibold'>Now:</span> {nowStatus.text}
            {nowStatus.link && (
              <>
                {' · '}
                <Link to={nowStatus.link} className='font-semibold text-blue-600 dark:text-blue-400 hover:underline'>
                  {nowStatus.linkLabel}
                </Link>
              </>
            )}
          </p>
        </div>
      )}

      <div className='absolute top-32 left-0 right-0 z-10 flex items-center justify-center'>
        {sceneReady && currentStage && <HomeInfo currentStage={currentStage}/>}
      </div>
      <Canvas
        className={`w-full h-screen bg-transparent focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-blue-500 ${isRotating ? 'cursor-grabbing' : 'cursor-grab'}`}
        camera={{near:0.1, far:1000}}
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
          <SceneReady onReady={() => setSceneReady(true)} />
        </Suspense>
      </Canvas>

      <div className='absolute bottom-2 max-sm:bottom-16 left-2 z-10'>
        <button
          type='button'
          onClick={() => setIsPlayingMusic(!isPlayingMusic)}
          aria-label={isPlayingMusic ? 'Turn music off' : 'Turn music on'}
          aria-pressed={isPlayingMusic}
          className='block rounded-full focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-500'
        >
          <img
            src={!isPlayingMusic ? soundoff : soundon}
            alt=''
            className='w-10 h-10 cursor-pointer object-contain'
          />
        </button>
      </div>
      <div className='absolute left-14 bottom-4 max-sm:bottom-[4.5rem] max-sm:left-0 max-sm:right-0 text-center text-black dark:text-white font-semibold'>Drag the island to explore</div>
    </section>
  )
}

export default Home
