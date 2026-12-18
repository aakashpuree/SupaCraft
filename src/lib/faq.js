export const faqs = [
  {
    q: 'What is SupaCraft?',
    a: 'SupaCraft is a free, open-source investor discovery platform for startups. It lists 1,184 investors — venture funds, angel investors, angel networks, accelerators, corporate VCs, family offices and more — across 70 countries and 335 cities. Every profile, filter and contact detail is free to browse, and the full dataset is downloadable as CSV and JSON. The source code is open on GitHub.',
  },
  {
    q: 'How do I find investors for my startup?',
    a: 'Open the Find page and describe your startup in one line — for example, "an AI app that helps small clinics manage appointments". SupaCraft surfaces investors that match your sector and location, and you can narrow the list by country, investor type, sector, stage, city and check size. You can also filter for investors that publicly take pitches or list an email address. Open a profile to review their focus, then reach out through the contact details on their own site.',
  },
  {
    q: 'Is SupaCraft really free?',
    a: 'Yes. SupaCraft is free forever — there is no Pro tier, no paywall, no login and no email wall. Every investor profile, search filter and download is open to everyone. The code and dataset are open source, so anyone can use, verify or improve them.',
  },
  {
    q: 'What types of investors are listed on SupaCraft?',
    a: 'The directory covers 13 investor types: Venture Fund (854), Corporate VC (69), Angel Network (63), Accelerator (48), Angel Investor (35), Family Office (35), PE Fund (21), Startup Studio (17), Individual (12), Public Fund (3), Venture Debt (2), plus other fund categories. You can filter by any of these types on the Find page.',
  },
  {
    q: 'Which countries and cities have the most investors?',
    a: 'SupaCraft covers 70 countries and 335 cities. The largest country lists are the United States (434 investors), the United Kingdom (110), Germany (89), Singapore (62), India (47), Australia (36), France (35), Canada (32) and the Netherlands (32). Nepal, Israel, Switzerland, Italy and Poland are also well represented. Browse the Countries page to see who invests in each market.',
  },
  {
    q: 'What investment stages can I filter by?',
    a: 'You can filter by Pre-seed (394 investors), Seed (644), Early-stage (943), Growth-stage (687) and Later-stage (98), as well as general startup and sector-agnostic investors. Many investors cover several stages, so it helps to check both your current round and the next one you expect to raise.',
  },
  {
    q: 'Which sectors are covered?',
    a: 'The list spans the major startup sectors, including Fintech (337 investors), SaaS and Software (311), Enterprise and B2B (236), Healthcare (183), AI and Machine Learning (175), Climate and Energy (137), Consumer and B2C (118), Deep Tech (112), Logistics and Supply Chain (102), Crypto and Web3 (91), E-commerce and Marketplaces (88), Edtech (83), Agrifood (78) and Impact (78).',
  },
  {
    q: 'How do I contact an investor on SupaCraft?',
    a: 'Each investor profile shows the public contact details available for that investor — email addresses, phone number, website, contact or application page, and social links. Some profiles also list a key person. Use a short, specific message: one line on what you build, your traction, why that investor fits and what you are asking for. Verify the details on the investor\'s own website before you reach out.',
  },
  {
    q: 'Can I download the SupaCraft investor list?',
    a: 'Yes. The Data page offers the full original dataset as CSV and JSON (all 37 columns, every investor) plus the cleaned JSON dataset that powers the site. There is no sign-up or email required. You can filter and export results directly from the Find page too. If you reuse the data, keep attribution to SupaCraft and the original public sources.',
  },
  {
    q: 'How was the SupaCraft dataset built, and how accurate is it?',
    a: 'The list combines open directories (such as OpenVC, VC directories, fund databases and public angel lists) with an original hand-checked set of 148 profiles. Records were normalised into one schema with slugs, sector themes, stages, check sizes, local compressed logos and photos. Directory data can still contain mistakes — missing emails, odd phone formats or outdated AUM figures. SupaCraft is an independent directory and is not affiliated with the investors listed; always verify important details on the investor\'s own site before relying on them.',
  },
  {
    q: 'How can I contribute to SupaCraft or report a mistake?',
    a: 'SupaCraft is open source. Star the repository on GitHub, open an issue to report outdated or incorrect data, or send a pull request with a fix. The dataset lives in public/data, and the site is built with Next.js and React. Contributions that improve data quality, accessibility and search are welcome.',
  },
  {
    q: 'How do I run SupaCraft locally on my own device?',
    a: 'Install Node.js 20 or newer, then clone the GitHub repository and run npm install followed by npm run dev. Open http://localhost:3000 in your browser. The dev server listens on port 3000 on all network interfaces, so you can also open http://YOUR-LOCAL-IP:3000 from a phone on the same Wi-Fi. For a production build, run npm run build and serve the static files in the out folder.',
  },
];

export const homeFaqs = faqs.slice(0, 6);

export function faqJsonLd(items = faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}
