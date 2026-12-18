import { Suspense } from 'react';
import FindClient from './FindClient';
import Blobs from '@/components/Blobs';
import ShareButtons from '@/components/ShareButtons';
import { stats } from '@/lib/data';
import { pageMetadata, SITE_URL } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Find investors — VCs, angel investors and accelerators',
  description:
    'Search and filter 1,184 investors across 70 countries by investor type, sector, stage, city and check size. Free, no login and no paywall.',
  path: '/find',
  image: '/og-find.png',
  imageAlt: 'Find investors on SupaCraft — search and filter 1,184 investors for free',
  keywords: [
    'find investors',
    'search investors',
    'investor search',
    'VC database',
    'angel investor list',
    'startup investors by country',
    'seed investors',
    'pre-seed investors',
    'acceleration programs',
    'free investor directory',
  ],
});

export default function FindPage() {
  const s = stats();
  return (
    <>
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <Blobs variant="top" />
        <div
          className="container"
          style={{ position: 'relative', zIndex: 1, paddingTop: 'clamp(40px, 6vw, 72px)', paddingBottom: 'var(--sp-8)' }}
        >
          <h1>{s.total} investors, every one free to browse</h1>
          <p className="sub" style={{ marginTop: 'var(--sp-4)', maxWidth: 620 }}>
            Filter by country, type, sector, stage or city — and search by name. Everything is free, and the whole
            list is downloadable.
          </p>
          <div className="row" style={{ marginTop: 'var(--sp-5)', gap: 'var(--sp-4)' }}>
            <span className="eyebrow">Share this search</span>
            <ShareButtons url={`${SITE_URL}/find`} title="Find investors on SupaCraft — 1,184 investors, free" compact useLocation />
          </div>
        </div>
      </section>
      <section className="container" style={{ paddingBottom: 'var(--sp-13)', position: 'relative' }}>
        <Suspense fallback={<p className="sub">Loading investors…</p>}>
          <FindClient />
        </Suspense>
      </section>
    </>
  );
}