export default function StatCard({ title, value, note }) {
  return (
    <div className="card stat-card">
      <h3>{title}</h3>
      <div className="stat-value">{value}</div>
      <p className="muted">{note}</p>
    </div>
  );
}
