import { Link, Navigate, useParams } from 'react-router-dom';
import { projects, videos } from '../constants';
import { arrow } from '../assets/icons';
import CTA from '../components/CTA';
import PageTransition from '../components/PageTransition';
import ScrollToTop from '../components/ScrollToTop';
import VideoPlayer from '../components/VideoPlayer';

const ProjectDetail = () => {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) return <Navigate to="/projects" replace />;

  const project = projects[index];
  const video = project.videoTitle && videos.find((item) => item.title === project.videoTitle);
  const next = projects[(index + 1) % projects.length];

  return (
    <PageTransition variant="slideUp">
      <section className="max-container">
        <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline font-poppins">
          <span aria-hidden="true">←</span> All projects
        </Link>

        <div className="mt-6 flex items-center gap-5">
          <div className="block-container w-14 h-14 shrink-0">
            <div className={`btn-back rounded-xl ${project.theme}`} />
            <div className="btn-front rounded-xl flex justify-center items-center">
              <img src={project.iconUrl} alt="" className="w-1/2 h-1/2 object-contain" />
            </div>
          </div>
          <h1 className="head-text dark:text-white">{project.name}</h1>
        </div>

        <p className="mt-6 text-lg text-slate-500 dark:text-slate-400">{project.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn !w-auto inline-flex items-center gap-2"
          >
            {project.linkLabel || 'Live Link'}
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {video && (
          <div className="mt-12">
            <h2 className="subhead-text dark:text-white">See it in action</h2>
            <div className="mt-6 max-w-3xl">
              <VideoPlayer video={video} />
            </div>
          </div>
        )}

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {project.problem && (
            <div className="p-6 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
              <h2 className="text-xl font-poppins font-semibold dark:text-white">The problem</h2>
              <p className="mt-3 text-slate-500 dark:text-slate-400">{project.problem}</p>
            </div>
          )}
          {project.techStack && (
            <div className="p-6 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
              <h2 className="text-xl font-poppins font-semibold dark:text-white">Tech stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm font-semibold rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {project.highlights && (
          <div className="mt-12">
            <h2 className="subhead-text dark:text-white">What I built</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-slate-600 dark:text-slate-300">
                  <span className="mt-2 w-2 h-2 shrink-0 rounded-full bg-gradient-to-r from-[#00c6ff] to-[#0072ff]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {next?.slug && (
          <Link
            to={`/projects/${next.slug}`}
            className="mt-14 mb-10 flex items-center justify-between gap-4 p-6 rounded-xl bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow border border-slate-100 dark:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <span>
              <span className="block text-sm text-slate-500 dark:text-slate-400">Next project</span>
              <span className="block text-xl font-poppins font-semibold dark:text-white">{next.name}</span>
            </span>
            <img src={arrow} alt="" className="w-5 h-5 object-contain" />
          </Link>
        )}

        <hr className="border-slate-200 dark:border-slate-700" />
        <CTA />
      </section>
      <ScrollToTop />
    </PageTransition>
  );
};

export default ProjectDetail;
