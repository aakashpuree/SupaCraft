export default function StatCard({ value, label, sub }) {
  return (
    <div className="stat-card">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
      {sub ? <span className="stat-label" style={{ color: 'var(--text-5)' }}>{sub}</span> : null}
    </div>
  );
}
