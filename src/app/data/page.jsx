import fs from 'fs';
import path from 'path';
import Blobs from '@/components/Blobs';
import BarList from '@/components/BarList';
import StatCard from '@/components/StatCard';
import Icon from '@/components/Icon';
import ShareButtons from '@/components/ShareButtons';
import { stats, fmtUsd, investors } from '@/lib/data';
import { pageMetadata, SITE_URL } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Investor data and statistics — free CSV and JSON downloads',
  description:
    'Explore the SupaCraft investor list in numbers — 1,184 investors, 70 countries, 335 cities, sectors, stages and $650B tracked AUM. Download the full CSV and JSON for free.',
  path: '/data',
  image: '/og-data.png',
  imageAlt: 'SupaCraft data analysis — 1,184 investors across 70 countries',
  keywords: [
    'investor data',
    'investor database',
    'VC list download',
    'investor list CSV',
    'investor list JSON',
    'venture capital statistics',
    'startup funding data',
    'open investor dataset',
    'free investor data',
  ],
});

function fileSize(file) {
  try {
    const n = fs.statSync(path.join(process.cwd(), 'public', 'data', file)).size;
    return `${Math.round(n / 1024)} KB`;
  } catch {
    return '';
  }
}

export default function DataPage() {
  const s = stats();

  return (
    <>
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <Blobs variant="top" />
        <div
          className="container"
          style={{ position: 'relative', zIndex: 1, paddingTop: 'clamp(40px, 6vw, 72px)', paddingBottom: 'var(--sp-8)' }}
        >
          <h1>The list, in numbers</h1>
          <p className="sub" style={{ marginTop: 'var(--sp-4)', maxWidth: 620 }}>
            A quick analysis of the {s.total} investors on SupaCraft — who they are, where they are, and what they
            back. All of it computed live from the same open files this site ships with.
          </p>
          <div className="row" style={{ marginTop: 'var(--sp-5)', gap: 'var(--sp-4)' }}>
            <span className="eyebrow">Share these numbers</span>
            <ShareButtons url={`${SITE_URL}/data`} title="SupaCraft investor data — 1,184 investors, free CSV and JSON" compact />
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 'var(--sp-13)' }}>
        <div className="stat-grid" style={{ marginBottom: 'var(--sp-12)' }}>
          <StatCard value={s.total} label="Investors in the list" />
          <StatCard value={s.countries} label="Countries" />
          <StatCard value={s.cities} label="Cities" />
          <StatCard value={fmtUsd(s.totalAum)} label="Tracked AUM" />
        </div>

        <div className="card" style={{ marginBottom: 'var(--sp-8)' }}>
          <div className="section-head" style={{ marginBottom: 'var(--sp-7)' }}>
            <h2 style={{ fontSize: 'var(--fs-xl)' }}>Investors by country</h2>
            <p className="sub" style={{ fontSize: 'var(--fs-micro)' }}>
              {s.byCountry[0].label} leads with {s.byCountry[0].value} investors.
            </p>
          </div>
          <BarList rows={s.byCountry} />
        </div>

        <div className="grid-cards" style={{ marginBottom: 'var(--sp-8)' }}>
          <div className="card">
            <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-6)' }}>Investor type</h3>
            <BarList rows={s.byKind} alt />
          </div>
          <div className="card">
            <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-6)' }}>Investment stage</h3>
            <BarList rows={s.byStage} alt />
          </div>
          <div className="card">
            <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-6)' }}>Top sectors</h3>
            <BarList rows={s.byTheme} />
          </div>
          <div className="card">
            <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-6)' }}>Top cities</h3>
            <BarList rows={s.byCity} alt />
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-6)' }}>AUM by country (top 6)</h3>
          <BarList
            rows={s.aumByCountry.map((r) => ({
              label: r.label,
              value: r.value,
              display: fmtUsd(r.value),
            }))}
          />
          <p className="sub" style={{ fontSize: 'var(--fs-micro)', marginTop: 'var(--sp-6)' }}>
            AUM is known for {investors.filter((i) => i.aumType === 'AUM').length} of {s.total} investors; totals
            understate reality. {investors.filter((i) => i.aumType === 'Net worth').length} individuals are listed by
            net worth instead.
          </p>
        </div>

        {/* ---------- downloads ---------- */}
        <div id="download" style={{ marginTop: 'var(--sp-13)' }}>
          <div className="section-head">
            <h2>Download the data</h2>
            <p className="sub">
              The exact files that power this site. Open source, no sign-up, no email wall — just take them.
            </p>
          </div>
          <div className="dl-grid">
            <a className="card card-hover dl-card" href="/data/investors-full-information.csv" download>
              <span className="row" style={{ gap: 'var(--sp-3)' }}>
                <Icon name="file" size={18} />
                <strong>investors-full-information.csv</strong>
              </span>
              <span className="sub" style={{ fontSize: 'var(--fs-micro)' }}>
                The full spreadsheet: all 37 columns, every investor.
              </span>
              <span className="dl-size">{fileSize('investors-full-information.csv')} · CSV</span>
            </a>
            <a className="card card-hover dl-card" href="/data/investors-full-information.json" download>
              <span className="row" style={{ gap: 'var(--sp-3)' }}>
                <Icon name="file" size={18} />
                <strong>investors-full-information.json</strong>
              </span>
              <span className="sub" style={{ fontSize: 'var(--fs-micro)' }}>
                The same data as structured JSON, field for field.
              </span>
              <span className="dl-size">{fileSize('investors-full-information.json')} · JSON</span>
            </a>
            <a className="card card-hover dl-card" href="/data/investors.json" download>
              <span className="row" style={{ gap: 'var(--sp-3)' }}>
                <Icon name="database" size={18} />
                <strong>supacraft dataset (clean)</strong>
              </span>
              <span className="sub" style={{ fontSize: 'var(--fs-micro)' }}>
                The cleaned dataset this site runs on — slugs, local images, normalized sectors.
              </span>
              <span className="dl-size">{fileSize('investors.json')} · JSON</span>
            </a>
          </div>
          <p className="sub" style={{ fontSize: 'var(--fs-micro)', marginTop: 'var(--sp-7)' }}>
            A note on quality: this list combines public directories with hand-checking, and it can still contain
            mistakes — missing emails, odd phone formats, an AUM figure that has since changed. Verify anything
            important with the investor directly before you rely on it.
          </p>
        </div>
      </section>
    </>
  );
}
