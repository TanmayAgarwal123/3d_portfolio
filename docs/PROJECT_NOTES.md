# Project Notes: tanmayresume.com

_Last updated: 2026-12-15._

This file records how the portfolio is built, what a full audit found, how AI was used to review it, and where each decision stands.

---

## 1. Tech stack

| Layer | Technology | Role |
|---|---|---|
| Build tool | **Vite 5** | Bundles everything into `dist/`. Dev server on port 8080. `.glb` files are treated as assets. `@/` is an alias for `src/`. |
| UI | **React 18** | Every page and component is a `.jsx` file. |
| Routing | **React Router 6** | `/`, `/about`, `/projects` and `/contact`. The site is a single-page app (SPA): there's one `index.html`, and JavaScript swaps pages without a reload. |
| 3D | **Three.js** with **React Three Fiber** (R3F) and **drei** | R3F writes a 3D scene as React components. drei adds helpers such as `useGLTF` (model loader) and `useAnimations` (animation-clip player). |
| Animation | **Framer Motion 12**, **react-spring** | Page transitions, the mobile menu, the skill filter, counters and the CV modal. react-spring is only used for `a.group` on the island. |
| Styling | **Tailwind CSS 3** + `src/index.css` | Utility classes. Poppins and Work Sans come from Google Fonts. |
| Timeline | `react-vertical-timeline-component` | The Work Experience timeline on About. |
| Backend | **Supabase**: Postgres + an Edge Function | Contact form handling. |
| Email | **Resend** API | Delivers contact messages to the owner's inbox. |
| Hosting | **Netlify**, project `tanmay3dportfolio` | Serves www.tanmayresume.com. |
| External data | GitHub REST API, Google Drive | "Recent GitHub Activity" and the CV preview. |

---

## 2. Architecture

```
 Visitor's browser
 ├─ loads index.html + one JS bundle (~1.47 MB) from Netlify
 │
 ├─ "/"  Home ──► React Three Fiber <Canvas>
 │                 ├─ island.glb  (Draco-compressed → decoder fetched from www.gstatic.com)
 │                 ├─ sky.glb, bird.glb, plane.glb
 │                 └─ sakura.mp3 (background music)
 ├─ "/about"  ──► skills, counters, experience timeline
 │                 ├─ GitHub REST API (api.github.com, 4 newest repos)
 │                 └─ Google Drive iframe (CV preview)
 ├─ "/projects" ► project cards
 └─ "/contact" ─► form + 3D fox (fox.glb, also Draco-compressed)
                   │  supabase.functions.invoke('send-contact-email')
                   ▼
         Supabase Edge Function (Deno)
           ├─ rate limit → validate → strip < >
           ├─ INSERT into Postgres table contact_submissions (backup)
           └─ POST to Resend API ──► email to the owner
```

Almost all content lives in **`src/constants/index.js`**: skills, experiences, projects, stats and social links. Pages map over those arrays.

---

## 3. How each part works

### 3.1 The 3D island (`src/models/Island.jsx`, `src/pages/Home.jsx`)
- **Model format:** **glTF/GLB**. The island and fox are **Draco-compressed**. drei's `useGLTF` downloads the Draco decoder from `www.gstatic.com` at runtime. On networks that block that host, the scene stays on the loading spinner.
- **Drag to rotate:** each pointer move computes `delta = (clientX − lastX) / viewport.width`. The island rotates by `delta × 0.01 × π` radians, and that value is stored as `rotationSpeed`.
- **Inertia:** when the pointer is released, `useFrame` multiplies the speed by a **damping factor of 0.95** every frame (exponential decay) and stops it once it's below **0.001**.
- **Keyboard:** the left and right arrow keys rotate the island too. The listeners are attached to `document`.
- **Stage detection:**
  - The angle is normalised with `((r % 2π) + 2π) % 2π`.
  - Four ranges map to stages 1–4, and each shows a different `HomeInfo` card (intro, About, Projects, Contact).
  - Between the ranges the stage is `null`.
  - The ranges cover about 2.9 of the 6.28 rad of a full turn.
  - Detection only runs while dragging.
- **Sky:** rotates `0.25 × delta` rad per frame while dragging. `delta` is the time between frames, so the speed doesn't depend on frame rate.
- **Bird:**
  - Bobs on a sine wave, `y = sin(t) × 0.2 + 2`.
  - Patrols ±10 units around the camera, turning 180° at each end.
  - Moves a fixed 0.01 per frame, so it's faster on 120 Hz screens.
- **Plane:** plays its built-in clip `"Take 001"` only while the island is being dragged.
- **Responsive sizing:** below 768 px wide, the island and plane use a smaller scale.
- **Music:** `sakura.mp3` loops at 40% volume, with a speaker icon to toggle it.

