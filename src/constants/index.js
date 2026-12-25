import { meta, shopify, starbucks, tesla, prostartme, codeclause, hospital } from "../assets/images";
import {
  web,
  instagram,
  seo,
  thinking,
  numpy,
  django,
  chatgpt,
  visualstudiocode,
  data,
  java,
  c,
  python,
  car,
  contact,
  css,
  estate,
  express,
  git,
  github,
  html,
  javascript,
  linkedin,
  mongodb,
  motion,
  mui,
  nextjs,
  nodejs,
  pricewise,
  react,
  redux,
  sass,
  snapgram,
  summiz,
  tailwindcss,
  threads,
  typescript,
  columbia,
  suryaa,
  regeneron,
  mytam,
  naia,
  ava,
} from "../assets/icons";

export const skillCategories = ["All", "Languages", "AI / ML", "Frontend", "Backend", "Tools", "Soft Skills"];

export const skills = [
  { imageUrl: python, name: "Python", category: "Languages" },
  { imageUrl: c, name: "C++", category: "Languages" },
  { imageUrl: java, name: "Java", category: "Languages" },
  { imageUrl: javascript, name: "JavaScript", category: "Languages" },
  { imageUrl: typescript, name: "TypeScript", category: "Languages" },
  // Skills without an icon render their label as text
  { label: "LLM", name: "LLMs", category: "AI / ML" },
  { label: "RAG", name: "RAG", category: "AI / ML" },
  { label: "Agents", name: "Agentic Systems", category: "AI / ML" },
  { label: "MCP", name: "MCP Protocol", category: "AI / ML" },
  { label: "PyTorch", name: "PyTorch", category: "AI / ML" },
  { label: "QLoRA", name: "Transformer Fine-Tuning", category: "AI / ML" },
  { label: "XGBoost", name: "XGBoost", category: "AI / ML" },
  { label: "Bedrock", name: "AWS Bedrock", category: "AI / ML" },
  { imageUrl: html, name: "HTML", category: "Frontend" },
  { imageUrl: css, name: "CSS", category: "Frontend" },
  { imageUrl: react, name: "React", category: "Frontend" },
  { imageUrl: tailwindcss, name: "Tailwind CSS", category: "Frontend" },
  { imageUrl: express, name: "Express", category: "Backend" },
  { imageUrl: nodejs, name: "Node.js", category: "Backend" },
  { imageUrl: mongodb, name: "MongoDB", category: "Backend" },
  { label: "FastAPI", name: "FastAPI", category: "Backend" },
  { imageUrl: django, name: "Django", category: "Backend" },
  { imageUrl: numpy, name: "Numpy", category: "Backend" },
  { imageUrl: github, name: "GitHub", category: "Tools" },
  { imageUrl: git, name: "Git", category: "Tools" },
  { imageUrl: visualstudiocode, name: "VS Code", category: "Tools" },
  { imageUrl: chatgpt, name: "ChatGPT+", category: "Tools" },
  { imageUrl: data, name: "DSA", category: "Tools" },
  { imageUrl: thinking, name: "Creative Thinking", category: "Soft Skills" },
  { imageUrl: seo, name: "SEO", category: "Soft Skills" },
];

