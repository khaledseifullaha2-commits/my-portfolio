/** Khaled PA's face: two eyes that look at whatever it is quoting. */
export default function Face({ size = 40 }: { size?: number }) {
  return (
    <svg className="face" viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <rect width="40" height="40" rx="12" />
      <g className="eyes">
        <rect x="11" y="14" width="6" height="12" rx="3" />
        <rect x="23" y="14" width="6" height="12" rx="3" />
      </g>
    </svg>
  );
}
