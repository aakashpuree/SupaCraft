'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import InvestorCard from '@/components/InvestorCard';
import ExportButtons from '@/components/ExportButtons';
import {
  investors,
  filterInvestors,
  sortInvestors,
  sortModes,
  groupedSorts,
  countries as allCountries,
  kinds as allKinds,
  themes as allThemes,
  cities as allCities,
  stages as allStages,
  countryCounts,
  stats as allStats,
} from '@/lib/data';

const EMPTY = {
  q: '',
  countries: [],
  kinds: [],
  themes: [],
  stages: [],
  cities: [],
  pitchesOnly: false,
  hasEmail: false,
  hasAum: false,
};

function toggleIn(list, value) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function parseParams() {
  const p = new URLSearchParams(window.location.search);
  return {
    q: p.get('q') || '',
    countries: p.getAll('country').filter(Boolean),
    kinds: p.getAll('kind').filter(Boolean),
    themes: p.getAll('sector').filter(Boolean),
    stages: p.getAll('stage').filter(Boolean),
    cities: p.getAll('city').filter(Boolean),
    pitchesOnly: p.get('pitches') === '1',
    hasEmail: p.get('email') === '1',
    hasAum: p.get('aum') === '1',
    sort: p.get('sort') || 'newest',
  };
}

function buildQuery(f, sort) {
  const p = new URLSearchParams();
  if (f.q) p.set('q', f.q);
  f.countries.forEach((c) => p.append('country', c));
  f.kinds.forEach((c) => p.append('kind', c));
  f.themes.forEach((c) => p.append('sector', c));
  f.stages.forEach((c) => p.append('stage', c));
  f.cities.forEach((c) => p.append('city', c));
  if (f.pitchesOnly) p.set('pitches', '1');
  if (f.hasEmail) p.set('email', '1');
  if (f.hasAum) p.set('aum', '1');
  if (sort !== 'newest') p.set('sort', sort);
  const s = p.toString();
  return s ? `?${s}` : '';
}

