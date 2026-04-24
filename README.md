# Ansh Chandpara — Portfolio Website

Personal portfolio for Ansh Chandpara — director, title designer, and filmmaker. Selected work across title design, film, music videos, product films, and events.

## Stack

- Vanilla HTML / CSS / JavaScript — no build step, no framework
- Google Fonts: **Instrument Serif** (display) and **Inter** (body)
- Animations via CSS + `IntersectionObserver`

## Running locally

Any static file server works. The simplest:

```bash
# Python 3
python3 -m http.server 8000
# or
npx serve .
```

Then open <http://localhost:8000>.

## Structure

```
.
├── index.html          # single-page site
├── css/
│   └── style.css       # all styles (design tokens at :root)
├── js/
│   └── main.js         # nav, reveal-on-scroll, filters, parallax
├── assets/
│   ├── videos/
│   │   └── hero-loop.mp4   # background hero loop
│   └── images/
│       └── hero-poster.jpg # fallback poster frame
└── README.md
```

## Editing work items

Each project card is a `<li class="card">` in `index.html` inside `#grid`. To add or change a project:

1. Duplicate an existing `<li>`.
2. Update the `data-cat` (one of `titles`, `mv`, `pv`, `events`).
3. Change the heading, subtitle, numbering, and `--accent` color (used in the placeholder thumbnail gradient).
4. Once you have real thumbnails, replace the `<span class="card__ph">` with an `<img>` or `<video>` tag pointing at `assets/...`.

## Deployment

This is a static site — any host works. Recommended:

- **GitHub Pages:** in the repo settings, set Pages → Source → `main` branch, `/ (root)`.
- **Vercel / Netlify:** import the repo, no build command needed, output directory `.`.

## Notes on media

The hero background uses a compressed loop (`Website Home Loop 03.mp4`, ~46 MB) that's safely under GitHub's 100 MB-per-file limit. The larger production masters (edits, BTS, event reels) stay out of the repo — host those on Vimeo / YouTube / a CDN and reference them here.

---

© Ansh Chandpara
