# MTB Lifts — Corporate Website

Corporate website for **MTB Lifts Private Limited** — a Hyderabad-based elevator
company (est. 2006) specializing in belt-driven home lifts, MRL elevators,
passenger, hospital, goods, hydraulic and capsule lifts, along with AMC,
preventive maintenance, modernization, 24×7 breakdown support and IoT-enabled
smart monitoring.

Built with React 18 + TypeScript + Vite + React Router.

---

## Tech stack

| Layer      | Choice                                                     |
| ---------- | ---------------------------------------------------------- |
| Framework  | React 18 (`createRoot`, `StrictMode`)                      |
| Language   | TypeScript 5.9                                              |
| Build      | Vite 7 (code-split routes, hashed assets)                  |
| Routing    | React Router 6 (`BrowserRouter`, lazy route chunks)        |
| Styling    | Plain CSS custom properties + sections-based stylesheets    |
| Linting    | ESLint 9 + `typescript-eslint` + `eslint-plugin-react-hooks` |

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server
npm run lint    # lint (zero-warning policy)
npm run build   # type-check + production build → dist/
npm run preview # serve the production build locally
```

## Project structure

```
public/                     Static assets (favicon, OG image, robots.txt,
                            sitemap.xml, 404.html, company-profile PDF)
src/
  components/
    layout/                 Header, Footer, FloatingActions, Layout, ScrollToTop
    sections/               Home-page sections (Hero, Stats, Services, ...)
    svg/                    Inline SVG artwork (Logo, Icons, HeroVisual, ...)
    ui/                     Button, PageHero, Reveal, SectionHeader
  data/                     Typed content: company, services, products,
                            industries, technology, projects, values, process,
                            navigation, SEO metadata
  hooks/                    useInView, useCountUp, usePageMeta
  pages/                    Home, Solutions, Services, Industries, Technology,
                            Projects, About, Contact, NotFound
  styles/                   tokens.css → base/layout/components/sections*.css
  utils/                    contact (mailto/whatsapp/tel builders)
```

## Key implementation notes

- **Performance** — Each route beyond the home page is lazy-loaded; the main
  bundle stays under ~75 kB gzip. SVGs are inlined as React components.
- **Accessibility** — Semantic landmarks, skip link, focus-visible styles,
  `prefers-reduced-motion` support (reveals and count-ups render instantly),
  aria labels on decorative/icon controls.
- **SEO** — Per-page `<title>`/meta description + canonical + Open Graph/Twitter
  cards via `usePageMeta`, `robots.txt`, `sitemap.xml` and Organization
  JSON-LD in `index.html`.
- **Scroll animations** — `useInView` (IntersectionObserver) powers the `Reveal`
  wrapper; `useCountUp` animates the stats with an eased rAF loop.
- **Contact flow** — The contact form builds a `mailto:` link (no backend) with
  success/error states, and quick actions use `tel:`/`https://wa.me/` links.

## Deployment

The site is fully static. On **Netlify/Vercel**: point the site at the repo,
build command `npm run build`, output directory `dist` (SPA redirect rules are
in `public/_redirects`). On **GitHub Pages**: `public/404.html` forwards deep
links to `#/path` and `main.tsx` restores the clean URL.

> Verify/update the domain in `index.html` (canonical, OG/Twitter URLs),
> `public/sitemap.xml` and `public/robots.txt` before going live.

### GoDaddy cPanel

This is a static Vite site; do not run `npm run dev` as the production server.
Run `npm run build`, then upload the **contents** of `dist/` to the domain's
document root (usually `public_html/`) using cPanel File Manager. The build
includes `.htaccess` rewrite rules so direct visits to React Router pages load
correctly. In cPanel, make sure the domain's document root contains `index.html`
and the `assets/` directory.

### GoDaddy App Platform

The app's `dev` script detects `NODE_ENV=production` and serves the production
build on `0.0.0.0`, using GoDaddy's `PORT` environment variable. Keep the
platform build command as `NODE_ENV=production npm run build` and the serve
command as `NODE_ENV=production npm run dev`. The build must complete before
the serve command starts.
