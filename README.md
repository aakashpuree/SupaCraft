# SupaCraft

The free, open-source investor discovery list. A directory of 1,184 investors
across 70 countries — every profile, filter and contact is free. No Pro tier, no locks.

## What's inside

- `src/` — Next.js (App Router) app in React + JavaScript
  - `src/app/page.jsx` — home (hero, stats, how it works, featured)
  - `src/app/find/` — searchable, filterable investor directory
  - `src/app/countries/` — investors grouped by country
  - `src/app/data/` — data analysis page (charts + downloads)
  - `src/app/investors/[slug]/` — investor profile pages
- `public/data/` — the dataset, shipped with the frontend
  - `investors-full-information.csv` / `.json` — original files (downloadable)
  - `investors.json` — cleaned dataset the app runs on
- `public/images/investors/` — downloaded, compressed logos & photos
  (favicons + photos, resized for fast loading)

## Data quality

The list combines open directories (openvc, vc_directory, fund databases, public angel lists)
with the original hand-checked set of 148. Directory data can contain mistakes (missing
emails, odd phone formats, outdated AUM figures). Verify anything important with the
investor directly before relying on it.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Static build (pure frontend)

`npm run build` exports a fully static site into `out/` — no Node server needed.
Serve it with any static host:

```bash
npm run build
npx serve out   # or any static host (Netlify, Vercel, GitHub Pages, nginx…)
```

## License

Open source — use the data and the code freely.
