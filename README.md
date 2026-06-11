# Sai Kusal — Portfolio

A cinematic, 3D-driven personal portfolio for **Sai Kusal, Senior AI Engineer**. Showcases agentic AI projects, skills, career impact, and experience.

Built with **React + TypeScript + Vite**, **Three.js** (via React Three Fiber + drei), and **Framer Motion**.

## Sections

- **Hero** — interactive 3D "AI core" (wireframe icosahedron, orbiting nodes, energy rings, starfield) with mouse parallax.
- **Projects** — OpsMitra, Kramik, and ASSISTRO as glassmorphic cards with metrics, highlights, and live links.
- **Skills** — a draggable 3D skill constellation; nodes sized by depth, colored by domain, with hover detail.
- **Impact** — animated count-up metrics (MTTR, deploy time, latency, signal coverage).
- **Experience** — vertical career timeline plus certifications, education, and achievements.
- **Contact** — email, phone, LinkedIn, and GitHub.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Deploy

The project is ready for **Vercel** (or any static host). Push to a Git repo and import, or:

```bash
npm i -g vercel
vercel
```

`vercel.json` includes an SPA rewrite so all routes serve `index.html`.

## Edit your content

All resume content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts). Update projects, skills, experience, certifications, and contact links there — the UI updates automatically.
