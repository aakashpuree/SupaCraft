// Client-side export helpers: turn the filtered view into downloadable CSV/JSON.

export function toExportRows(list) {
  return list.map((i) => ({
    id: i.id,
    full_name: i.name,
    investor_kind: i.kind,
    country: i.country,
    city: i.cityRaw || '',
    role_title: i.role,
    works_at: i.worksAt,
    aum: i.aumRaw,
    aum_type: i.aumType,
    check_size: i.checkSize,
    sectors: i.sectorsRaw,
    takes_pitches: i.takesPitches ? 'Yes' : 'No',
    email_primary: i.emails[0] || '',
    email_secondary: i.emails[1] || '',
    phone: i.phone,
    website: i.website,
    bio: i.bio,
  }));
}

function csvEscape(v) {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCSV(list) {
  const rows = toExportRows(list);
  if (!rows.length) return '';
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(',')];
  for (const r of rows) lines.push(headers.map((h) => csvEscape(r[h])).join(','));
  return lines.join('\n');
}

export function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function exportAsCSV(list) {
  downloadFile(toCSV(list), 'supacraft-investors.csv', 'text/csv;charset=utf-8');
}

export function exportAsJSON(list) {
  downloadFile(JSON.stringify(toExportRows(list), null, 2), 'supacraft-investors.json', 'application/json');
}
