import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { videos, videoGroups } from '../constants';
import { arrow } from '../assets/icons';
import CTA from '../components/CTA';
import PageTransition from '../components/PageTransition';
import ScrollToTop from '../components/ScrollToTop';

// Turns a share link into something playable.
// Returns { type: 'iframe' | 'file', src, poster } or null when there is no video yet.
const parseVideoUrl = (url) => {
  if (!url) return null;

  const youtube = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) {
    return {
      type: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0`,
      poster: `https://i.ytimg.com/vi/${youtube[1]}/hqdefault.jpg`,
    };
  }

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { type: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };

  const loom = url.match(/loom\.com\/(?:share|embed)\/([\w-]+)/);
  if (loom) return { type: 'iframe', src: `https://www.loom.com/embed/${loom[1]}?autoplay=1` };

  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) return { type: 'file', src: url };

  return null;
};

const PlayIcon = () => (
  <span className="w-16 h-16 rounded-full bg-white/90 shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
    <svg className="w-7 h-7 text-blue-600 ml-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  </span>
);

const VideoPlayer = ({ video }) => {
  const [playing, setPlaying] = useState(false);
  const source = parseVideoUrl(video.videoUrl);
  const poster = video.poster || source?.poster;

  if (!source) {
    return (
      <div className={`block-container w-full aspect-video`}>
        <div className={`absolute inset-0 rounded-xl ${video.theme || 'btn-back-blue'} btn-back !rotate-0 !shadow-none opacity-80`} />
        <div className="absolute inset-0 rounded-xl flex flex-col items-center justify-center gap-2 text-white">
          <p className="font-poppins font-semibold text-lg">Video Coming Soon</p>
        </div>
      </div>
    );
  }

  if (source.type === 'file') {
    // preload="none": nothing downloads until the visitor presses play.
    return (
      <video
        className={`rounded-xl bg-black ${video.vertical ? 'aspect-[9/16] w-full max-w-[300px] mx-auto' : 'w-full aspect-video'}`}
        src={source.src}
        poster={poster}
        controls
        preload="none"
        playsInline
        aria-label={`${video.title} video`}
      />
    );
  }

  if (playing) {
    return (
      <iframe
        className="w-full aspect-video rounded-xl bg-black"
        src={source.src}
        title={`${video.title} video`}
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
      />
    );
  }

  // The player loads only after a click, so the page stays light.
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${video.title} video`}
      className="group relative w-full aspect-video rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
    >
      {poster ? (
        <img src={poster} alt="" width={480} height={360} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-[#00c6ff] to-[#0072ff]" />
      )}
      <span className="relative">
        <PlayIcon />
      </span>
    </button>
  );
};

const Videos = () => {
  return (
    <PageTransition variant="slideUp">
      <section className="max-container">
        <h1 className="head-text dark:text-white">
          Product <span className="blue-gradient_text font-semibold drop-shadow">Videos</span>
        </h1>
        <div className="flex mt-5 flex-col gap-3 text-slate-500 dark:text-slate-400">
          <p>
            Short demos and walkthroughs of the products I've built. Press play to see each one in action.
          </p>
        </div>

        {videoGroups.map((group) => {
          const items = videos.filter((video) => video.group === group);
          if (!items.length) return null;

          return (
            <div key={group} className="mt-16">
              <h2 className="subhead-text dark:text-white">{group}</h2>
              <div className="grid md:grid-cols-2 gap-x-10 gap-y-14 mt-8">
                {items.map((video, i) => (
                  <motion.article
                    key={video.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="min-w-0"
                  >
                    <VideoPlayer video={video} />
                    <h3 className="mt-5 text-2xl font-poppins font-semibold dark:text-white">{video.title}</h3>
                    {video.description && (
                      <p className="mt-2 text-slate-500 dark:text-slate-400">{video.description}</p>
                    )}
                    {video.link && (
                      <div className="mt-4 flex items-center gap-2 font-poppins">
                        <a href={video.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600">
                          {video.linkLabel || 'Learn More'}
                        </a>
                        <img src={arrow} alt="" className="w-4 h-4 object-contain" />
                      </div>
                    )}
                  </motion.article>
                ))}
              </div>
            </div>
          );
        })}

        <div className="mb-16" />

        <hr className="border-slate-200 dark:border-slate-700" />
        <CTA />
      </section>
      <ScrollToTop />
    </PageTransition>
  );
};

export default Videos;
