import Link from 'next/link';
import Blobs from '@/components/Blobs';
import HeroSearch from '@/components/HeroSearch';
import Icon from '@/components/Icon';
import InvestorCard from '@/components/InvestorCard';
import StatCard from '@/components/StatCard';
import { filterInvestors, sortInvestors, stats, investors } from '@/lib/data';

export default function HomePage() {
  const s = stats();
  const featured = sortInvestors(filterInvestors(investors, {}), 'aum-desc').slice(0, 6);
  const demoMatches = sortInvestors(filterInvestors(investors, { q: 'AI' }), 'aum-desc').slice(0, 3);

  return (
    <>
      {/* ---------- hero ---------- */}
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <Blobs />
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 'clamp(56px, 9vw, 110px)', paddingBottom: 'clamp(48px, 7vw, 90px)' }}>
          <div className="center" style={{ maxWidth: 720, marginInline: 'auto', display: 'grid', gap: 'var(--sp-6)' }}>
            <span className="badge-grad" style={{ width: 'fit-content', marginInline: 'auto' }}>
              <Icon name="lockOpen" size={14} />
              Free forever — no Pro, no locks
            </span>
            <h1 style={{ fontSize: 'clamp(2.3rem, 6.2vw, 3.6rem)' }}>Raising money shouldn&apos;t feel lonely.</h1>
            <p className="sub" style={{ fontSize: 'var(--fs-base)', maxWidth: 560, marginInline: 'auto' }}>
              The right investors, the right words, and a nudge when it&apos;s time to follow up.
            </p>
            <HeroSearch />
            <div className="row" style={{ justifyContent: 'center', gap: 'var(--sp-7)' }}>
              <Link href="/find" className="link-arrow">
                Browse {s.total} investors
                <Icon name="arrowRight" size={16} />
              </Link>
              <a href="#how-it-works" className="link-arrow">
                See how it works
                <Icon name="arrowRight" size={16} />
              </a>
            </div>
          </div>

          {/* demo card, like the reference homepage */}
          <div className="demo-card" style={{ marginTop: 'clamp(40px, 6vw, 68px)' }}>
            <div className="demo-typed">
              An AI app that helps sma<span className="caret" aria-hidden="true" />
            </div>
            <div className="demo-hint">Best fit, based on your country and sector</div>
            <div className="demo-results">
              {demoMatches.map((m) => (
                <span className="chip" key={m.id}>
                  {m.name}
                  <span style={{ color: 'var(--text-5)' }}>· {m.country}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- stats band ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="stat-grid">
            <StatCard value={s.total} label="Investors, ready to browse" />
            <StatCard value={s.countries} label="Countries covered" />
            <StatCard value={s.cities} label="Cities, from Kathmandu to Beijing" />
            <StatCard value={`$${(s.totalAum / 1e9).toFixed(0)}B`} label="Tracked AUM across the list" />
          </div>
        </div>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="section" id="how-it-works" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-head">
            <h2>Three steps, no magic</h2>
            <p className="sub">Everything on SupaCraft is free — the whole list, every contact, every filter.</p>
          </div>
          <div className="steps-grid">
            <div className="step">
              <span className="step-num" aria-hidden="true" />
              <h3>Describe your startup</h3>
              <p>One line on what you build, where you build it, and who it serves. That&apos;s all we ask.</p>
            </div>
            <div className="step">
              <span className="step-num" aria-hidden="true" />
              <h3>See who fits, and why</h3>
              <p>Investors from your country and your industry surface first — with sectors, cities and check sizes in plain sight.</p>
            </div>
            <div className="step">
              <span className="step-num" aria-hidden="true" />
              <h3>Reach out, then follow up</h3>
              <p>Grab an email, save the link, and keep the follow-up moving. No Pro tier is hiding the good part.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- featured ---------- */}
      <section className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-head">
            <h2>Some names you might know</h2>
            <p className="sub">The biggest funds on the list — browse all {s.total} in Find.</p>
          </div>
          <div className="grid-cards">
            {featured.map((inv) => (
              <InvestorCard key={inv.id} inv={inv} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- open data CTA ---------- */}
      <section className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="card-grad-border card-pad-lg" style={{ display: 'grid', gap: 'var(--sp-6)', justifyItems: 'start' }}>
            <h2 style={{ maxWidth: 560 }}>Everything is free — including the data.</h2>
            <p className="sub" style={{ maxWidth: 520 }}>
              The whole dataset ships with this site: {s.total} investors across {s.countries} countries and {s.cities} cities.
              Download it as CSV or JSON, filter it, reuse it. It&apos;s open source.
            </p>
            <div className="row">
              <a className="btn btn-primary btn-lg" href="/data/investors-full-information.csv" download>
                <Icon name="download" size={16} />
                Download CSV
              </a>
              <a className="btn btn-ghost btn-lg" href="/data/investors-full-information.json" download>
                <Icon name="download" size={16} />
                Download JSON
              </a>
              <Link className="link-arrow" href="/data">
                See the numbers
                <Icon name="arrowRight" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
