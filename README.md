# Logisto — business card website

Single-page static website. Builds to static files served via GitHub Pages.

## Tech stack

- **Vite 5** — build tool / dev server
- **TypeScript** — app code (type-checked with `tsc --noEmit`, no framework)
- **motion** ([motion.dev](https://motion.dev)) — animations (scroll reveal, stagger, scroll-linked effects)
- **sharp** — dev-only script that generates PNG favicons and the OG image
- Plain HTML + CSS (CSS custom properties), form submission via Web3Forms (no backend)

## Local development

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build to dist/ (tsc --noEmit + vite build)
npm run preview  # serve the built dist/ locally
```

## Project structure

```
index.html            # markup + <head> (SEO/meta)
src/
  main.ts             # entry point (init i18n, form, mobile nav, animations)
  animations.ts       # all animation logic (motion)
  i18n.ts             # UA/EN translations + language switch
  form.ts             # form validation + Web3Forms submission
  style.css           # all styles (CSS variables)
  assets/             # images processed by Vite (imported in CSS)
public/               # static assets copied as-is (logos, favicons, video/, images/)
scripts/              # generate-favicons.mjs (one-off, via `npm run favicons`)
.github/workflows/    # deploy.yml — CI build & deploy to GitHub Pages
vite.config.ts        # base: "./" (works on a project-page subpath)
tsconfig.json
```

## Deploy

Push to `main` — GitHub Actions (`.github/workflows/deploy.yml`) automatically runs
`npm ci` + `npm run build` and publishes `dist/` to GitHub Pages.

```bash
git push origin main
```

One-time repo setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
