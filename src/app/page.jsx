import Link from 'next/link';
import Blobs from '@/components/Blobs';
import HeroSearch from '@/components/HeroSearch';
import Icon from '@/components/Icon';
import InvestorCard from '@/components/InvestorCard';
import StatCard from '@/components/StatCard';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import ShareButtons from '@/components/ShareButtons';
import { filterInvestors, sortInvestors, stats, investors } from '@/lib/data';
import { faqs, homeFaqs, faqJsonLd } from '@/lib/faq';
import { pageMetadata, SITE_TITLE, SITE_DESCRIPTION, SITE_URL, GITHUB_URL } from '@/lib/site';

export const metadata = pageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: '/',
  image: '/og-image.png',
  imageAlt: 'SupaCraft homepage — 1,184 investors across 70 countries, free and open source',
  absoluteTitle: true,
});

export default function HomePage() {
  const s = stats();
  const featured = sortInvestors(filterInvestors(investors, {}), 'aum-desc').slice(0, 6);
  const demoMatches = sortInvestors(filterInvestors(investors, { q: 'AI' }), 'aum-desc').slice(0, 3);

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />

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
              <a href={GITHUB_URL} className="link-arrow" target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={15} />
                Star on GitHub
              </a>
            </div>
            <div className="row" style={{ justifyContent: 'center' }}>
              <ShareButtons url={`${SITE_URL}/`} title="SupaCraft — every investor, free and open" compact />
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

      {/* ---------- SEO intro ---------- */}
      <section className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="seo-grid">
            <div className="stack">
              <h2>Find investors for your startup, without the paywall</h2>
              <p className="sub-2" style={{ fontSize: 'var(--fs-xs)', lineHeight: 1.65 }}>
                SupaCraft is a free investor directory built for founders who are raising their first
                pre-seed, seed or growth round. Search {s.total} venture funds, angel investors,
                angel networks, accelerators and family offices across {s.countries} countries and{' '}
                {s.cities} cities. Filter by sector, investment stage, check size and location to build a
                shortlist you can actually act on.
              </p>
              <p className="sub" style={{ fontSize: 'var(--fs-xs)', lineHeight: 1.65 }}>
                Unlike paid databases, every profile, filter and download is open — no login and no Pro
                tier. Use the public contacts, read the investor&apos;s focus and verify details on their
                own site before you pitch.
              </p>
            </div>
            <div className="stack">
              <h2>Built in the open. Star it, run it, improve it.</h2>
              <p className="sub-2" style={{ fontSize: 'var(--fs-xs)', lineHeight: 1.65 }}>
                SupaCraft is open source on GitHub. Star the repository to support the project, clone it
                to run the whole site on your own device, or open a pull request to fix or add investor
                data. The dataset and the code behind it are available to everyone.
              </p>
              <div className="row">
                <a className="btn btn-primary" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  <Icon name="star" size={15} />
                  Star SupaCraft on GitHub
                </a>
                <Link className="link-arrow" href="/faq">
                  Read the Q&amp;A
                  <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <FaqSection
        items={homeFaqs}
        title="Questions founders ask"
        sub="Straight answers about finding investors, using the data and running SupaCraft locally."
      />
      <div className="container" style={{ paddingBottom: 'var(--sp-12)', textAlign: 'center' }}>
        <Link className="btn btn-ghost btn-lg" href="/faq">
          See all {faqs.length} questions &amp; answers
          <Icon name="arrowRight" size={16} />
        </Link>
      </div>
    </>
  );
}
