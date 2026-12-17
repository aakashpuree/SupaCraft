import { Suspense } from 'react';
import FindClient from './FindClient';
import Blobs from '@/components/Blobs';
import { stats } from '@/lib/data';

export const metadata = {
  title: 'Find investors',
  description: 'Search and filter 1,184 investors by country, type, sector, stage and city — free.',
};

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
