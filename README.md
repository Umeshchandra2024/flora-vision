# FloraVision — Product Listing Page

A pixel-focused recreation of the **FloraVision** Figma product listing page, built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. Dark forest palette, vibrant lime-green accents, glass cards, fully responsive from **320 px → 1440 px+**.

---

## Tech stack

| Layer            | Tool                                            |
|------------------|-------------------------------------------------|
| Framework        | Next.js 14 (App Router)                         |
| Language         | TypeScript                                      |
| Styling          | Tailwind CSS, custom theme tokens               |
| Fonts            | Inter + Playfair Display (via `next/font`)      |
| Images           | `next/image` (local `public/images/*` + Unsplash) |
| Lint             | ESLint (`eslint-config-next`)                   |

---

## Features

- **Sections:** Navbar (with mobile drawer), Hero with floating product card, Trendy Plants, Top-Selling grid, Customer Reviews, O₂ feature carousel, Footer with newsletter.
- **Reusable components:** `Navbar`, `HeroBanner`, `TrendPlantCard`, `PlantCard`, `SectionTitle`, `TestimonialCard`, `O2PlantsSection`, `Footer`, `Button`, `Logo`, icon set.
- **Responsive:** Mobile-first; grid collapses (3 → 2 → 1), navbar collapses to a slide-over drawer, horizontal cards stack vertically.
- **Interactivity:** Working O₂ carousel (prev/next + dot pagination), mobile drawer (with ESC + outside click), newsletter form, hover/focus/active states everywhere.
- **Accessibility:** Semantic landmarks, descriptive `alt`s, keyboard-focusable controls, visible focus rings, aria labels on icon buttons.

---

## Prerequisites

- **Node.js 18.18+** (Node 20 LTS recommended) — [download](https://nodejs.org/)
- **npm** (ships with Node)
- A modern browser

Verify:

```powershell
node -v
npm -v
```

---

## Setup

### 1. Clone the repo

```powershell
git clone <your-repo-url>
cd flora-vision
```

If you already have this folder, just `cd` into it:

```powershell
cd "c:\Users\acer\Downloads\Front-end test\flora-vision"
```

### 2. Install dependencies

```powershell
npm install
```

This installs Next.js, React, Tailwind, TypeScript, and dev tooling. First run takes a couple of minutes.

---

## Run locally (development)

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Edits to files under `src/` hot-reload automatically.

**Stop the server:** press `Ctrl + C` in the terminal.

**Use a different port:**

```powershell
npm run dev -- -p 3001
```

---

## Production build & preview

```powershell
npm run build   # builds to .next/
npm start       # serves the production build on port 3000
```

---

## Other useful scripts

```powershell
npm run lint    # ESLint check
```

---

## Project structure

```
flora-vision/
├── public/
│   └── images/                 # Local plant + avatar images
│       ├── hero-main-plant.png
│       ├── aglaonema.png
│       ├── trendy-cream-pot.png
│       ├── trendy-blue-pot.png
│       ├── monstera.png
│       ├── cactus.png
│       ├── snake-plant.png
│       ├── plantain-lilies.png
│       ├── fiddle-leaf.png
│       ├── o2-feature-plant.png
│       └── avatar-1.png … avatar-3.png
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + fonts
│   │   ├── page.tsx            # Page composition
│   │   └── globals.css         # Tailwind layers + custom utilities
│   └── components/
│       ├── Navbar.tsx
│       ├── HeroBanner.tsx
│       ├── TrendPlantCard.tsx
│       ├── PlantCard.tsx
│       ├── SectionTitle.tsx
│       ├── TestimonialCard.tsx
│       ├── O2PlantsSection.tsx
│       ├── Footer.tsx
│       ├── Button.tsx
│       ├── Logo.tsx
│       └── icons.tsx
├── tailwind.config.ts          # Color tokens (flora-bg, flora-accent, …)
├── next.config.mjs             # next/image remote patterns
├── tsconfig.json
└── package.json
```

---

## Images

- **Local images** live in `public/images/` and are referenced as `/images/<file>.png`.
- **Remote images** are served from `images.unsplash.com` and are allow-listed in `next.config.mjs`.

To swap an image, drop your file into `public/images/` with the same filename, or update the path in the relevant component / `src/app/page.tsx`.

---

## Theming

Color tokens live in `tailwind.config.ts` under `theme.extend.colors.flora`:

| Token             | Value      | Usage                          |
|-------------------|-----------|---------------------------------|
| `flora-bg`        | `#060B08` | Page background                 |
| `flora-surface`   | `#101A10` | Card / section surfaces         |
| `flora-accent`    | `#9FE870` | Primary buttons, accents        |
| `flora-accentMuted` | `#7FC25A` | Hover state                    |
| `flora-gold`      | `#F2B600` | Review stars                    |

---

## Deployment

### Vercel (recommended)

1. Push this folder to a **public** GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. **Framework preset:** Next.js (auto-detected).
4. **Root directory:** `flora-vision` if the repo root is the parent folder; `.` if the repo root *is* `flora-vision`.
5. Click **Deploy**. No env vars required.

### Render

Create a **Web Service** with:

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Node version: 20.x

### Netlify

Use the official [Next.js runtime](https://docs.netlify.com/integrations/frameworks/next-js/overview/) and the default build command `npm run build`.

---

## Troubleshooting

### `Cannot find module './XXX.js'` from `.next/server/...`

Stale Next.js build cache. Stop the dev server, then:

```powershell
Remove-Item -Recurse -Force .next
Remove-Item -Recurse -Force node_modules\.cache
npm run dev
```

### `next/image` complains about an external hostname

Add the hostname to `next.config.mjs`:

```js
images: {
  remotePatterns: [
    { protocol: "https", hostname: "your-host.com", pathname: "/**" },
  ],
},
```

### Port 3000 already in use

```powershell
npm run dev -- -p 3001
```

### Reset everything

```powershell
Remove-Item -Recurse -Force node_modules, .next
npm install
npm run dev
```

---

## License

MIT — use freely for portfolios and coursework. If you ship commercially, replace stock imagery with assets you own or are licensed to use.
