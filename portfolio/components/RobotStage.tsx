"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Robot, { type RobotMood } from "./Robot";

type Trick = "jump" | "spin" | "dizzy" | "sleep" | "cool" | "wave" | "peek" | "love" | "wink";

const MOODS: Record<Trick, RobotMood> = {
  jump: "happy",
  spin: "happy",
  dizzy: "happy",
  sleep: "idle",
  cool: "cool",
  wave: "wave",
  peek: "smile",
  love: "love",
  wink: "wink",
};

const DURATIONS: Record<Trick, number> = {
  jump: 1100,
  spin: 1250,
  dizzy: 1900,
  sleep: 3200,
  cool: 3200,
  wave: 1700,
  peek: 1900,
  love: 2800,
  wink: 1200,
};

const LINES: Record<Trick | "click", string[]> = {
  jump: ["Boing! Still here.", "I saw you looking. 👀", "Up we go!"],
  spin: ["Wheee! No motion sickness, promise.", "360° of enthusiasm."],
  dizzy: ["Too many tabs open in my head…", "I definitely did not just do that twice."],
  sleep: ["Just resting my optics. Five more minutes.", "Zzz… I heard that."],
  cool: ["Deal with it. 😎", "Recruiter mode: engaged."],
  wave: ["Hi! I'm Khaled PA. Ask me anything.", "Yo. Need a recruiter?"],
  peek: ["Psst… down here.", "Don't mind me. Just peeking."],
  love: ["I already like you.", "You're hired. For reading this page."],
  wink: ["👋 Hey! Nice to meet you.", "Quick question…", "I'm listening!"],
  click: ["On it! 🚀", "Let's talk.", "Loading personality… done."],
};

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export default function RobotStage({
  open,
  onToggle,
  hidden = false,
}: {
  open: boolean;
  onToggle: () => void;
  hidden?: boolean;
}) {
  const busyRef = useRef(false);
  const resetTimer = useRef<number | null>(null);
  const [mood, setMood] = useState<RobotMood>("smile");
  const [action, setAction] = useState<"idle" | Trick>("idle");
  const [quip, setQuip] = useState<string | null>(null);
  const [bursts, setBursts] = useState<Array<{ id: number; x: number; y: number; rot: number; emoji: string }>>([]);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const perform = useCallback((trick: Trick, force = false) => {
    if (!force && busyRef.current) return;
    busyRef.current = true;
    setAction(trick);
    setMood(MOODS[trick]);
    setQuip(pick(LINES[trick]));

    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => {
      setAction("idle");
      setMood("smile");
      setQuip(null);
      busyRef.current = false;
    }, DURATIONS[trick]);
  }, []);

  useEffect(() => () => {
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
  }, []);

  const handleClick = () => {
    onToggle();
    if (reduced) return;
    perform("jump", true);
    const stamp = Date.now();
    const items = Array.from({ length: 8 }, (_, i) => ({
      id: stamp + i,
      x: (Math.random() - 0.5) * 110,
      y: -30 - Math.random() * 60,
      rot: (Math.random() - 0.5) * 120,
      emoji: ["💛", "✨", "🤖"][i % 3],
    }));
    setBursts((prev) => [...prev, ...items]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id < stamp));
    }, 1500);
  };

  return (
    <div
      className={`bot-stage act-${action} ${open ? "is-open" : ""} ${reduced ? "is-still" : ""} ${
        hidden ? "is-hidden" : ""
      }`}
    >
      {quip && !hidden && (
        <div className="bot-bubble show" aria-live="polite">
          <span className="bot-bubble-badge">Khaled PA</span>
          <p>{quip}</p>
          <span className="bot-bubble-tail" />
        </div>
      )}

      <span className="bot-shadow" aria-hidden="true" />
      <span className="bot-halo" aria-hidden="true" />
      <span className="bot-ring bot-ring-1" aria-hidden="true" />
      <span className="bot-ring bot-ring-2" aria-hidden="true" />

      <button
        type="button"
        className="bot-btn"
        onClick={handleClick}
        onMouseEnter={() => !reduced && !busyRef.current && !open && perform("wave")}
        aria-label={open ? "Close Khaled PA, the portfolio assistant" : "Open Khaled PA, the portfolio assistant"}
        aria-expanded={open}
        tabIndex={hidden ? -1 : 0}
      >
        <span className="bot-float">
          <span className="bot-act">
            <span className="bot-3d">
              <Robot className="bot-svg" mood={mood} />
            </span>
          </span>
        </span>
      </button>

      <span className="bot-tag" aria-hidden="true">Khaled PA</span>

      <div className="bot-burst" aria-hidden="true">
        {bursts.map((b) => (
          <span key={b.id} style={{ "--bx": `${b.x}px`, "--by": `${b.y}px`, "--br": `${b.rot}deg` } as CSSProperties}>
            {b.emoji}
          </span>
        ))}
      </div>
    </div>
  );
}
