'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import InvestorCard from '@/components/InvestorCard';
import {
  investors,
  countries as allCountries,
  countryCodeOf,
  topCitiesFor,
  kindBreakdown,
  sectorSummary,
} from '@/lib/data';

function slugifyCountry(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

export default function CountriesClient() {
  const [selected, setSelected] = useState(allCountries[0]?.label || '');

  // read ?c= on mount
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get('c');
    if (c && allCountries.some((x) => slugifyCountry(x.label) === c)) {
      const found = allCountries.find((x) => slugifyCountry(x.label) === c);
      setSelected(found.label);
    }
  }, []);

  const select = (name) => {
    setSelected(name);
    window.history.replaceState(null, '', `/countries?c=${slugifyCountry(name)}`);
  };

  const list = useMemo(
    () => investors.filter((i) => i.country === selected),
    [selected]
  );
  const cities = topCitiesFor(selected, 2);
  const kinds = kindBreakdown(selected);
  const sectors = sectorSummary(selected, 5);
  const shown = list.slice(0, 8);

  return (
    <div className="countries-layout">
      {/* ---------- country list ---------- */}
      <aside aria-label="Countries">
        <nav className="stack" style={{ gap: 'var(--sp-2)' }}>
          {allCountries.map((c) => (
            <button
              key={c.label}
              className={`country-item${selected === c.label ? ' active' : ''}`}
              onClick={() => select(c.label)}
              aria-current={selected === c.label ? 'true' : undefined}
            >
              <span className="cchip">{countryCodeOf[c.label] || slugifyCountry(c.label).slice(0, 2).toUpperCase()}</span>
              <span className="cname">{c.label}</span>
              <span className="cn">{c.value}</span>
            </button>
          ))}
        </nav>
        <div className="side-card" style={{ marginTop: 'var(--sp-6)' }}>
          <div className="row" style={{ gap: 'var(--sp-3)' }}>
            <Icon name="globe" size={16} />
            <strong style={{ fontSize: 'var(--fs-micro)' }}>Coming soon</strong>
          </div>
          <p className="sub" style={{ fontSize: 'var(--fs-micro)', marginTop: 'var(--sp-3)' }}>
            The list keeps growing — new countries are added as more investors are researched and verified.
          </p>
        </div>
      </aside>

      {/* ---------- selected country panel ---------- */}
      <div>
        <div className="row" style={{ gap: 'var(--sp-5)', marginBottom: 'var(--sp-5)' }}>
          <h2 style={{ fontSize: 'var(--fs-2xl)' }}>
            {list.length} {list.length === 1 ? 'investor' : 'investors'} in {selected}
          </h2>
          <span className="spacer" />
          <Link className="btn btn-primary btn-sm" href={`/find?country=${encodeURIComponent(selected)}`}>
            See all {list.length} in {selected}
            <Icon name="arrowRight" size={14} />
          </Link>
        </div>

        <p className="sub" style={{ marginBottom: 'var(--sp-7)' }}>
          {cities.length
            ? `Mostly in ${cities.join(' and ')}. `
            : `${selected}, across several cities. `}
          Focus areas include {sectors.map((s) => s.label).slice(0, 3).join(', ')}.
        </p>

        <div className="row" style={{ gap: 'var(--sp-3)', marginBottom: 'var(--sp-7)' }}>
          {kinds.map((k) => (
            <span className="tag" key={k.label}>
              {k.label} · {k.value}
            </span>
          ))}
        </div>

        <div className="stack">
          {shown.map((inv) => (
            <InvestorCard key={inv.id} inv={inv} />
          ))}
        </div>

        {list.length > shown.length && (
          <div className="center" style={{ marginTop: 'var(--sp-8)' }}>
            <Link className="btn btn-primary btn-lg" href={`/find?country=${encodeURIComponent(selected)}`}>
              See all {list.length} in {selected}
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