export const experiences = [
  // {
  //     title: "React.js Developer",
  //     company_name: "Starbucks",
  //     icon: starbucks,
  //     iconBg: "#accbe1",
  //     date: "March 2020 - April 2021",
  //     points: [
  //         "Developing and maintaining web applications using React.js and other related technologies.",
  //         "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
  //         "Implementing responsive design and ensuring cross-browser compatibility.",
  //         "Participating in code reviews and providing constructive feedback to other developers.",
  //     ],
  // },
{
    title: "Software Engineer (Founding Team)",
    company_name: "Naia (Columbia Build Lab)",
    icon: naia,
    iconBg: "#0b1026",
    date: "Sep 2026 - Dec 2026",
    points: [
      "Contributed to building a WhatsApp AI budgeting coach, live with a pilot cohort, as one of 3 engineers on a 4-person team (TypeScript, Deno, Supabase Postgres, GPT-4o-mini, Twilio); owned the developer-experience track",
      "Merged 17 PRs in 10 weeks into a 46K-line codebase with about 3,800 tests: a security fix, 5 CI automation workflows, bonus-income detection, and a reversed debt rule pinned by a regression test",
      "Closed a safety gap so a crisis message sent as a new user's first text returns the 988 crisis-line reply, with tests proving a failed database save still delivers the reply and raises an alert",
    ],
  },
  {
    title: "AI Intern",
    company_name: "Regeneron Pharmaceuticals",
    icon: regeneron,
    iconBg: "#f5f7f9",
    date: "May 2026 - Aug 2026",
    points: [
      "Implemented an LLM-powered document automation pipeline (Python, AWS, Bitbucket CI/CD, WebSockets) projected to save Regeneron $95k annually by eliminating 6+ hours of manual processing per document change control",
      "Engineered a document extraction and validation system using Claude, RAG retrieval, structured output parsing, and human-in-the-loop review, processing 750+ documents at 98% accuracy",
    ],
  },
  {
    title: "LLM Research Assistant",
    company_name: "Columbia University (CRIS Labs)",
    icon: columbia,
    iconBg: "#f5f7f9",
    date: "Sep 2025 - May 2026",
    points: [
      "Developed production AI pipelines and dynamically loadable MCP skill modules for industrial fault-detection systems, using FastAPI and CI/CD to deploy LLM-powered components across three active engineering workflows",
      "Designed and delivered LLM components for adaptive fault detection with FastAPI, MongoDB, and OAuth 2.0, expanding the codebase to support over 8K citations in leading engineering journals",
      "Collaborated within an NSF-funded lab led by a National Academy of Engineering member, shipping tested Python code on a weekly cadence",
    ],
  },
  {
    title: "AI / Data Analyst",
    company_name: "Suryaa Chamball Power Limited",
    icon: suryaa,
    iconBg: "#1f8cc0",
    date: "Jan 2025 - Aug 2025",
    points: [
      "Developed end-to-end predictive ML models (Python, scikit-learn, XGBoost) for real-time power loss estimation across 13+ sensor stations, lifting forecast accuracy by 18% over baseline",
      "Engineered an automated ETL pipeline eliminating 15+ hours of weekly manual work, cutting processing time by 45% and raising data accuracy by 22% for downstream model training",
      "Deployed real-time Power BI dashboards integrating 5 live sensor streams, enabling proactive anomaly detection and slashing estimated stakeholder response time by 57%",
    ],
  },
  {
    title: "Freelancing Web Developer",
    company_name: "Lakshya NGO",
    icon: hospital,
    iconBg: "#feff57",
    date: "Jun 2024 - Jul 2024",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Made a free of cost website for a education based NGO as social service.",
    ],
  },
  {
    title: "SEO and Generative AI Intern",
    company_name: "Pro Start Me ltd.",
    icon: prostartme,
    iconBg: "#CBC3E3",
    date: "Aug 2023 - Sep 2023",
    points: [
      "Contributed to an automated reporting tool, cutting reporting time by 54%.",
      "Competitor analysis resulted in 45% ranking improvement.",
      "Improved meta titles and descriptions, increasing organic search CTR by 30%.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
    ],
  },
  {
    title: "Python Developer",
    company_name: "CodeClause",
    icon: codeclause,
    iconBg: "#9bedff",
    date: "Jul 2023 - Jul 2023",
    points: [
      "Implemented 4 projects, covering all the tasks during the internship.",
      "Showcased skill by decreasing code size by 30%, leading to more streamlined code.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Freelancing Web Developer",
    company_name: "Agrawal Child Hospital",
    icon: hospital,
    iconBg: "#d1ffbd",
    date: "Jan 2023 - Jul 2023",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Enhanced hospital website traffic by 50% through implementing SEO strategies and optimizing site performance.",
    ],
  },
];

