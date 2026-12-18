import CountriesClient from './CountriesClient';
import Blobs from '@/components/Blobs';
import ShareButtons from '@/components/ShareButtons';
import { countries } from '@/lib/data';
import { pageMetadata, SITE_URL } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Investors by country — 70 countries and 335 cities',
  description:
    'Browse 1,184 investors by country — the United States, the United Kingdom, Germany, Singapore, India, Australia, France, Canada, Nepal and 61 more.',
  path: '/countries',
  image: '/og-countries.png',
  imageAlt: 'SupaCraft investors by country — 70 countries and 335 cities',
  keywords: [
    'investors by country',
    'venture capital by country',
    'US investors',
    'UK investors',
    'Germany investors',
    'Singapore investors',
    'India investors',
    'Nepal investors',
    'startup investors near me',
    'local investors',
  ],
});

export default function CountriesPage() {
  const countriesList = countries;
  return (
    <>
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <Blobs variant="top" />
        <div
          className="container"
          style={{ position: 'relative', zIndex: 1, paddingTop: 'clamp(40px, 6vw, 72px)', paddingBottom: 'var(--sp-8)' }}
        >
          <h1>Investors by country</h1>
          <p className="sub" style={{ marginTop: 'var(--sp-4)', maxWidth: 620 }}>
            {new Set(countriesList.map((c) => c.label)).size} countries are live. Pick one to see who invests there,
            in which cities, and what they back.
          </p>
          <div className="row" style={{ marginTop: 'var(--sp-5)', gap: 'var(--sp-4)' }}>
            <span className="eyebrow">Share this page</span>
            <ShareButtons url={`${SITE_URL}/countries`} title="Investors by country on SupaCraft — 70 countries" compact useLocation />
          </div>
        </div>
      </section>
      <section className="container" style={{ paddingBottom: 'var(--sp-13)', position: 'relative' }}>
        <CountriesClient />
      </section>
    </>
  );
}