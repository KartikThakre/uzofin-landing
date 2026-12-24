# UzOFin — React Landing Page

A component-based React + Vite implementation of the UzOFin landing page, updated with the exported Figma artwork supplied for the interview task.

## Tech stack
- React 19 with functional components and hooks
- Vite 6
- SCSS (Sass)
- GSAP + ScrollTrigger for entrance and scroll animations
- Lucide React icons

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Deployment

### Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Select **Vite** (or use the detected defaults).
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

### Netlify
1. Push the project to GitHub and import it in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy.

## Project structure

```text
src/
  animations/       GSAP registration
  assets/figma/     Exported Figma artwork and derived card crops
  components/       Navbar, buttons, logo, preloader, sound toggle
  hooks/            Reusable page animation hook
  sections/         Hero, financial suite, solutions, API, features, footer
  styles/           Global SCSS and layout styles
  App.jsx           Page composition only
  main.jsx          React entry point
```

## Figma assets
The original supplied exports are retained in `src/assets/figma/`. The composite carousel export is additionally cropped into individual card images for responsive rendering. The hero ring artwork, 3D ribbon, ambient glow, laptop visual, and API background are used in their corresponding page sections.

## Assumptions and known limitations
- The exported Figma artwork was provided as raster assets; the implementation uses those exact exports rather than recreating their gradients and 3D artwork with CSS.
- Some long-page section copy and layout are based on the existing implementation and should be checked against the full Figma page/prototype before final submission.
- Cross-browser behavior uses standard CSS with fallbacks and reduced-motion handling; final visual QA should still be performed in current Chrome, Firefox, Edge, and Safari.
- Sound is opt-in and off by default.
- The 3D artwork is rendered as the supplied image asset; no separate Three.js scene is necessary for this exported design.

## Accessibility and motion
- Navigation includes a mobile menu.
- Images used only for decoration have empty alt text.
- Keyboard focus styles and `prefers-reduced-motion` handling are included.

## Folder structure

- `components/` reusable UI, `sections/` page sections, `data/` content
- `hooks/`: usePageAnimations, useMarquee, useClickSound, useDismiss
- `styles/`: `global.scss` only imports; partials are in `base/`, `components/`, `sections/`


## Live Demo

**Live Website:** https://uzofin-landing.vercel.app/

**GitHub Repository:** https://github.com/KartikThakre/uzofin-landing

## Project Overview

UzOFin is a modern landing page for AI-powered banking, payment, payout, and merchant onboarding solutions.

The website is developed using React.js with a reusable component-based architecture, SCSS styling, and GSAP animations, following the provided Figma design reference.

## Key Features

- Responsive layouts for desktop, tablet, and mobile.
- Reusable React functional components and hooks.
- Figma-provided visual assets and illustrations.
- GSAP-powered entrance and scroll animations.
- Interactive navigation and dropdown menus.
- Hover effects and smooth transitions.
- Optional sound effects with a mute control.
- Reduced-motion accessibility support.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run preview` | Previews the production build |

## Browser Compatibility

The implementation targets modern versions of:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Apple Safari

Final browser-specific testing should be completed before production release.

## Submission

This project was developed as part of the Senior Frontend Engineer interview assignment using the provided Figma design and prototype.