export const socialLinks = [
  {
    name: "Contact",
    iconUrl: contact,
    link: "/contact",
  },
  {
    name: "Instagram",
    iconUrl: instagram,
    link: "https://www.instagram.com/tanmay.agarwal10/",
  },
  {
    name: "GitHub",
    iconUrl: github,
    link: "https://github.com/TanmayAgarwal123",
  },
  {
    name: "LinkedIn",
    iconUrl: linkedin,
    link: "https://www.linkedin.com/in/tanmay10agarwal",
  },
];

export const projects = [
  {
    iconUrl: mytam,
    theme: "btn-back-blue",
    name: "MyTAM",
    slug: "mytam",
    videoTitle: "MyTAM",
    problem:
      "A professional network quickly grows to thousands of connections and messages, and it becomes hard to know who to reach out to next, or what to say.",
    highlights: [
      "Unified 4 earlier apps into 1 codebase with 3 build targets.",
      "A 23-tool agentic assistant and 7 LLM workflows over 37,000+ LinkedIn connections and 24,000+ messages.",
      "Contacts are auto-scored 0-100 and outreach is scheduled for you.",
      "Self-serve onboarding, Stripe subscriptions, and a 14-point security audit.",
    ],
    description:
      "A full-stack AI networking platform unifying 4 prior apps into 1 codebase with 3 build targets. A 23-tool agentic assistant and 7 LLM workflows run over 37,000+ LinkedIn connections and 24,000+ messages, auto-scoring contacts 0-100 and scheduling outreach. Includes self-serve onboarding, Stripe subscriptions, and a 14-point security audit.",
    techStack: ["React", "TypeScript", "Supabase", "Claude", "Stripe"],
    link: "https://mytam.app",
  },
  {
    iconUrl: data,
    theme: "btn-back-orange",
    name: "CodeScope AI",
    slug: "codescope-ai",
    videoTitle: "CodeScope AI",
    problem:
      "Reading an unfamiliar codebase is slow, and new developers can spend days just getting oriented before they write a line.",
    highlights: [
      "Upload a file and see its language, libraries, size and every function, without running it.",
      "The structure is drawn as a tree, at >90% structural accuracy across multi-language codebases.",
      "AWS Bedrock LLMs translate code across 40+ languages and power a real-time Q&A layer.",
      "Cut code-comprehension time by 60% and average dev onboarding from 5 days to under 2.",
    ],
    description:
      "A full-stack AI platform (Amazon x Columbia) that auto-interprets and visualizes multi-language codebases at >90% structural accuracy, cutting code-comprehension time by 60% and average dev onboarding from 5 days to under 2. AWS Bedrock LLMs power cross-language translation across 40+ languages and a real-time Q&A layer.",
    techStack: ["AWS Bedrock", "Python", "Streamlit", "LLM"],
    link: "https://github.com/TanmayAgarwal123/CodeScope-AI-Williamsburg",
    linkLabel: "View Code",
  },
  {
    iconUrl: ava,
    theme: "btn-back-green",
    name: "Ava - Voice AI Agent",
    slug: "ava-voice-agent",
    problem:
      "Outbound sales calls are tightly regulated, and an AI caller that dials the wrong person at the wrong time is a legal problem before it is a product.",
    highlights: [
      "An outbound voice agent that qualifies solar leads and books site surveys over a self-hosted Pipecat pipeline.",
      "Every dial must pass a fail-closed compliance gate: consent, do-not-call, state calling hours, and an attempt cap.",
      "A hash-chained audit log records each decision so the call history cannot be quietly edited.",
      "Backed by an automated test suite and a fuzzed invariant test harness that runs in CI.",
    ],
    description:
      "An outbound voice AI agent that qualifies solar leads and books site surveys over a self-hosted Pipecat pipeline (Deepgram, Claude, Cartesia, Twilio). Every dial must pass a fail-closed compliance gate (consent, do-not-call, state calling hours, attempt cap), with a hash-chained audit log and a fuzzed invariant test harness.",
    techStack: ["Python", "FastAPI", "Pipecat", "Claude", "Deepgram", "Twilio"],
    link: "https://ava-voice-agent.netlify.app",
    linkLabel: "Live Demo",
  },
  {
    iconUrl: web,
    theme: "btn-back-yellow",
    name: "3D Portfolio",
    slug: "3d-portfolio",
    problem:
      "Most portfolios look the same. I wanted one that people remember and enjoy exploring, and that still gets them to my work in one click.",
    highlights: [
      "An interactive 3D island you can drag or turn with the arrow keys, built with Three.js and React Three Fiber.",
      "Clickable landmarks on the island jump straight to each page.",
      "A day and night scene that follows the light and dark theme.",
      "Page transitions with Framer Motion and a working contact form.",
    ],
    description:
      "A captivating 3D portfolio with interactive island exploration, built with Three.js and React Three Fiber.",
    techStack: ["React", "Three.js", "Tailwind", "Framer Motion"],
    link: "https://tanmayresume.com",
  },
  {
    iconUrl: estate,
    theme: "btn-back-black",
    name: "FigPro",
    slug: "figpro",
    problem:
      "Design tools only work for teams when several people can edit the same canvas at the same time.",
    highlights: [
      "A working Figma-style design canvas built on Fabric.js.",
      "Real-time collaboration between users, powered by Liveblocks.",
      "Built with Next.js and TypeScript.",
    ],
    description: "Developed a web application, working clone of Figma with real-time collaboration features.",
    techStack: ["Next.js", "TypeScript", "Liveblocks", "Fabric.js"],
    link: "https://figpro101.vercel.app/",
  },
  {
    iconUrl: threads,
    theme: "btn-back-green",
    name: "Full Stack Threads Clone",
    slug: "threads-clone",
    problem:
      "I wanted to understand how a modern discussion platform works end to end, from sign-in to threaded replies.",
    highlights: [
      "Users can post and reply in threaded conversations.",
      "Sign-in handled by Clerk, with data stored in MongoDB.",
      "Built with Next.js and styled with Tailwind.",
    ],
    description:
      'Created a full-stack replica of the popular discussion platform "Threads," enabling users to post and engage in threaded conversations.',
    techStack: ["Next.js", "MongoDB", "Clerk", "Tailwind"],
    link: "https://threads101.netlify.app/",
  },
  {
    iconUrl: snapgram,
    theme: "btn-back-pink",
    name: "SNAPGRAM",
    slug: "snapgram",
    problem:
      "Social feeds feel slow when every like, save and scroll waits on the server.",
    highlights: [
      "8+ core features: posts, image uploads, likes, saves, profiles, explore, search and infinite scroll.",
      "TanStack Query caching and optimistic updates cut redundant API calls by 23%.",
      "Like and save responses stay under 100 ms.",
      "A 90+ Lighthouse performance score.",
    ],
    description:
      "A full-stack social platform with 8+ core features (posts, image uploads, likes, saves, profiles, explore, search, infinite scroll). TanStack Query caching and optimistic updates cut redundant API calls by 23% and keep like/save responses under 100 ms, with a 90+ Lighthouse performance score.",
    techStack: ["React", "TypeScript", "Appwrite", "TanStack Query", "Tailwind"],
    link: "https://snapgram101.netlify.app",
  },
  {
    iconUrl: pricewise,
    theme: "btn-back-red",
    name: "EnRoute - Shuttle Tracking",
    slug: "enroute",
    problem:
      "Riders cannot see where their shuttle is, and fixed routes waste fuel.",
    highlights: [
      "Tracks buses in real time using live GPS data.",
      "Uses that data to streamline routes and cut fuel use, leading to cost savings.",
    ],
    description:
      "Used real-time GPS data in a bus tracking project to streamline routes and cut fuel, leading to cost savings.",
    techStack: ["React", "GPS API", "Node.js", "Maps"],
    link: "https://github.com/TanmayAgarwal123/EnRoute",
    linkLabel: "View Code",
  },
];

