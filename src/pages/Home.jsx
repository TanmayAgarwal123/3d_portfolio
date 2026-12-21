import { useState, Suspense, useEffect, useRef, useCallback, lazy } from 'react'
import { useNavigate } from 'react-router-dom'
import HomeInfo from '../components/HomeInfo';
import useTheme from '../hooks/useTheme';

// The 3D code is the heaviest part of the site, so it loads after the intro card.
const HomeScene = lazy(() => import('../components/HomeScene'));

import sakura from '../assets/sakura.mp3';
import { soundoff, soundon } from '../assets/icons';

// The intro card itself lives in index.html (#boot), so it is on screen before
// any script has loaded. This component only drives it: progress, fade-out,
// and hiding it on other pages.
const IntroCard = ({ visible, progress }) => {
  const percent = Math.min(100, Math.round(progress));

  useEffect(() => {
    const boot = document.getElementById('boot');
    if (!boot) return undefined;
    boot.hidden = false;
    return () => {
      boot.hidden = true;
    };
  }, []);

  useEffect(() => {
    const boot = document.getElementById('boot');
    if (!boot) return;
    boot.classList.toggle('boot-done', !visible);
    boot.setAttribute('aria-hidden', String(!visible));
    boot.querySelector('.boot-fill').style.width = `${percent}%`;
    boot.querySelector('.boot-bar').setAttribute('aria-valuenow', String(percent));
    boot.querySelector('.boot-note').textContent = `Loading the island… ${percent}%`;
  }, [visible, percent]);

  return null;
};

const Home = () => {
  const audioRef = useRef(null);
  const [isRotating, setIsRotating] = useState(false);
  const [currentStage, setCurrentStage] = useState(1)
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const isDark = useTheme();
  const navigate = useNavigate();

  const handleReady = useCallback(() => setSceneReady(true), []);

  // The music file is large, so it is fetched on the visitor's first click,
  // tap or key press (browsers block sound before that anyway).
  useEffect(() => {
    if (!isPlayingMusic) return undefined;

    const start = () => {
      if (!audioRef.current) {
        audioRef.current = new Audio(sakura);
        audioRef.current.volume = 0.4;
        audioRef.current.loop = true;
      }
      audioRef.current.play().catch(() => {});
    };

    if (audioRef.current) {
      start();
    } else {
      window.addEventListener('pointerdown', start, { once: true });
      window.addEventListener('keydown', start, { once: true });
    }

    return () => {
      window.removeEventListener('pointerdown', start);
      window.removeEventListener('keydown', start);
      audioRef.current?.pause();
    };
  }, [isPlayingMusic]);

  return (
    <section className='w-full h-screen relative overflow-hidden'>
      <IntroCard visible={!sceneReady} progress={progress} />

      <div className='absolute top-28 left-0 right-0 z-10 flex items-center justify-center'>
        {sceneReady && currentStage && <HomeInfo currentStage={currentStage}/>}
      </div>
      <Suspense fallback={null}>
        <HomeScene
          isRotating={isRotating}
          setIsRotating={setIsRotating}
          setCurrentStage={setCurrentStage}
          isDark={isDark}
          navigate={navigate}
          onReady={handleReady}
          onProgress={setProgress}
        />
      </Suspense>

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