export default function FindClient() {
  const [f, setF] = useState(EMPTY);
  const [sort, setSort] = useState('newest');
  const [searchInput, setSearchInput] = useState('');
  const [sectorSearch, setSectorSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [initDone, setInitDone] = useState(false);
  const [limit, setLimit] = useState(48);

  // Read URL params once on mount (e.g. /find?q=ai&country=Nepal)
  useEffect(() => {
    const init = parseParams();
    setF({ ...EMPTY, ...init });
    setSort(init.sort);
    setSearchInput(init.q);
    setInitDone(true);
  }, []);

  // Keep the URL shareable as filters change (never before URL params are applied)
  useEffect(() => {
    if (!initDone) return;
    const url = `/find${buildQuery(f, sort)}`;
    window.history.replaceState(null, '', url);
  }, [f, sort, initDone]);

  // Debounce the search box
  useEffect(() => {
    const t = setTimeout(() => setF((prev) => ({ ...prev, q: searchInput })), 280);
    return () => clearTimeout(t);
  }, [searchInput]);

  const filtered = useMemo(() => filterInvestors(investors, f), [f]);
  const sorted = useMemo(() => sortInvestors(filtered, sort), [filtered, sort]);
  const visible = useMemo(() => sorted.slice(0, limit), [sorted, limit]);

  const grouped = useMemo(() => {
    if (!groupedSorts.includes(sort)) return null;
    const groups = new Map();
    for (const inv of visible) {
      if (!groups.has(inv.country)) groups.set(inv.country, []);
      groups.get(inv.country).push(inv);
    }
    return [...groups.entries()].sort(
      (a, b) => b[1].length - a[1].length || countryCounts[b[0]] - countryCounts[a[0]]
    );
  }, [visible, sort]);

  const set = (patch) => setF((prev) => ({ ...prev, ...patch }));

  const activeChips = [
    ...f.countries.map((c) => ({ key: 'countries', label: c })),
    ...f.kinds.map((c) => ({ key: 'kinds', label: c })),
    ...f.themes.map((c) => ({ key: 'themes', label: c })),
    ...f.stages.map((c) => ({ key: 'stages', label: c })),
    ...f.cities.map((c) => ({ key: 'cities', label: c })),
    ...(f.pitchesOnly ? [{ key: 'pitchesOnly', label: 'Takes pitches' }] : []),
    ...(f.hasEmail ? [{ key: 'hasEmail', label: 'Has email' }] : []),
    ...(f.hasAum ? [{ key: 'hasAum', label: 'Known AUM' }] : []),
  ];

  const removeChip = (chip) => {
    if (chip.key === 'pitchesOnly') set({ pitchesOnly: false });
    else if (chip.key === 'hasEmail') set({ hasEmail: false });
    else if (chip.key === 'hasAum') set({ hasAum: false });
    else set({ [chip.key]: toggleIn(f[chip.key], chip.label) });
  };

  const clearAll = () => {
    setF({ ...EMPTY });
    setSearchInput('');
    setSectorSearch('');
  };

  const filteredThemes = useMemo(() => {
    const t = sectorSearch.trim().toLowerCase();
    if (!t) return allThemes;
    return allThemes.filter((x) => x.label.toLowerCase().includes(t));
  }, [sectorSearch]);

  const filterCount =
    f.countries.length + f.kinds.length + f.themes.length + f.stages.length + f.cities.length +
    (f.pitchesOnly ? 1 : 0) + (f.hasEmail ? 1 : 0) + (f.hasAum ? 1 : 0);

  return (
    <div className="find-layout">
      {/* ---------------- filters sidebar ---------------- */}
      <aside
        className={`filters-panel${showFilters ? ' open' : ''}`}
        aria-label="Investor filters"
        style={{ marginBottom: showFilters ? 'var(--sp-6)' : undefined }}
      >
        <div className="row" style={{ justifyContent: 'space-between', paddingBlock: 'var(--sp-3)' }}>
          <strong style={{ fontSize: 'var(--fs-micro)' }}>Filters</strong>
          {filterCount > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={clearAll}>
              Clear all
            </button>
          )}
        </div>

        <fieldset className="filter-group">
          <legend>Country</legend>
          <div className="filter-scroll">
            {allCountries.map((c) => (
              <button
                key={c.label}
                className="check-row"
                aria-pressed={f.countries.includes(c.label)}
                onClick={() => set({ countries: toggleIn(f.countries, c.label) })}
              >
                <span className="check-box">{f.countries.includes(c.label) && <Icon name="check" size={11} />}</span>
                {c.label}
                <span className="count">{c.value}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="filter-group">
          <legend>Investor type</legend>
          {allKinds.map((k) => (
            <button
              key={k.label}
              className="check-row"
              aria-pressed={f.kinds.includes(k.label)}
              onClick={() => set({ kinds: toggleIn(f.kinds, k.label) })}
            >
              <span className="check-box">{f.kinds.includes(k.label) && <Icon name="check" size={11} />}</span>
              {k.label}
              <span className="count">{k.value}</span>
            </button>
          ))}
        </fieldset>

        <fieldset className="filter-group">
          <legend>Sector</legend>
          <div className="search-wrap">
            <input
              className="input"
              style={{ height: 36, fontSize: 'var(--fs-micro)', borderRadius: 'var(--r-full)' }}
              placeholder="Search sectors"
              value={sectorSearch}
              onChange={(e) => setSectorSearch(e.target.value)}
              aria-label="Search sectors"
            />
          </div>
          <div className="filter-scroll">
            {filteredThemes.slice(0, 40).map((t) => (
              <button
                key={t.label}
                className="check-row"
                aria-pressed={f.themes.includes(t.label)}
                onClick={() => set({ themes: toggleIn(f.themes, t.label) })}
              >
                <span className="check-box">{f.themes.includes(t.label) && <Icon name="check" size={11} />}</span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.label}</span>
                <span className="count">{t.value}</span>
              </button>
            ))}
            {filteredThemes.length > 40 && (
              <span className="result-count" style={{ padding: '6px 8px' }}>+{filteredThemes.length - 40} more — use the search above</span>
            )}
          </div>
        </fieldset>

        <fieldset className="filter-group">
          <legend>Stage</legend>
          {allStages.map((s) => (
            <button
              key={s.label}
              className="check-row"
              aria-pressed={f.stages.includes(s.label)}
              onClick={() => set({ stages: toggleIn(f.stages, s.label) })}
            >
              <span className="check-box">{f.stages.includes(s.label) && <Icon name="check" size={11} />}</span>
              {s.label}
              <span className="count">{s.value}</span>
            </button>
          ))}
        </fieldset>

        <fieldset className="filter-group">
          <legend>City</legend>
          <div className="filter-scroll">
            {allCities.map((c) => (
              <button
                key={c.label}
                className="check-row"
                aria-pressed={f.cities.includes(c.label)}
                onClick={() => set({ cities: toggleIn(f.cities, c.label) })}
              >
                <span className="check-box">{f.cities.includes(c.label) && <Icon name="check" size={11} />}</span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.label}</span>
                <span className="count">{c.value}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="filter-group">
          <legend>Good to know</legend>
          <button className="check-row" aria-pressed={f.pitchesOnly} onClick={() => set({ pitchesOnly: !f.pitchesOnly })}>
            <span className="check-box">{f.pitchesOnly && <Icon name="check" size={11} />}</span>
            Takes pitches
            <span className="count">{allStats().pitches}</span>
          </button>
          <button className="check-row" aria-pressed={f.hasEmail} onClick={() => set({ hasEmail: !f.hasEmail })}>
            <span className="check-box">{f.hasEmail && <Icon name="check" size={11} />}</span>
            Has public email
            <span className="count">{allStats().withEmail}</span>
          </button>
          <button className="check-row" aria-pressed={f.hasAum} onClick={() => set({ hasAum: !f.hasAum })}>
            <span className="check-box">{f.hasAum && <Icon name="check" size={11} />}</span>
            Known AUM or net worth
            <span className="count">{investors.filter((i) => i.aumUsd != null).length}</span>
          </button>
        </fieldset>
      </aside>

      {/* ---------------- results ---------------- */}
      <div>
        <form
          className="search-wrap"
          onSubmit={(e) => {
            e.preventDefault();
            setF((prev) => ({ ...prev, q: searchInput }));
          }}
          role="search"
        >
          <Icon name="search" size={18} className="search-icon" />
          <input
            className="input"
            placeholder="Describe your startup or search by name, city, sector…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label="Search investors"
          />
          <button type="submit" className="round-submit" aria-label="Search">
            <Icon name="arrowRight" size={17} strokeWidth={2.4} />
          </button>
        </form>

        <div className="find-toolbar">
          <button
            className={`btn btn-ghost btn-sm only-mobile`}
            aria-expanded={showFilters}
            onClick={() => setShowFilters((v) => !v)}
          >
            <Icon name="filter" size={14} />
            Filters{filterCount ? ` (${filterCount})` : ''}
          </button>
          <span className="result-count">
            Showing <strong style={{ color: 'var(--text-2)' }}>{sorted.length}</strong> of {investors.length} investors
          </span>
          <span className="spacer" />
          <label className="result-count" htmlFor="sort-select">Sort by</label>
          <select
            id="sort-select"
            className="select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {sortModes.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
          <ExportButtons list={sorted} />
        </div>

        {activeChips.length > 0 && (
          <div className="active-filters" style={{ marginBottom: 'var(--sp-6)' }}>
            {activeChips.map((c) => (
              <button key={c.key + c.label} className="chip active" onClick={() => removeChip(c)}>
                {c.label}
                <span className="x" aria-label={`Remove ${c.label}`}>
                  <Icon name="close" size={12} />
                </span>
              </button>
            ))}
            <button className="chip" onClick={clearAll}>
              Clear all
            </button>
          </div>
        )}

        {sorted.length === 0 ? (
          <div className="empty-state">
            <span className="icon-btn" style={{ cursor: 'default' }}>
              <Icon name="search" size={18} />
            </span>
            <h3>No investors match those filters</h3>
            <p className="sub">Try removing a filter, or search for something broader — like a sector or a country.</p>
            <button className="btn btn-primary" onClick={clearAll}>
              Clear all filters
            </button>
          </div>
        ) : grouped ? (
          <div>
            {grouped.map(([country, list]) => (
              <section key={country}>
                <div className="country-head">
                  {country}
                  <span className="cnt">
                    {list.length} {list.length === 1 ? 'investor' : 'investors'}
                  </span>
                </div>
                <div className="stack">
                  {list.map((inv) => (
                    <InvestorCard key={inv.id} inv={inv} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="stack">
            {visible.map((inv) => (
              <InvestorCard key={inv.id} inv={inv} />
            ))}
          </div>
        )}

        {sorted.length > visible.length && (
          <div style={{ display: 'grid', placeItems: 'center', marginTop: 'var(--sp-8)' }}>
            <button className="btn btn-ghost btn-lg" onClick={() => setLimit((l) => l + 96)}>
              Show more investors ({sorted.length - visible.length} remaining)
            </button>
          </div>
        )}

        <p className="result-count" style={{ marginTop: 'var(--sp-8)' }}>
          Every investor on this page is free to view — nothing is locked behind a Pro tier. Data comes from public
          directories and hand-checking, so mistakes happen: verify details on the investor&apos;s own site before
          reaching out.
        </p>
      </div>
    </div>
  );
}
