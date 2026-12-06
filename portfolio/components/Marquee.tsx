type Props = {
  items: string[];
  accent?: boolean;
  speed?: "slow" | "normal";
};

/** Infinite editorial marquee. Duplicated once so the loop is seamless. */
export default function Marquee({ items, accent = false, speed = "normal" }: Props) {
  return (
    <div
      className={`marquee-band ${accent ? "is-accent" : ""} ${speed === "slow" ? "is-slow" : ""}`}
      aria-hidden="true"
    >
      <div className="marquee-band-track">
        {[...items, ...items].map((text, i) => (
          <span className="marquee-band-item" key={`${text}-${i}`}>
            {text}
            <i className="marquee-star">✳</i>
          </span>
        ))}
      </div>
    </div>
  );
}
