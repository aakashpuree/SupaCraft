# SupaCraft

**Every investor, free and open.**

[![Live site](https://img.shields.io/badge/live-supacraft.aakashpuree.com-8b5cf6)](https://supacraft.aakashpuree.com)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)](https://react.dev)
[![Open source](https://img.shields.io/badge/open%20source-yes-0e9f6e)](https://github.com/aakashpuree/SupaCraft)
[![GitHub stars](https://img.shields.io/github/stars/aakashpuree/SupaCraft?style=social)](https://github.com/aakashpuree/SupaCraft/stargazers)

SupaCraft is a free, open-source investor discovery platform for startup founders.
It is a searchable directory of **1,184 investors across 70 countries and 335 cities** —
venture funds, angel investors, angel networks, accelerators, corporate VCs, family
offices and more. Every profile, filter, contact detail and download is free.
No Pro tier, no login, no email wall.

**Live website:** [supacraft.aakashpuree.com](https://supacraft.aakashpuree.com)
**Repository:** [github.com/aakashpuree/SupaCraft](https://github.com/aakashpuree/SupaCraft)

![SupaCraft preview](public/og-image.png)

---

## ⭐ Star this repository

If SupaCraft helps you find investors, run your research or build something useful,
please **star the repo** — it helps more founders discover a free alternative to paid
investor databases.

[![Star SupaCraft on GitHub](https://img.shields.io/badge/⭐_Star_SupaCraft_on_GitHub-151515?style=for-the-badge&logo=github)](https://github.com/aakashpuree/SupaCraft/stargazers)

### Get started in this repo

1. **Star** the repository with the button above.
2. **Clone** it and run it locally (full steps in [Quick start](#-quick-start-run-it-locally)).
3. **Contribute** a data fix, a new investor or a code improvement — see [Contributing](#-contributing).

---

## Why SupaCraft

Most investor lists hide the useful part behind a paywall: an email needs a Pro plan,
a filter needs a subscription, and exporting the data is locked. SupaCraft takes the
opposite approach.

- **Free forever** — no Pro tier, no sign-up, no locked contacts.
- **1,184 investor profiles** — funds, angels, accelerators, corporate VCs, family offices and more.
- **70 countries, 335 cities** — from San Francisco and London to Singapore, Bengaluru, Kathmandu and beyond.
- **$650B+ tracked AUM** — where AUM is publicly known (AUM or net worth), across the list.
- **Open data** — the full dataset ships with the site as CSV and JSON.
- **Open source** — the code and data are on GitHub.
- **Instant search** — describe your startup in one line and filter by country, type, sector, stage, city, pitches and email availability.
- **Beautiful, fast UI** — static export, light mode by default, dark mode toggle, responsive on phones.

---

## Features

- **Home page** — one-line startup search, live stats, how it works, featured investors, free dataset downloads and a founder Q&A section.
- **Find investors** (`/find`) — full search and filters for country, investor type, sector, stage, city, takes pitches, public email and known AUM; sort by newest, oldest, AUM or name; shareable URL filters; CSV/JSON export of results.
- **Countries** (`/countries`) — browse investors by country with city, type and sector summaries.
- **Data analysis** (`/data`) — charts for countries, types, stages, sectors, cities and AUM by country, plus CSV/JSON downloads.
- **Investor profiles** (`/investors/[slug]`) — 1,184 statically generated profile pages with bio, sectors, stages, check size, key people, contact details, socials and related investors.
- **Q&A** (`/faq`) — search-optimised answers for founders about finding investors, contacting VCs and angels, fundraising and using the dataset.
- **Shares & SEO** — per-page metadata, canonical URLs, Open Graph and Twitter cards, dynamic-ready OG images, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, JSON-LD (`WebSite`, `FAQPage`, `ProfilePage`, `BreadcrumbList`) and `/llms.txt` for AI search engines.
- **Personalised share links** — every investor profile and the Q&A page includes prefilled share buttons for X, LinkedIn, WhatsApp and copy-link.

---

## The process behind SupaCraft

SupaCraft was built as an end-to-end open-data project: collect public investor data,
clean it into one schema, build a fast free interface, make it discoverable, and ship
the dataset alongside the site.

1. **Collection** — Investor records were combined from open public directories
   (including OpenVC, VC directories, fund databases and public angel lists) together
   with an original hand-checked set of 148 profiles.
2. **Normalisation** — Records were merged into one consistent schema: `slug`, name,
   investor type, country, country code, city, role, website, emails, phone, AUM/net
   worth, check size, sectors/themes, investment stages, key person, socials, source URL
   and notes.
3. **Enrichment** — Sector themes and stage tags were normalised so filtering works
   consistently. Logos and photos were downloaded and compressed into
   `public/images/investors/` for fast loading.
4. **Data quality checks** — Duplicate, incomplete and non-investor entries were
   removed; the cleaned app dataset is shipped as `public/data/investors.json`, while
   the original full export stays available as CSV/JSON.
5. **Frontend** — A static-optimised Next.js App Router site in React with a token-based
   design system, responsive layouts, light-first theme with an optional dark mode, and
   zero backend requirements.
6. **Discovery** — Every route has its own title, description, canonical URL and social
   card; all pages plus all 1,184 profiles are in the sitemap; an FAQ section answers
   real founder queries with `FAQPage` structured data; and `/llms.txt` / `/llm.txt`
   describe the site for AI search.
7. **Release** — `npm run build` exports a fully static site into `out/`, deployed at
   [supacraft.aakashpuree.com](https://supacraft.aakashpuree.com).

> **Data quality note:** Directory data can still contain mistakes — missing emails,
> odd phone formats or outdated AUM figures. SupaCraft is independent and not affiliated
> with the investors listed. Always verify important details on the investor's own
> website before relying on them.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, static export) |
| UI | React 19, plain CSS design tokens in `src/app/globals.css` |
| Fonts | Inter + Inter Tight via `next/font/google` |
| Data | In-repo JSON/CSV in `public/data`, no database or server |
| SEO | Next.js Metadata API, `sitemap.js`, `robots.js`, `manifest.js`, JSON-LD, `llms.txt` |
| Images | Local compressed logos/photos, System.Drawing-generated OG share cards |

---

## 🚀 Quick start: run it locally

### Requirements

- **Node.js 20 or newer** (LTS recommended)
- **npm** (comes with Node.js)
- Git

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/aakashpuree/SupaCraft.git
cd SupaCraft

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:3000** in your browser. The dev server listens on
`0.0.0.0:3000`, so you can also use it from another device on the same network:

```
http://YOUR-LOCAL-IP:3000
```

(Find your computer's local IP with `ipconfig` on Windows or `ifconfig` / `ip addr` on
macOS/Linux.)

### Production static build

The site is a pure static export — no Node server is needed in production.

```bash
npm run build
npx serve out
```

The complete static site is written to the `out/` folder. Upload `out/` to any static
host: Vercel, Netlify, Cloudflare Pages, GitHub Pages, nginx, S3 or similar.

### Available scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server at `http://localhost:3000` |
| `npm run build` | Build the static site into `out/` |
| `npm run start` | Serve the production build on port 3000 |

### Using it on your phone

1. Run `npm run dev` on your computer.
2. Connect your phone to the same Wi-Fi network.
3. Open `http://YOUR-LOCAL-IP:3000` on the phone.
4. Optionally use the browser's "Add to Home Screen" — the site ships a valid web manifest and icons.

---

## Project structure

```text
SupaCraft/
├─ public/
│  ├─ data/
│  │  ├─ investors.json                      # cleaned dataset used by the app
│  │  ├─ investors-full-information.csv      # full original export (37 columns)
│  │  └─ investors-full-information.json     # full original export as JSON
│  ├─ images/investors/{logos,photos}/       # compressed local images
│  ├─ favicon.svg, icon-192.png, icon-512.png, apple-touch-icon.png
│  └─ og-image.png, og-find.png, og-countries.png, og-data.png, og-faq.png
├─ src/
│  ├─ app/
│  │  ├─ layout.jsx                          # global metadata, theme (light first), JSON-LD WebSite
│  │  ├─ page.jsx                            # home + SEO intro + FAQ section
│  │  ├─ globals.css                         # design tokens, components, FAQ/share styles
│  │  ├─ find/                               # searchable investor directory
│  │  ├─ countries/                          # investors by country
│  │  ├─ data/                               # charts, statistics and downloads
│  │  ├─ faq/                                # Q&A page with FAQPage + BreadcrumbList JSON-LD
│  │  ├─ investors/[slug]/                   # 1,184 static investor profile pages
│  │  ├─ sitemap.js                          # /sitemap.xml (all routes + profiles)
│  │  ├─ robots.js                           # /robots.txt
│  │  ├─ manifest.js                         # /manifest.webmanifest
│  │  ├─ llms.txt/route.js                   # /llms.txt
│  │  ├─ llm.txt/route.js                    # /llm.txt
│  │  ├─ not-found.jsx                       # 404 page
│  │  └─ globals.css
│  ├─ components/                            # Navbar, Footer, cards, charts, FAQ, share buttons, icons
│  └─ lib/
│     ├─ data.js                             # search, filters, sorting and stats
│     ├─ export.js                           # CSV/JSON export helpers
│     ├─ faq.js                              # Q&A content + FAQPage JSON-LD
│     ├─ llms.js                             # llms.txt content builder
│     └─ site.js                             # domain, GitHub URL, metadata helpers
├─ next.config.mjs                           # output: 'export' static site config
├─ jsconfig.json                             # @/ path alias
└─ README.md
```

---

## Dataset

The site runs entirely on the files in `public/data/`:

| File | Description |
| --- | --- |
| `investors-full-information.csv` | Full original dataset, all 37 columns, every investor |
| `investors-full-information.json` | Same full dataset as structured JSON |
| `investors.json` | Cleaned app dataset: slugs, normalised sectors/stages, local image paths |

Key cleaned fields on each investor include `id`, `slug`, `name`, `kind`, `country`,
`countryCode`, `city`, `cityRaw`, `bio`, `website`, `emails`, `phone`, `aumRaw`,
`aumType`, `aumUsd`, `checkSize`, `themes`, `stages`, `takesPitches`, `keyPerson`,
`socials`, `sourceUrl`, `logo` and `photo`.

All dataset files are free to download from the website:

- `https://supacraft.aakashpuree.com/data/investors-full-information.csv`
- `https://supacraft.aakashpuree.com/data/investors-full-information.json`
- `https://supacraft.aakashpuree.com/data/investors.json`

---

## SEO, sharing and discovery

The site is built to be found by both search engines and AI answer engines:

- **Domain:** `https://supacraft.aakashpuree.com`
- **Per-page metadata:** unique titles, descriptions, keywords, canonical URLs and `hreflang`-ready metadata via the Next.js Metadata API.
- **Open Graph & Twitter cards:** 1200×630 sharing images (`/og-image.png`, `/og-find.png`, `/og-countries.png`, `/og-data.png`, `/og-faq.png`) so every shared link shows a screenshot and clear details.
- **Personalised links:** every investor profile has its own URL, title, description, canonical URL, structured data and prefilled share buttons; the Q&A page has the same.
- **Structured data (JSON-LD):** `WebSite` with SearchAction, `FAQPage` on home and `/faq`, `ProfilePage` + `BreadcrumbList` on every investor page.
- **Sitemap:** `/sitemap.xml` lists the home page, Find, Countries, Data, Q&A and all 1,184 investor profiles.
- **Robots:** `/robots.txt` allows crawling and points to the sitemap.
- **AI-friendly:** `/llms.txt` and `/llm.txt` provide a plain-text overview of the site, key facts, dataset links, local setup steps and full Q&A.
- **Web manifest & icons:** `/manifest.webmanifest`, SVG favicon, 192/512 icons and Apple touch icon.
- **Light mode first:** the site loads in light mode on first visit; a dark-mode toggle is available and remembered in `localStorage`.

---

## Deployment

The project exports to static files with `npm run build` (`output: 'export'` in
`next.config.mjs`). Deploy the generated `out/` directory to any static host and point
your domain to it. The production site is served at:

**https://supacraft.aakashpuree.com**

If you deploy under a sub-path on another host, set `basePath`/`assetPrefix` in
`next.config.mjs` and update `SITE_URL` in `src/lib/site.js`.

---

## Contributing

Contributions are welcome — SupaCraft gets better when founders and investors help keep
the data accurate.

1. **Star** the repository.
2. **Report stale data** — open an issue with the investor name, profile URL and what needs fixing.
3. **Send a pull request** — data lives in `public/data/`; app code is in `src/`.
4. **Test locally** with `npm install && npm run dev` and `npm run build` before opening a PR.
5. Keep descriptions factual and only use public, verifiable contact details.

If you maintain a fund or accelerator and want your public listing corrected, open an
issue or pull request with a link to your official website.

---

## Q&A

Read the full founder Q&A at **[supacraft.aakashpuree.com/faq](https://supacraft.aakashpuree.com/faq)**,
including how to find investors for your startup, how to contact VCs and angel
investors, what types of investors are listed, which countries and stages are covered,
how to download the dataset and how to run SupaCraft locally.

---

## License and disclaimer

SupaCraft is open source — the code and the dataset are free to use, reuse and improve.
If you republish the data, keep attribution to SupaCraft and the original public sources.

SupaCraft is an independent directory and is not affiliated with, endorsed by or a
representative of the investors listed. Nothing on the site is investment advice or a
solicitation. Verify all details on the investor's own website before reaching out.
