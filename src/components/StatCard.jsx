// Card con icona, valore e variazione rispetto alla prossima previsione
export default function StatCard({ icon, label, value, delta, unit }) {
  let trend = "same";
  if (delta > 0) trend = "up";
  if (delta < 0) trend = "down";

  const arrow = { up: "↑", down: "↓", same: "=" }[trend];

  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-body">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
      </div>
      <div className={`stat-delta ${trend}`}>
        {Math.abs(delta).toFixed(delta % 1 === 0 ? 0 : 1)} {unit}{" "}
        <span aria-hidden="true">{arrow}</span>
      </div>
    </div>
  );
}
