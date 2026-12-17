// SupaCraft logo — a new, distinct mark: a layered "S" inside a gradient
// rounded badge (layered strokes give it a crafted, origami feel).

export default function Logo({ size = 30, word = true }) {
  const sPath =
    'M31.5 15.5c-1.5-2.4-4.3-3.6-7.5-3.6-4.7 0-8.1 2.3-8.1 5.9 0 3.5 3.2 4.9 7.7 6.1 4.7 1.3 8.4 2.7 8.4 6.5 0 3.7-3.7 6.3-8.6 6.3-3.5 0-6.6-1.3-8.3-3.8';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ display: 'block', flex: 'none' }}>
        <defs>
          <linearGradient id="sc-logo-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset="0.55" stopColor="#fb7185" />
            <stop offset="1" stopColor="#f59e0b" />
          </linearGradient>
          <clipPath id="sc-logo-clip">
            <rect x="1.5" y="1.5" width="45" height="45" rx="13" />
          </clipPath>
        </defs>
        <rect x="1.5" y="1.5" width="45" height="45" rx="13" fill="url(#sc-logo-grad)" />
        <g clipPath="url(#sc-logo-clip)">
          <path d={sPath} transform="translate(2.4 2.4)" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="5.4" strokeLinecap="round" />
          <path d={sPath} fill="none" stroke="#ffffff" strokeWidth="5.4" strokeLinecap="round" />
        </g>
      </svg>
      {word && (
        <span className="logo-word">
          Supa<span className="logo-grad">Craft</span>
        </span>
      )}
    </span>
  );
}
