# FloraVision — Product Listing Page

Pixel-focused **FloraVision** landing page built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. It mirrors the provided FloraVision Figma reference: dark forest palette, gold accents, glass-style panels, and responsive layouts from mobile (320px) to desktop (1440px+).

## Features

- **Sections:** Navbar (drawer on mobile), hero with featured card, trendy plants, top-selling grid, customer reviews, O₂ feature carousel, footer with newsletter.
- **Components:** `Navbar`, `HeroBanner`, `PlantCard`, `TrendPlantCard`, `SectionTitle`, `TestimonialCard`, `O2PlantsSection`, `Footer`, `Button`, `Logo`.
- **A11y:** Semantic landmarks, focus rings, keyboard-friendly controls, descriptive `alt` text on imagery.
- **Performance:** `next/image` with remote patterns for optimized, responsive photos.

## Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or newer (20 LTS recommended)
- npm (bundled with Node)

## Setup

```bash
git clone <your-repo-url>
cd flora-vision
npm install
```

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push this folder to a **public GitHub** repository.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js**. Root directory: `flora-vision` (if the repo contains only this app, use `.`).
4. Deploy — no extra environment variables are required.

Alternative: deploy on [Render](https://render.com) using a **Web Service** with build command `npm install && npm run build` and start command `npm start`.

## Project structure

- `src/app/page.tsx` — page composition
- `src/components/*` — reusable UI
- `tailwind.config.ts` — FloraVision color tokens and typography
- `next.config.mjs` — remote image patterns for Unsplash assets

## License

MIT — use freely for portfolios and coursework; replace imagery with your own assets for commercial launches if required by the photographer license.