export const stats = [
  { label: "Projects", value: 100, suffix: "+" },
  { label: "Languages Supported", value: 13, suffix: "+" },
  { label: "Work Experiences", value: 6, suffix: "+" },
  { label: "Code Accuracy", value: 95, suffix: "%" },
];

export const publications = [
  {
    title: "Beyond Static Leaderboards: Predictive Validity for the Evaluation of LLM Agents",
    venue: "arXiv",
    date: "Jun 2026",
    summary: "Looks at whether benchmark scores really predict how LLM agents perform, beyond static leaderboards.",
    link: "https://arxiv.org/abs/2606.19704",
  },
  {
    title: "Internalizing Tool Knowledge in Small Language Models via QLoRA Fine-Tuning",
    venue: "arXiv",
    date: "May 2026",
    summary: "Uses QLoRA fine-tuning to teach small language models how to use tools.",
    link: "https://arxiv.org/abs/2605.17774",
  },
  {
    title:
      "Designing Energy-Aware Scheduling and Task Allocation Algorithms for Online Reinforcement Learning Applications in Cloud Environments",
    venue: "IEEE",
    date: "Dec 2024",
    summary: "Energy-aware scheduling and task-allocation algorithms for online reinforcement learning workloads in the cloud.",
    link: "https://ieeexplore.ieee.org/document/10803910",
  },
];

