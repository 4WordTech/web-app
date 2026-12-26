# 4wordtech

Frontend marketing website for **4wordtech**, a startup that provides IT services to clients — websites, web and mobile apps, cloud, AI, integrations, and ongoing support.

This repo is the public site only (Next.js App Router). There is no database and no auth. The contact form needs a webhook before it can deliver messages.

## Frontend stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) 16 (App Router) |
| Language | TypeScript |
| UI | React 19 + [Tailwind CSS](https://tailwindcss.com/) v4 |
| Motion | CSS scroll-driven animation, plus a scroll-scrubbed image sequence in the hero |
| Art | Isometric line drawings in SVG ([`src/components/iso`](src/components/iso)), and Blender renders printed as halftones ([`3d/`](3d)) |
| Fonts | Host Grotesk and DM Mono via `next/font` |

Brand copy, services, example projects, pricing, and FAQs live in [`src/lib/content.ts`](src/lib/content.ts) so you can edit text without hunting through components.

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm (comes with Node)

## How to run

```bash
git clone https://github.com/4WordTech/web-app.git
cd web-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app hot-reloads when you change files.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Project layout

```
src/
  app/              # Routes (pages), layout, SEO, contact API stub
  components/       # Header, footer, hero, shared UI
  lib/
    content.ts      # All site copy — edit here first
    utils.ts        # Small helpers
public/             # Logo, 3D renders
3d/                 # Blender scripts and the app screens used as textures
```

The 4wordtech mark is inlined in [`src/components/Logo.tsx`](src/components/Logo.tsx) (uses `currentColor`). A static copy also sits at [`public/logo.svg`](public/logo.svg).

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero, services, why us, example work, process, about, who we help, CTAs |
| `/services` · `/services/[slug]` | Service index and a page for each of the seven services |
| `/work` · `/work/[slug]` | Concept projects (invented companies, labelled as concepts) |
| `/about` | Story, mission, mindset, skills |
| `/contact` | Brief builder + form, email / WhatsApp / phone / calendar |
| `/process` | Discovery → build → launch → support |
| `/pricing` | Starter / Growth / Scale (starting-from prices) |
| `/blog` · `/blog/[slug]` | Insights (placeholder posts) |
| `/careers` | Open roles (placeholder) |
| `/faq` | Common questions |
| `/privacy` · `/terms` | Legal stubs |

Details to replace before going live are marked `PLACEHOLDER` in `src/lib/content.ts` (contact details, socials, rates, founder story).

## 3D objects

Every object is built by script, so any of them can be changed and rendered again:

```bash
blender -b --factory-startup -P 3d/build.py -- product,ai --samples 160 --out <abs path>/3d/renders/final
node 3d/screens/quiet.js   # project screens in the site palette (needs playwright-core)
python 3d/prints.py        # halftone prints and screens into public/
node 3d/screens/og.js      # share image, with the site running
```

`3d/kit.py` holds the shared materials, lighting and shapes. `3d/screens/screens.html` holds the app interfaces shown on the devices.

## What is not wired yet

This is frontend-first. Safe to ship as a static-looking site, but these still need a real integration:

- **Contact form** — `POST /api/contact` forwards to `CONTACT_WEBHOOK_URL`. Until that is set, the form says so and offers email instead.
- **Calendar / WhatsApp / socials / phone / email** — dummy values in `site` inside [`src/lib/content.ts`](src/lib/content.ts).
- **Domain** — `metadataBase` in [`src/lib/seo.ts`](src/lib/seo.ts) is set to `https://4wordtech.com`. Change it to your real domain before SEO / Open Graph matter.

## License

Private project for 4wordtech. Update this section if you publish it under a specific license.
