export type RobotMood = "idle" | "happy" | "wink" | "wave" | "smile" | "tense" | "love" | "cool";

/**
 * T-Bot’s character rig — expanded expressive set.
 * The SVG groups are named so RobotStage drives moods via CSS custom properties
 * rather than re‑rendering React on every animation.
 */
export default function Robot({ className = "", mood = "idle" }: { className?: string; mood?: RobotMood }) {
  return (
    <svg
      className={`robot-avatar-svg rb rb-${mood} ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* ─── Antenna ─── */}
      <g className="rb-antenna">
        <line x1="50" y1="21" x2="50" y2="11" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
        <circle className="rb-antenna-halo" cx="50" cy="8.5" r="7.5" fill="#3B82F6" opacity="0.22" />
        <circle className="rb-antenna-ball" cx="50" cy="8.5" r="4.2" fill="url(#rbAnt)" />
      </g>

      {/* ─── Ears ─── */}
      <circle cx="23" cy="41" r="5" fill="#1E40AF" />
      <circle cx="77" cy="41" r="5" fill="#1E40AF" />
      <circle cx="23" cy="41" r="2" fill="#60A5FA" opacity="0.7" />
      <circle cx="77" cy="41" r="2" fill="#60A5FA" opacity="0.7" />

      {/* ─── Head ─── */}
      <g className="rb-head">
        <rect x="26" y="20" width="48" height="44" rx="14" fill="url(#rbHead)" stroke="rgba(147,197,253,0.42)" strokeWidth="1" />
        <rect x="32" y="27" width="36" height="29" rx="9" fill="#0A1020" opacity="0.55" />
        <rect x="32" y="27" width="36" height="12" rx="9" fill="#93C5FD" opacity="0.07" />

        {/* Blush (shows for happy/smile) */}
        <g className="rb-blush">
          <ellipse cx="34.5" cy="48" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.5" />
          <ellipse cx="65.5" cy="48" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.5" />
        </g>

        {/* Eyes — pupils move with CSS vars; eyelids react to mood */}
        <g className="rb-eyes">
          <g className="rb-eye rb-eye-l">
            <circle cx="41" cy="38" r="5.4" fill="#E0F2FE" />
            <g className="rb-pupils">
              <circle cx="41" cy="38.4" r="2.3" fill="#1D4ED8" />
              <circle cx="40.2" cy="37.5" r="0.85" fill="#FFFFFF" />
            </g>
            <ellipse className="rb-lid" cx="41" cy="38" rx="5.4" ry="5.4" fill="#1E40AF" />
          </g>
          <g className="rb-eye rb-eye-r">
            <circle cx="59" cy="38" r="5.4" fill="#E0F2FE" />
            <g className="rb-pupils">
              <circle cx="59" cy="38.4" r="2.3" fill="#1D4ED8" />
              <circle cx="58.2" cy="37.5" r="0.85" fill="#FFFFFF" />
            </g>
            <ellipse className="rb-lid" cx="59" cy="38" rx="5.4" ry="5.4" fill="#1E40AF" />
          </g>
        </g>

        {/* Heart eyes (love mood) */}
        <g className="rb-heart-eyes">
          <path d="M41 35.2c1.6-2 4.6-1.2 4.6 1 0 2.4-3.3 4.2-4.6 5.2-1.3-1-4.6-2.8-4.6-5.2 0-2.2 3-3 4.6-1Z" fill="#FB7185" />
          <path d="M59 35.2c1.6-2 4.6-1.2 4.6 1 0 2.4-3.3 4.2-4.6 5.2-1.3-1-4.6-2.8-4.6-5.2 0-2.2 3-3 4.6-1Z" fill="#FB7185" />
        </g>

        {/* Mouths — varies by mood */}
        <path className="rb-mouth" d="M43 50.5 Q50 56.5 57 50.5" stroke="#93C5FD" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <ellipse className="rb-mouth-o" cx="50" cy="52.5" rx="3.4" ry="4" fill="#0B1220" stroke="#93C5FD" strokeWidth="1.8" />

        {/* Sunglasses (cool mood) */}
        <g className="rb-shades">
          <path d="M31 34.5h38l-1.6 2.6a5.4 5.4 0 0 1-9.3 0l-1.4-2.2h-13.4l-1.4 2.2a5.4 5.4 0 0 1-9.3 0L31 34.5Z" fill="#0B1020" stroke="#93C5FD" strokeWidth="1.2" />
          <path d="M31 34.5h38" stroke="#93C5FD" strokeWidth="1.4" />
          <rect x="35.4" y="36.4" width="5" height="1.6" rx="0.8" fill="#93C5FD" opacity="0.75" />
          <rect x="59.6" y="36.4" width="5" height="1.6" rx="0.8" fill="#93C5FD" opacity="0.75" />
        </g>

        {/* Wink: closes one eye */}
        <g className="rb-wink-l" style={{ opacity: 0 }} />
        <g className="rb-wink-r" style={{ opacity: 0 }} />

        {/* Tension/mouth-grind (deadline stress) */}
        <g className="rb-tense-mouth" style={{ opacity: 0 }}>
          <path d="M45 55 Q50 60 55 55" stroke="#e97455" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>
      </g>

      {/* ─── Body ─── */}
      <g className="rb-body">
        <rect x="30" y="64" width="40" height="25" rx="11" fill="url(#rbBody)" />
        <rect x="35" y="68" width="30" height="6" rx="3" fill="#93C5FD" opacity="0.12" />
        <circle className="rb-chest" cx="50" cy="78" r="4" fill="#22D3EE" />
        <circle className="rb-chest-halo" cx="50" cy="78" r="7.5" fill="#22D3EE" opacity="0.18" />
      </g>

      {/* ─── Arms — wave animation */}
      <g className="rb-arm rb-arm-l">
        <rect x="21" y="65" width="8" height="17" rx="4" fill="url(#rbArm)" />
      </g>
      <g className="rb-arm rb-arm-r">
        <rect x="71" y="65" width="8" height="17" rx="4" fill="url(#rbArm)" />
      </g>

      <defs>
        <linearGradient id="rbHead" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#4B93FF" /> <stop offset="1" stopColor="#1B3FA8" />
        </linearGradient>
        <linearGradient id="rbBody" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#2E6BE6" /> <stop offset="1" stopColor="#14224A" />
        </linearGradient>
        <linearGradient id="rbArm" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#6AA9FF" /> <stop offset="1" stopColor="#2456C6" />
        </linearGradient>
        <radialGradient id="rbAnt" cx="50%" cy="50%" r="50%"> <stop stopColor="#DBEAFE" /> <stop offset="1" stopColor="#3B82F6" /> </radialGradient>
      </defs>
    </svg>
  );
}