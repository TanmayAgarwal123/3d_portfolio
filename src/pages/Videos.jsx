import React, { useState } from 'react';
import VideoPlayer from '../components/VideoPlayer';
import { motion } from 'framer-motion';
import { videos, videoGroups } from '../constants';
import { arrow } from '../assets/icons';
import CTA from '../components/CTA';
import PageTransition from '../components/PageTransition';
import ScrollToTop from '../components/ScrollToTop';

const Videos = () => {
  const [filter, setFilter] = useState('All');

  return (
    <PageTransition variant="slideUp">
      <section className="max-container">
        <h1 className="head-text dark:text-white">
          Product <span className="blue-gradient_text font-semibold drop-shadow">Videos</span>
        </h1>
        <div className="flex mt-5 flex-col gap-3 text-slate-500 dark:text-slate-400">
          <p>
            Short demos and walkthroughs of the products I've built. Hover a video for a quick preview, or press play to watch it.
          </p>
        </div>

        {/* Filter chips */}
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter videos">
          {['All', ...videoGroups].map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setFilter(name)}
              aria-pressed={filter === name}
              className={`px-4 py-2 rounded-full text-sm font-semibold font-poppins border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                filter === name
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400'
              }`}
            >
              {name}
              <span className="ml-2 opacity-70">
                {name === 'All' ? videos.length : videos.filter((video) => video.group === name).length}
              </span>
            </button>
          ))}
        </div>

        {videoGroups.filter((group) => filter === 'All' || filter === group).map((group) => {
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
