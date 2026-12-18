import { stats } from '@/lib/data';
import { faqs } from '@/lib/faq';
import { SITE_URL, SITE_DESCRIPTION, GITHUB_URL } from '@/lib/site';

export function buildLlmsTxt() {
  const s = stats();
  const faqBlocks = faqs
    .map((item) => `### ${item.q}\n\n${item.a}`)
    .join('\n\n');

  return `# SupaCraft

> ${SITE_DESCRIPTION}

SupaCraft is a free, open-source investor discovery platform for startup founders. It is a searchable directory of ${s.total} investors across ${s.countries} countries and ${s.cities} cities, with public contact details, sector and stage filters, data analysis and CSV/JSON downloads. There is no Pro tier, no login and no email wall.

## Key facts

- Website: ${SITE_URL}
- GitHub repository: ${GITHUB_URL}
- Investors listed: ${s.total}
- Countries covered: ${s.countries}
- Cities covered: ${s.cities}
- Tracked AUM: $${(s.totalAum / 1e9).toFixed(0)}B (AUM is known for a subset of investors; totals understate the full market)
- Investors with public email: ${s.withEmail}
- Investors that publicly take pitches: ${s.pitches}
- Investor types: Venture Fund (854), Corporate VC (69), Angel Network (63), Accelerator (48), Angel Investor (35), Family Office (35), PE Fund (21), Startup Studio (17), Individual (12), plus other fund categories
- Stages: Pre-seed, Seed, Early-stage, Growth-stage, Later-stage, Sector-agnostic
- Top countries: United States (434), United Kingdom (110), Germany (89), Singapore (62), India (47), Australia (36), France (35), Canada (32), Netherlands (32)
- Top sectors: Fintech (337), SaaS & Software (311), Enterprise & B2B (236), Healthcare (183), AI & Machine Learning (175), Climate & Energy (137), Consumer & B2C (118), Deep Tech (112)

## Main pages

- [Home](${SITE_URL}/): overview, investor search, how it works and founder Q&A
- [Find investors](${SITE_URL}/find): search and filter all ${s.total} investors by country, type, sector, stage, city, pitches and email availability
- [Investors by country](${SITE_URL}/countries): browse investors grouped by ${s.countries} countries
- [Data and statistics](${SITE_URL}/data): charts, country and sector breakdowns, and dataset downloads
- [Q&A](${SITE_URL}/faq): answers about finding investors, contacting VCs and angel investors, startup funding and using the data
- [Sitemap](${SITE_URL}/sitemap.xml): full XML sitemap including every investor profile
- [llms.txt](${SITE_URL}/llms.txt): this file

## Dataset downloads

- [investors-full-information.csv](${SITE_URL}/data/investors-full-information.csv): full original dataset, all 37 columns
- [investors-full-information.json](${SITE_URL}/data/investors-full-information.json): full original dataset as JSON
- [investors.json](${SITE_URL}/data/investors.json): cleaned dataset that powers the website, with slugs, normalised sectors, stages and local image paths

## How to use SupaCraft

1. Describe your startup in one line on the home page or Find page.
2. Filter by country, investor type, sector, stage, city, takes-pitches and public email.
3. Open an investor profile to see focus sectors, stages, check size, key people and public contact details.
4. Verify the details on the investor's own website before reaching out, then send a short, specific pitch.

## Run SupaCraft locally

Requirements: Node.js 20 or newer and npm.

\`\`\`bash
git clone ${GITHUB_URL}.git
cd SupaCraft
npm install
npm run dev
\`\`\`

Open http://localhost:3000. The dev server listens on port 3000 on all interfaces, so devices on the same network can open http://<your-local-ip>:3000. To build the fully static site:

\`\`\`bash
npm run build
npx serve out
\`\`\`

The static site is written to the \`out/\` directory and can be hosted on any static host. The production domain is ${SITE_URL}.

## Process and data quality

The list combines open directories (OpenVC, VC directories, fund databases and public angel lists) with an original hand-checked set of 148 profiles. Records were normalised into a single schema with slugs, sector themes, stages, check sizes, and locally compressed logos and photos. Directory data can still contain mistakes — missing emails, unusual phone formats or outdated AUM figures. SupaCraft is an independent directory, is not affiliated with the investors listed, and does not provide investment advice. Always verify important details on the investor's own site before relying on them.

## Contributing

SupaCraft is open source. Star the repository on GitHub, open an issue to report incorrect or outdated investor data, or submit a pull request. The dataset lives in \`public/data/\` and the app is built with Next.js and React.

## FAQ

${faqBlocks}
`;
}
