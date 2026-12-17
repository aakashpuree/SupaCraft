export default function BarList({ rows, alt = false, suffix = '' }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <div className="bar-list">
      {rows.map((r) => (
        <div className="bar-row" key={r.label}>
          <span className="bar-label" title={r.label}>
            {r.label}
          </span>
          <div className="bar-track">
            <div
              className={`bar-fill${alt ? ' alt' : ''}`}
              style={{ width: `${Math.max(3, Math.round((r.value / max) * 100))}%` }}
            />
            <span className="bar-value">
              {r.display != null ? r.display : r.value}
              {suffix}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
