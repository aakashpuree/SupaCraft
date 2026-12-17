// SupaCraft — data layer.
// Source of truth: public/data/investors-full-information.{csv,json} (shipped in the
// frontend, downloadable from the site). investors.json is the cleaned dataset
// derived from those files; both live in /public/data.

import investorsRaw from '../../public/data/investors.json';

export const investors = investorsRaw;

export const bySlug = Object.fromEntries(investors.map((i) => [i.slug, i]));

export function findInvestor(slug) {
  if (bySlug[slug]) return bySlug[slug];
  // fall back to trailing id: "some-name-42"
  const m = String(slug).match(/-(\d+)$/);
  if (m) {
    const byId = investors.find((i) => String(i.id) === m[1]);
    if (byId) return byId;
  }
  return null;
}

/* ---------- counts / facets ---------- */

function countBy(list, fn) {
  const map = new Map();
  for (const item of list) {
    const keys = fn(item);
    for (const k of keys) {
      if (!k) continue;
      map.set(k, (map.get(k) || 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
}

export const countries = countBy(investors, (i) => [i.country]);
export const kinds = countBy(investors, (i) => [i.kind]);
export const themes = countBy(investors, (i) => i.themes);
export const cities = countBy(investors, (i) => [i.cityRaw]);
export const stageLabels = {
  'pre-seed': 'Pre-seed',
  seed: 'Seed',
  'early-stage': 'Early-stage',
  'growth-stage': 'Growth-stage',
  'later-stage': 'Later-stage',
  startups: 'Startups',
  'sector-agnostic': 'Sector-agnostic',
};
export const stages = countBy(investors, (i) => i.stages.map((s) => stageLabels[s] || s));

export const countryCounts = Object.fromEntries(countries.map((c) => [c.label, c.value]));

export const countryCodeOf = Object.fromEntries(
  investors.filter((i) => i.countryCode && i.countryCode !== 'XX').map((i) => [i.country, i.countryCode])
);

/* ---------- formatting ---------- */

export function fmtUsd(n) {
  if (n == null) return '';
  if (n >= 1e9) return `$${(n / 1e9).toFixed(n / 1e9 >= 10 ? 0 : 1).replace(/\.0$/, '')}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(n / 1e6 >= 10 ? 0 : 1).replace(/\.0$/, '')}M`;
  if (n >= 1e3) return `$${Math.round(n / 1e3)}K`;
  return `$${Math.round(n)}`;
}

export function aumLabel(inv) {
  if (!inv.aumRaw) return '';
  const prefix = inv.aumType === 'Net worth' ? 'Net worth ' : 'AUM ';
  return prefix + inv.aumRaw;
}

export function initials(name) {
  return name
    .replace(/[^\p{L}\p{N} ]/gu, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg,#f59e0b,#fb7185)',
  'linear-gradient(135deg,#8b5cf6,#60a5fa)',
  'linear-gradient(135deg,#2dd4bf,#60a5fa)',
  'linear-gradient(135deg,#fb7185,#8b5cf6)',
  'linear-gradient(135deg,#f59e0b,#2dd4bf)',
  'linear-gradient(135deg,#0ea5e9,#8b5cf6)',
];

export function avatarGradient(id) {
  return AVATAR_GRADIENTS[id % AVATAR_GRADIENTS.length];
}

/* ---------- search / filter / sort ---------- */

export function searchScore(inv, q) {
  if (!q) return 0;
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return 0;
  const hay = {
    name: inv.name.toLowerCase(),
    worksAt: inv.worksAt.toLowerCase(),
    country: inv.country.toLowerCase(),
    city: (inv.cityRaw || '').toLowerCase(),
    kind: inv.kind.toLowerCase(),
    sectors: (inv.themes.join(' ') + ' ' + inv.sectorsRaw).toLowerCase(),
    bio: inv.bio.toLowerCase(),
    keyPerson: (inv.keyPerson ? inv.keyPerson.name : '').toLowerCase(),
  };
  let score = 0;
  for (const t of terms) {
    let hit = 0;
    if (hay.name.includes(t)) hit += 8;
    if (hay.worksAt.includes(t)) hit += 4;
    if (hay.country.includes(t)) hit += 3;
    if (hay.city.includes(t)) hit += 2;
    if (hay.sectors.includes(t)) hit += 4;
    if (hay.kind.includes(t)) hit += 2;
    if (hay.keyPerson.includes(t)) hit += 2;
    if (hay.bio.includes(t)) hit += 1;
    if (!hit) return 0; // every term must match somewhere
    score += hit;
  }
  return score;
}

export function filterInvestors(list, f) {
  const q = (f.q || '').trim();
  return list.filter((inv) => {
    if (q && searchScore(inv, q) === 0) return false;
    if (f.countries?.length && !f.countries.includes(inv.country)) return false;
    if (f.kinds?.length && !f.kinds.includes(inv.kind)) return false;
    if (f.themes?.length) {
      const invKeys = inv.themes.map((t) => t.toLowerCase());
      if (!f.themes.some((t) => invKeys.includes(t.toLowerCase()))) return false;
    }
    if (f.stages?.length) {
      const invStages = inv.stages.map((s) => stageLabels[s] || s);
      if (!f.stages.some((s) => invStages.includes(s))) return false;
    }
    if (f.cities?.length && !f.cities.includes(inv.cityRaw)) return false;
    if (f.pitchesOnly && !inv.takesPitches) return false;
    if (f.hasEmail && !inv.emails.length) return false;
    if (f.hasAum && inv.aumUsd == null) return false;
    return true;
  });
}

export const sortModes = [
  { id: 'newest', label: 'Newest first' },
  { id: 'oldest', label: 'Oldest first' },
  { id: 'aum-desc', label: 'Biggest AUM first' },
  { id: 'name-asc', label: 'Name A to Z' },
  { id: 'name-desc', label: 'Name Z to A' },
];

export function sortInvestors(list, mode = 'newest') {
  const arr = [...list];
  switch (mode) {
    case 'oldest':
      return arr.sort((a, b) => a.id - b.id);
    case 'aum-desc':
      return arr.sort((a, b) => (b.aumUsd ?? -1) - (a.aumUsd ?? -1) || a.name.localeCompare(b.name));
    case 'name-asc':
      return arr.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-desc':
      return arr.sort((a, b) => b.name.localeCompare(a.name));
    case 'newest':
    default:
      return arr.sort((a, b) => b.id - a.id);
  }
}

export const groupedSorts = ['newest', 'oldest'];

/* ---------- stats ---------- */

export function stats(list = investors) {
  const totalAum = list.reduce((s, i) => s + (i.aumType === 'AUM' && i.aumUsd ? i.aumUsd : 0), 0);
  const uniqueCities = new Set(list.map((i) => i.city).filter(Boolean));
  return {
    total: list.length,
    countries: new Set(list.map((i) => i.country)).size,
    cities: uniqueCities.size,
    totalAum,
    pitches: list.filter((i) => i.takesPitches).length,
    withEmail: list.filter((i) => i.emails.length).length,
    byCountry: countBy(list, (i) => [i.country]),
    byKind: countBy(list, (i) => [i.kind]),
    byTheme: countBy(list, (i) => i.themes).slice(0, 12),
    byCity: countBy(list, (i) => [i.city]).slice(0, 10),
    byStage: countBy(list, (i) => i.stages.map((s) => stageLabels[s] || s)),
    aumByCountry: (() => {
      const map = new Map();
      for (const i of list) {
        if (i.aumType === 'AUM' && i.aumUsd) {
          map.set(i.country, (map.get(i.country) || 0) + i.aumUsd);
        }
      }
      return [...map.entries()]
        .map(([label, value]) => ({ label, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 6);
    })(),
  };
}

export function topCitiesFor(country, limit = 2) {
  const inCountry = investors.filter((i) => i.country === country);
  return countBy(inCountry, (i) => [i.city])
    .filter((c) => c.label)
    .slice(0, limit)
    .map((c) => c.label);
}

export function kindBreakdown(country) {
  const inCountry = investors.filter((i) => i.country === country);
  return countBy(inCountry, (i) => [i.kind]);
}

export function sectorSummary(country, limit = 5) {
  const inCountry = investors.filter((i) => i.country === country);
  return countBy(inCountry, (i) => i.themes).slice(0, limit);
}
