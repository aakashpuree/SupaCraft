import CountriesClient from './CountriesClient';
import Blobs from '@/components/Blobs';
import { countries } from '@/lib/data';

export const metadata = {
  title: 'Countries',
  description: 'Browse 1,184 investors by country — the United States, the United Kingdom, Germany, Singapore, India and more.',
};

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
        </div>
      </section>
      <section className="container" style={{ paddingBottom: 'var(--sp-13)', position: 'relative' }}>
        <CountriesClient />
      </section>
    </>
  );
}
