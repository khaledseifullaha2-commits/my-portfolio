import type { ProjectCover as CoverVariant } from "@/data/site";

type Props = {
  variant?: CoverVariant;
  index?: string;
  label?: string;
};

/**
 * Decorative, CSS-only project artwork. No external images, no layout shift,
 * and it reads as a real product preview rather than a grey placeholder.
 */
export default function ProjectCover({ variant = "poster", index = "00", label = "" }: Props) {
  return (
    <div className={`project-cover cover-${variant}`} aria-hidden="true">
      <div className="cover-grid" />
      <div className="cover-glow" />

      {variant === "poster" ? (
        <div className="cover-poster-card">
          <div className="cover-poster-top">
            <span className="cover-poster-badge">WE ARE HIRING</span>
            <span className="cover-poster-dots">
              <i />
              <i />
              <i />
            </span>
          </div>
          <span className="cover-poster-title">
            <em>Talent</em>
            <strong>Specialist</strong>
          </span>
          <div className="cover-poster-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="cover-poster-foot">
            APPLY NOW <b>→</b>
          </span>
        </div>
      ) : null}

      {variant === "workflow" ? (
        <div className="cover-flow">
          <span className="cover-node n1">✓</span>
          <span className="cover-node n2">◎</span>
          <span className="cover-node n3">↻</span>
          <span className="cover-flow-caption">capture · track · remind</span>
        </div>
      ) : null}

      {variant === "automation" ? (
        <div className="cover-terminal">
          <span className="cover-line">
            <b>$</b> source --role <i>&quot;talent&quot;</i>
          </span>
          <span className="cover-line">
            <b>&gt;</b> rank(candidates)
          </span>
          <span className="cover-line">
            <b>✓</b> shortlist ready
          </span>
          <span className="cover-caret" />
        </div>
      ) : null}

      <span className="cover-meta">
        <span className="cover-meta-index">{index}</span>
        <span className="cover-meta-label">{label}</span>
      </span>
    </div>
  );
}
