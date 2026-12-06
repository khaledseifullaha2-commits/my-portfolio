import { facts } from "@/data/site";

export default function FactsPanel({ className = "" }: { className?: string }) {
  return (
    <div className={`facts-panel corner-frame ${className}`}>
      <div className="facts-panel-head">
        <p className="facts-panel-kicker">At a glance</p>
        <span className="facts-panel-badge">
          <span className="status-dot" aria-hidden="true" />
          Available
        </span>
      </div>
      <dl className="facts-grid">
        {facts.map((f) => (
          <div className="fact" key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