// Videos shown on /videos, grouped by `group`.
// videoUrl accepts a file in public/videos (e.g. "/videos/name.mp4"), a direct
// .mp4/.webm link, or a YouTube, Vimeo or Loom link.
// poster is the still shown before play. Set vertical: true for 9:16 videos.
// Leave videoUrl empty to show a "coming soon" card.
export const videoGroups = ["Products I've Built", "Product Videos"];

export const videos = [
  {
    group: "Products I've Built",
    title: "Naia",
    description:
      "A money coach that lives inside WhatsApp: voice notes, payslip uploads, and safe answers. Built at Columbia Build Lab, Fall 2026.",
    videoUrl: "/videos/naia.mp4",
    poster: "/videos/naia.jpg",
  },
  {
    group: "Products I've Built",
    title: "MyTAM",
    description:
      "AI networking platform: an assistant that knows your network, drafts written from your real history, referrals, and a weekly plan.",
    videoUrl: "/videos/mytam.mp4",
    poster: "/videos/mytam.jpg",
    link: "https://mytam.app",
    linkLabel: "Visit MyTAM",
  },
  {
    group: "Products I've Built",
    title: "CodeScope AI",
    description: "Upload a code file and get its structure, functions, and cross-language translation with AWS Bedrock.",
    videoUrl: "/videos/codescope-ai.mp4",
    poster: "/videos/codescope-ai.jpg",
    link: "https://github.com/TanmayAgarwal123/CodeScope-AI-Williamsburg",
    linkLabel: "View Code",
    theme: "btn-back-orange",
  },
  {
    group: "Product Videos",
    title: "Comu Action Pro",
    description: "Unboxing and first look at the Comu Action Pro, made in partnership with Comu.",
    videoUrl: "/videos/comu-action-pro.mp4",
    poster: "/videos/comu-action-pro.jpg",
    vertical: true,
    link: "https://store.comu.com/products/comu-action-pro",
    linkLabel: "Visit Comu",
  },
  {
    group: "Product Videos",
    title: "Sony Headphones",
    description: "A short product film for Sony headphones. A self-made concept piece, not commissioned by Sony.",
    videoUrl: "/videos/sony-headphones.mp4",
    poster: "/videos/sony-headphones.jpg",
  },
];
