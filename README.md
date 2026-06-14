# Unnmay Foundation

Official website for Unnmay Foundation — a non-profit running chess education and
financial literacy programmes in government and private schools across Uttarakhand.

Programmes featured on the site:

- **Kha Chan Humra GM** — chess talent programme
- **Chess to Capital** — financial literacy initiative (NFLAT / NISM aligned)

## Tech stack

- Vite + React + TypeScript
- Tailwind CSS + shadcn-ui
- React Router (client-side routing)

## Running locally

```bash
npm install
npm run dev      # starts the dev server on http://localhost:8080
```

## Build

```bash
npm run build    # outputs static files to dist/
npm run preview  # serve the production build locally
```

## Deployment

The site is a static SPA. Deployment config for Render lives in `render.yaml`
(build command, publish directory, and the SPA rewrite rule).

## Contact form

The contact form uses EmailJS (client-side). The public service/template/key
IDs live in `src/pages/Contact.tsx`.