### 3.2 The fox on the Contact page (`src/models/Fox.jsx`)
The fox plays one of three animation clips, depending on what the visitor is doing in the form:
- `idle` by default
- `walk` while a form field has focus
- `hit` on submit

Switching works by stopping every action, then playing the chosen one. `useGLTF.preload` runs when the module is imported.

### 3.3 Contact pipeline
1. **Client-side checks** (`src/pages/Contact.jsx`):
   - Name: required, at most 100 characters.
   - Email: must match `^[^\s@]+@[^\s@]+\.[^\s@]+$`, at most 255 characters.
   - Message: required, at most 5,000 characters.
2. **The browser calls `supabase.functions.invoke(...)`**, which is an HTTPS request to the Supabase project.
3. **The Edge Function** (`supabase/functions/send-contact-email/index.ts`, running on Deno):
   - **Rate limit:** 3 submissions per IP per hour, as a fixed window kept in an in-memory `Map`. It resets whenever the function cold-starts.
   - **Server-side checks:** the same validation runs again, then `<` and `>` are stripped from the name and message.
   - **Backup:** the message is inserted into `contact_submissions` using the **service-role key**. That key bypasses RLS and lives only on the server.
   - **Email:** sent through Resend from `onboarding@resend.dev`, with `reply_to` set to the visitor's address.
4. **Errors:** if the function returns HTTP 429, the visitor sees "Too many submissions".

### 3.4 Database (`supabase/migrations/*.sql`)
- **`contact_submissions`:** name, email, message, ip_address, user_agent, created_at.
- **`blog_posts`:** title, slug, content, published flag. Currently unused by the site.
- **Row Level Security (RLS)** is enabled on both tables. Anyone can read published blog posts, and anyone can insert contact rows.
- A trigger keeps `blog_posts.updated_at` current.

### 3.5 Other components
- **AnimatedCounter:** counts up in 16 ms steps once it scrolls into view (`useInView`).
- **SkillsFilter:** filters skills by category, animated with Framer Motion `layout`.
- **GitHubActivity:** shows the 4 most recently updated public repos. Unauthenticated GitHub API calls are limited to 60 per hour per visitor IP.
- **CVModal:** a Google Drive `/preview` iframe plus a Download link.
- **ThemeToggle:**
  - Always starts in light mode. This is a deliberate owner choice.
  - `tailwind.config.js` sets no `darkMode`. Tailwind 3 then defaults to `media`, so `dark:` utilities follow the operating-system setting rather than the toggle's `.dark` class.
  - This comes from reading the config and hasn't been confirmed in a browser.
- **PageTransition:** a different entrance per page. About slides right, Contact slides left, Projects scales.

---

## 4. Audit findings (2026-10-29)

| Area | Finding |
|---|---|
| Security | `.env` is tracked in this **public** repo. Its history holds **two different Resend API keys**: commits `5a13c2c` and `0f5e1a3`, both 2026-02-10. Confirmed by comparing hashes; the values were never printed. |
| Loading | The Draco decoder comes from `www.gstatic.com`. Where that host is blocked, the home page spins forever. |
| Size | JS bundle is 1.47 MB (426 KB gzip). `sakura.mp3` is 5 MB. `bird.glb` and `plane.glb` are about 1.5 MB each. `hero.jpg` is 26 MB, but it's imported and never rendered, so visitors don't download it. |
| Bug | In `Home.jsx`, the `useEffect` dependency array sits outside the call, so the effect runs on every render. |
| Bug | `HomeInfo` stage ranges leave about half of the island's rotation without a card. |
| Hosting | There's no `public/_redirects` or `netlify.toml`. Hard-loading `/about` may 404 unless Netlify is configured in the UI (still to check). |
| Previews | `og:image` is a relative path to the 26 MB image. |
| Contact function | CORS is open to any origin, the email field isn't escaped, detailed error messages go back to the browser, the in-memory rate limit resets, and the RLS policy lets anyone with the public key insert directly. |
| Tooling | `npm run lint` fails because there's no ESLint config. The repo uses ESLint 8, which needs `.eslintrc.cjs`. |
| Accessibility | The sound toggle is a clickable `<img>`, the CV modal has no Esc handling, the mobile menu has no `aria-expanded`, and some text fails contrast checks. |

---

## 5. AI used on this project

### 5.1 Claude Code
Claude Code ran in a cloud container with access to this repo. It:
- read every file;
- installed dependencies and ran the build;
- served the site and tested it in headless Chromium;
- queried GitHub, Netlify and Supabase, read-only.

