import { useState } from "react";
import { NavLink } from "react-router-dom";
import CVModal from "./CVModal";

const itemClass =
  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold font-poppins transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";
const idleClass = "text-black-500 dark:text-white hover:bg-blue-50 dark:hover:bg-slate-700";
const activeClass = "bg-blue-500 text-white";

const Icon = ({ d }) => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

// Always-visible shortcuts to the three things a visitor most often wants.
const StickyBar = () => {
  const [cvOpen, setCvOpen] = useState(false);
  const linkClass = ({ isActive }) => `${itemClass} ${isActive ? activeClass : idleClass}`;

  return (
    <>
      <nav
        aria-label="Quick links"
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 p-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 backdrop-blur shadow-lg border border-slate-200 dark:border-slate-700"
      >
        <button type="button" onClick={() => setCvOpen(true)} className={`${itemClass} ${idleClass}`}>
          <Icon d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6" />
          Resume
        </button>
        <NavLink to="/projects" className={linkClass}>
          <Icon d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          Projects
        </NavLink>
        <NavLink to="/contact" className={linkClass}>
          <Icon d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM3 7l9 6 9-6" />
          Email
        </NavLink>
      </nav>
      <CVModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
};

export default StickyBar;
