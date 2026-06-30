# Bruta

Landing page template for a burger joint — a fictional Argentine _hamburguesería_ used as a demo. Dark, warm aesthetic with a full menu and a custom logo.

> All content (name, address, phone, email, photos) is fictional and for demonstration only.

## Stack

- **Next.js 16** (App Router)
- **TypeScript** (strict)
- **Tailwind CSS v4**
- **Framer Motion** for animations
- **next/image** with remote images from Unsplash

No backend and no database — everything is on the frontend.

## Features

- Hero, About, Menu highlights and Footer on the home page
- Dedicated `/menu` page with a sticky category bar and scroll-spy
- Active-section highlighting in the nav via `IntersectionObserver`
- Lazy-loaded images with a blur placeholder
- Open Graph / Twitter metadata and a custom SVG favicon

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize

All site content lives in [`app/lib/data.ts`](app/lib/data.ts): restaurant identity, contact details, the full menu, image URLs and opening hours. Editing that single file re-skins the whole site.

Remote image hosts are configured in [`next.config.ts`](next.config.ts) under `images.remotePatterns`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Deploy

Deploys as a static site on any Next.js host. To deploy on Vercel, import the repository and accept the defaults — no environment variables are required.