### 5.2 Skills (from the owner's development notes)
| Skill | What it is | Used for |
|---|---|---|
| `/web-design-guidelines` | Vercel's Web Interface Guidelines, a checklist covering accessibility, focus, forms, animation, typography and performance | A line-by-line code review. |
| `/pro-design` | A process: brand → patterns → motion → verify in a real browser | Design critique. |
| `/taste-design` | Leonxlnx's "taste-skill", design rules drawn from a study of 247 sites | A review against its rules. Its own scripts were not run because they were unreviewed external code, so the rules were applied manually. |
| `/playwright-cli` | Microsoft Playwright driving Chromium | Screenshots at 1440 px and 390 px, plus console errors, network requests and an overflow check. |

### 5.3 Connectors
- **GitHub:** the repo is public, with 1 fork.
- **Netlify:** `tanmay3dportfolio` serves the domain.
- **Supabase:** the project the site uses, `fmgbumhdrgitaujjcrmu`, is a Supabase project. The email key lives there as the `RESEND_API_KEY` edge function secret.

### 5.4 The multi-model review
Twelve agents reviewed the plan in three tiers, using four Claude models. Each agent had its own context and the same read-only brief, and wrote a markdown review that was passed up a tier.

- **Tier 3, specialists:**
  - On Opus: Architect, Red Team, Visual Design, AI Systems.
  - On Sonnet: UX & Accessibility, Performance, Messaging.
  - On Haiku: DevOps.
- **Tier 2, division heads:** Engineering (Sonnet), Product & Growth (Fable), Risk/Security & AI (Opus). Each merged their reports and settled the conflicts between them.
- **Tier 1, the CEO:** on Opus. Made the final rulings and caught errors in the heads' positions.

Corrections caught during review:
- The page-weight saving is about 10 MB, not 30 MB.
- Home does have an `h1`, but only at stage 1.
- ESLint 8 needs `.eslintrc.cjs`, not a flat config.
- `hero.jpg` is not loaded by visitors.
- The Fox preload is at line 71.

