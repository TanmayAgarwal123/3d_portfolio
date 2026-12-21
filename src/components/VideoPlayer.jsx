import { useState } from 'react';

// Hover previews only make sense on devices with a mouse.
const canHover = typeof window !== 'undefined' && window.matchMedia?.('(hover: hover)').matches;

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
  const [previewing, setPreviewing] = useState(false);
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
    const frame = video.vertical ? 'aspect-[9/16] w-full max-w-[300px] mx-auto' : 'w-full aspect-video';

    if (playing) {
      return (
        <video
          className={`rounded-xl bg-black ${frame}`}
          src={source.src}
          poster={poster}
          controls
          autoPlay
          playsInline
          aria-label={`${video.title} video`}
        />
      );
    }

    // Nothing downloads until the visitor hovers (silent preview) or presses play.
    return (
      <button
        type="button"
        onClick={() => setPlaying(true)}
        onMouseEnter={() => canHover && setPreviewing(true)}
        onMouseLeave={() => setPreviewing(false)}
        aria-label={`Play ${video.title} video`}
        className={`group relative block rounded-xl overflow-hidden bg-black ${frame} focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300`}
      >
        {poster && <img src={poster} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />}
        {previewing && (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={source.src}
            muted
            autoPlay
            loop
            playsInline
            aria-hidden="true"
            tabIndex={-1}
          />
        )}
        <span className={`absolute inset-0 flex items-center justify-center transition-opacity ${previewing ? 'opacity-0' : 'opacity-100'}`}>
          <PlayIcon />
        </span>
        {previewing && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-semibold font-poppins">
            Preview · click to play with sound
          </span>
        )}
      </button>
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

export default VideoPlayer;
