import { stats } from "@/data/site";

export default function StatStrip() {
  return (
    <dl className="stat-strip">
      {stats.map((s) => (
        <div className="stat-cell" key={s.label}>
          <dt className="stat-label">{s.label}</dt>
          <dd className="stat-value">{s.value}</dd>
          <dd className="stat-hint">{s.hint}</dd>
        </div>
      ))}
    </dl>
  );
}
