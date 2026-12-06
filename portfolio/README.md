# Khaled Seifullaha — Portfolio

A personal site for a talent acquisition professional: editorial typography, a warm
charcoal-and-champagne palette, and a few live recruitment tools embedded as case studies.

Live: [khaledseifullaha.vercel.app](https://khaledseifullaha.vercel.app)

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4 |
| Type | Fraunces (serif), Plus Jakarta Sans, JetBrains Mono |
| Hosting | Vercel |

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Masthead, selected work, featured case study, approach, experience, contact |
| `/about` | Profile, philosophy, facts panel, milestones, education, certifications |
| `/experience` | Career timeline, education rail, certifications |
| `/skills-services` | Bento grid of competencies and services |
| `/contact` | Direct channels plus a mailto composer form |
| `/job-poster` | Live AI Job Poster Generator demo |
| `/api/job-poster/extract` | Route handler that parses a job description |

## Content

All copy, links, projects, stats, principles, facts, education, and certifications live in
one file:

```
data/site.ts
```

Edit that file and every page updates. Nothing else needs touching to change wording,
add a project, or rotate a stat.

## Design system

`app/globals.css` holds the token layer (`--bg`, `--accent`, `--surface`, `--border-glass`,
easing curves, shadows) followed by component styles: `.hero-title`, `.section`,
`.route-card`, `.project-card`, `.featured-case`, `.timeline`, `.stat-strip`,
`.marquee-band`, `.contact-form`, and the rest.

Component styles are grouped under a `2026 UPGRADE` banner near the end of the file, so
the original token layer stays readable.

## Local development

```bash
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

On low-memory machines, use the webpack builder and raise the heap:

```bash
# Windows PowerShell
$env:NODE_OPTIONS="--max-old-space-size=3072"; npx next build --webpack
```

## CV

`public/Khaled-Seifullaha-CV.pdf` is generated from `scripts/cv.html` so the PDF and the
site never drift apart. To regenerate:

```bash
# Windows: Chrome or Edge installed
chrome --headless=new --no-pdf-header-footer \
  --print-to-pdf="public/Khaled-Seifullaha-CV.pdf" "scripts/cv.html"
```

The template is A4, single page, ATS-friendly: real text, no tables, no columns for
critical content.

## SEO

`app/layout.tsx` sets metadata plus `Person` JSON-LD; `app/sitemap.ts` and `app/robots.ts`
point at the canonical domain `https://khaledseifullaha.vercel.app`.