### 5.5 AI inside the site
None yet. An "Ask my portfolio" assistant is **deferred** (decision #30). The proposed design:
- **Context:** all content goes into one cached prompt with citations. The content is only about 5–10k tokens, so there's no vector search.
- **Models:** Haiku by default, Sonnet for harder questions.
- **Limits:** a spend cap and a per-visitor limit.
- **Launch gate:** an eval suite must pass before it goes live.

---

## 6. Source documents
| Document | What it is | How it applies |
|---|---|---|
| Development notes | The design → review → verify workflow | The process for every change (#3). |
| Resume Panel | A 7-reviewer resume critique with a never-invent rule | Run on the CV against job ads (#18). The output is suggestions only. |
| AI Agent 8 Layers | A production checklist for AI apps (prompt, RAG, tools, access, guardrails, cache, router, observability) plus evals | The bar the deferred assistant must clear (#30). |
| Cinematic Job Application | Story → demo → 30/60/90 plan | `/for/:company` pages (#29). Rejected. |
| Reel 012: 5 Claude Skills | Tools for the Claude workflow | Not site features. Nothing installed. |

---

## 7. Decision status
- **Approved:**
  - #1: work on the `portfolio-v2` branch.
  - #2: one PR per phase, with a deploy preview.
  - #3: use the notes workflow for each phase.
  - #14: sticky Resume/Projects/Email bar.
  - #18: run the Resume Panel.
  - #30: defer the AI assistant.
- **#11:** all published numbers stay; the owner has permission for every number used.
- **#4–10:** dashboard steps for Resend, Supabase and Netlify have been given, ordered so the contact form never goes down. They are waiting on two things:
  - whether Supabase project `fmgbumhdrgitaujjcrmu` can be opened;
  - the `/about` hard-refresh test on the live site.
- **#12 and #16:** explained and awaiting a decision.
  - #12: show the intro card and a still of the island while the 3D loads, on every device.
  - #16: a 1200×630 preview image plus per-page titles.
- **Rejected:** 13, 15, 17, 19–29.
- **Implemented:** nothing yet apart from this file.

---

## 8. Glossary
- **SPA:** single-page app. The host needs a rewrite rule so `/about` serves `index.html`.
- **glTF / GLB:** the standard 3D format for the web. **Draco** is Google's mesh compression for it.
- **Edge Function:** a small server function, here running on Supabase's Deno runtime.
- **RLS (Row Level Security):** per-row access rules in Postgres.
- **Publishable key:** public; it ships in the browser bundle.
- **Service-role key:** a server-only secret with admin access.
- **CORS:** browser rules on which origins may call an API.
- **Deploy preview:** a temporary Netlify URL for a branch or pull request.

## Update: December 2026 round (branch `portfolio-v2`)

**Fixes**
- The Draco 3D decoder is now served from the site itself (`public/draco/`, wired up in `src/models/draco.js`) instead of being fetched from Google at load time.
- `darkMode: 'class'` in `tailwind.config.js`, so the theme toggle controls dark mode (the site still opens in light mode).
- Island stages now cover the whole turn (`src/models/Island.jsx`), so a card is always on screen.
- `public/_redirects` makes refreshes on `/about`, `/videos` etc. work on Netlify.
- Pages are loaded on demand (`React.lazy` in `src/App.jsx`); the first-load script went from about 1.5 MB to about 370 kB.
- `.eslintrc.cjs` and a GitHub Actions check (`.github/workflows/ci.yml`) that runs lint and build.

**New features**
- Intro card with a still of the island while the 3D scene loads (markup in `index.html` as `#boot`, driven by `IntroCard` in `src/pages/Home.jsx`, images `public/island-still*.webp`).
- Link preview image `public/og-image.jpg` (1200x630) and a title per page (`src/components/RouteMeta.jsx`).
- Sticky Resume / Projects / Email bar (`src/components/StickyBar.jsx`).
- Clickable landmarks on the island (`landmarks` in `src/models/Island.jsx`).
- Day and night island that follows the theme toggle (`src/hooks/useTheme.js`, `Sky.jsx`, lights in `Home.jsx`).
- Case-study page per project at `/projects/<slug>` (`src/pages/ProjectDetail.jsx`; text lives in `projects` in `src/constants/index.js`).
- Video filter chips and silent hover previews (`src/components/VideoPlayer.jsx`, `src/pages/Videos.jsx`).
- Publication cards with a one-line summary and a "Read paper" button.
- Keyboard and screen-reader support for the island (focusable canvas with a label, arrow keys, real buttons for markers and sound).



**Mobile performance pass**
- The intro card is plain HTML in `index.html`, so it paints before any script loads.
- The 3D scene lives in `src/components/HomeScene.jsx` and downloads after the intro card is visible.
- The music file is fetched on the visitor's first click, tap or key press instead of at page load.
- Google Fonts load without blocking the first paint.
- `bird.glb` and `plane.glb` were re-compressed (Draco geometry, WebP textures at the same resolution).
- Phones render the 3D scene at up to 1.5x pixel density instead of 2x.

## Security pass: keys and the contact form (25 Dec 2026)

- `.env` is no longer tracked by git and is listed in `.gitignore`; `.env.example` shows which values are needed. Netlify supplies the three public `VITE_SUPABASE_*` values at build time.
- Two Resend keys were committed to this public repo on 10 Feb 2026. Both were checked against Resend on 25 Dec 2026 and are revoked, so they can no longer be used. They remain visible in old commits, which is harmless now.
- The only other key in the history is the Supabase "anon" key, which is public by design.
- The contact form failed because the email function was still using a revoked Resend key. It needs a new key stored as the `RESEND_API_KEY` secret of the Supabase function (Supabase dashboard > Edge Functions > Secrets), never in the repo.
- The email function no longer returns the email provider's error details to visitors, and it escapes the sender's address before putting it in the email.

## Contact form moved to Netlify (25 Dec 2026)

The Supabase project the form used turned out to belong to an account the owner cannot open, so its email key could not be replaced. The form now runs entirely on Netlify:

- `src/pages/Contact.jsx` posts to `/api/contact`.
- `netlify/functions/send-contact-email.mjs` validates the message and sends it through Resend.
- Netlify needs two environment variables: `RESEND_API_KEY` (marked secret) and `CONTACT_TO_EMAIL`.
- The Supabase client, the old Supabase function and the `@supabase/supabase-js` package were removed, so earlier sections of these notes that describe Supabase are history. Messages are no longer copied to a database; they only arrive by email.
- The page's canonical and share addresses use `https://www.tanmayresume.com/`, the site's primary address.
- Netlify runs three add-ons on every build (link checker, sitemap, Lighthouse). The link checker fails a deploy when a link in `index.html` does not load, so external links in the page head should be kept to a minimum.

## Content update (25 Dec 2026)

- Projects: added "Ava - Voice AI Agent" (repo `multiple-api-agent`), described only with what the code shows. It has not been run on live calls, so the card makes no production claims.
- Videos: the Comu card links to Comu's product page; the Sony card says it is a self-made concept piece.
- Brand videos: Comu asked to review each video before it goes live, and Ecogear content is a gifted collaboration that must be disclosed as gifted. Check with the brand before adding a new brand video.
