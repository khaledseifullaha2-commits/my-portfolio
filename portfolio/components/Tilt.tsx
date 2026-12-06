"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Wraps a card in a perspective stage and tilts it toward the cursor.
 * Communicates through CSS custom properties so React never re-renders
 * while the pointer moves.
 */
export default function Tilt({
  children,
  className = "",
  max = 7,
  scale = 1.015,
  radius = 20,
  style,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  scale?: number;
  radius?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;

    el.style.setProperty("--rx", `${((0.5 - py) * max).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * max).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--go", "1");
    el.style.setProperty("--ts", `${scale}`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--go", "0");
    el.style.setProperty("--ts", "1");
  };

  return (
    <div
      ref={ref}
      className={`tilt-scene ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ ...style, ["--tilt-radius" as string]: `${radius}px` }}
    >
      <div className="tilt-inner">
        {children}
        <span className="tilt-glare" aria-hidden="true" />
      </div>
    </div>
  );
}
