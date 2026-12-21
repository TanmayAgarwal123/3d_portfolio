import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { projects } from "../constants";

const SITE = "Tanmay Agarwal";

const pages = {
  "/": {
    title: `${SITE} | Software Engineer Portfolio`,
    description:
      "Hi, I'm Tanmay Agarwal, a Software Engineer based in the USA. Explore my projects, skills, and experience on an interactive 3D island.",
  },
  "/about": {
    title: `About | ${SITE}`,
    description: "Skills, work experience and publications of Tanmay Agarwal, Software Engineer and AI/ML builder.",
  },
  "/projects": {
    title: `Projects | ${SITE}`,
    description: "Full-stack and AI projects built by Tanmay Agarwal, with case studies, tech stacks and live links.",
  },
  "/videos": {
    title: `Product Videos | ${SITE}`,
    description: "Short demos and product films for the things Tanmay Agarwal has built.",
  },
  "/contact": {
    title: `Contact | ${SITE}`,
    description: "Get in touch with Tanmay Agarwal about a project, a role, or a collaboration.",
  },
};

// Gives every page its own browser-tab title and description.
const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    let meta = pages[pathname];

    const slug = pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
    const project = slug && projects.find((item) => item.slug === slug);
    if (project) meta = { title: `${project.name} | ${SITE}`, description: project.description };

    if (!meta) meta = pages["/"];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [pathname]);

  return null;
};

export default RouteMeta;
