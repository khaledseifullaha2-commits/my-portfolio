"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Robot, { type RobotMood } from "./Robot";

type Trick = "jump" | "spin" | "dizzy" | "sleep" | "cool" | "wave" | "peek" | "love";

type Burst = { id: number; x: number; y: number; rot: number; emoji: string };

const TRICKS: Trick[] = ["jump", "spin", "dizzy", "sleep", "cool", "wave", "peek", "love"];

const MOODS: Record<Trick, RobotMood> = {
  jump: "happy",
  spin: "happy",
  dizzy: "dizzy",
  sleep: "sleep",
  cool: "cool",
  wave: "happy",
  peek: "idle",
  love: "love",
};

const DURATIONS: Record<Trick, number> = {
  jump: 1100,
  spin: 1250,
  dizzy: 1900,
  sleep: 4200,
  cool: 4200,
  wave: 1700,
  peek: 1900,
  love: 2800,
};

const LINES: Record<Trick | "click" | "greet", string[]> = {
  jump: ["Boing! Still here.", "I saw you looking. 👀", "Up we go!"],
  spin: ["Wheee! No motion sickness, promise.", "360° of enthusiasm."],
  dizzy: ["Too many tabs open in my head…", "I definitely did not just do that twice."],
  sleep: ["Just resting my optics. Five more minutes.", "Zzz… I heard that."],
  cool: ["Deal with it. 😎", "Recruiter mode: engaged."],
  wave: ["Hi! I’m T-Bot. Ask me anything.", "Yo. Need a recruiter?"],
  peek: ["Psst… down here.", "Don’t mind me. Just peeking."],
  love: ["I already like you.", "You’re hired. For reading this page."],
  click: ["On it! 🚀", "Let’s talk.", "Loading personality… done."],
  greet: [
    "Welcome! I'm Khaled PA — your guide to this portfolio. I can show you projects, skills, experience, and more!",
    "Ask me about Khaled's work, skills, or how to get in touch.",
    "Click me for a fun trick — I'll wave, spin, or say hi! 👋",
  ],
};

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export default function RobotStage({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(open);
  const busyRef = useRef(false);
  const resetTimer = useRef<number | null>(null);
  const quipTimer = useRef<number | null>(null);
  const [mood, setMood] = useState<RobotMood>("idle");
  const [action, setAction] = useState<"idle" | Trick>("idle");
  const [quip, setQuip] = useState<string | null>(null);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [reduced, setReduced] = useState(false);

  openRef.current = open;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const say = useCallback((text: string | null, hold = 5200) => {
    setQuip(text);
    if (quipTimer.current) window.clearTimeout(quipTimer.current);
    if (text) {
      quipTimer.current = window.setTimeout(() => setQuip(null), hold);
    }
  }, []);

  const perform = useCallback(
    (trick: Trick, force = false) => {
      if (!force && busyRef.current) return;
      busyRef.current = true;
      setAction(trick);
      setMood(MOODS[trick]);
      say(pick(LINES[trick]), DURATIONS[trick] + 2200);

      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => {
        setAction("idle");
        setMood("idle");
        busyRef.current = false;
      }, DURATIONS[trick]);
    },
    [say]
  );

  const boom = useCallback((emojis: string[], count = 8) => {
    const stamp = Date.now();
    const items: Burst[] = Array.from({ length: count }, (_, i) => ({
      id: stamp + i,
      x: (Math.random() - 0.5) * 110,
      y: -30 - Math.random() * 60,
      rot: (Math.random() - 0.5) * 120,
      emoji: emojis[i % emojis.length],
    }));
    setBursts((prev) => [...prev, ...items]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id < stamp || b.id > stamp + count));
    }, 1500);
  }, []);

  // Random mischief while the chat is closed.
  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    let timer: number;

    const schedule = () => {
      timer = window.setTimeout(() => {
        if (cancelled) return;
        if (!openRef.current && !busyRef.current) {
          const trick = pick(TRICKS);
          perform(trick);
          if (trick === "love" || trick === "cool") boom(["💛", "✨"]);
        }
        schedule();
      }, 8500 + Math.random() * 7500);
    };

    const intro = window.setTimeout(() => {
      if (!cancelled && !openRef.current) say(pick(LINES.greet), 6500);
    }, 2200);

    schedule();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(intro);
    };
  }, [reduced, perform, say, boom]);

  // Cursor tracking: eyes follow the pointer, body leans in 3D.
  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const stage = stageRef.current;
    if (!stage) return;

    let rect = stage.getBoundingClientRect();
    let lx = 0;
    let ly = 0;
    let queued = false;
    let raf = 0;

    const measure = () => {
      rect = stage.getBoundingClientRect();
    };

    const apply = () => {
      queued = false;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (lx - cx) / 340));
      const ny = Math.max(-1, Math.min(1, (ly - cy) / 340));
      stage.style.setProperty("--eye-x", `${(nx * 2.6).toFixed(2)}px`);
      stage.style.setProperty("--eye-y", `${(ny * 2).toFixed(2)}px`);
      stage.style.setProperty("--head-r", `${(nx * 4).toFixed(2)}deg`);
      stage.style.setProperty("--tilt-y", `${(nx * 15).toFixed(2)}deg`);
      stage.style.setProperty("--tilt-x", `${(-ny * 12).toFixed(2)}deg`);
    };

    const onMove = (e: MouseEvent) => {
      lx = e.clientX;
      ly = e.clientY;
      if (!queued) {
        queued = true;
        raf = requestAnimationFrame(apply);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  useEffect(() => {
    if (open) say(null);
  }, [open, say]);

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      if (quipTimer.current) window.clearTimeout(quipTimer.current);
    },
    []
  );

  const handleClick = () => {
    onToggle();
    if (!reduced) {
      perform("jump", true);
      boom(["💛", "✨", "🤖"]);
      say(pick(LINES.click), 3200);
    }
  };

  return (
    <div
      ref={stageRef}
      className={`bot-stage act-${action} ${open ? "is-open" : ""} ${reduced ? "is-still" : ""}`}
    >
      <div className={`bot-bubble ${quip && !open ? "show" : ""}`} aria-hidden="true">
        <span className="bot-bubble-badge">Khaled PA</span>
        <p>{quip ?? ""}</p>
        <span className="bot-bubble-tail" />
      </div>

      <span className="bot-shadow" aria-hidden="true" />
      <span className="bot-halo" aria-hidden="true" />
      <span className="bot-ring bot-ring-1" aria-hidden="true" />
      <span className="bot-ring bot-ring-2" aria-hidden="true" />
      <span className="bot-zzz" aria-hidden="true">Z</span>
      <span className="bot-zzz" aria-hidden="true">z</span>
      <span className="bot-zzz" aria-hidden="true">z</span>

      <button
        type="button"
        className="bot-btn"
        onClick={handleClick}
        onMouseEnter={() => !reduced && !busyRef.current && !open && perform("wave")}
        aria-label={open ? "Close T-Bot, the portfolio assistant" : "Open T-Bot, the portfolio assistant"}
        aria-expanded={open}
      >
        <span className="bot-float">
          <span className="bot-act">
            <span className="bot-3d">
              <Robot className="bot-svg" mood={mood} />
            </span>
          </span>
        </span>
      </button>

      <span className="bot-tag" aria-hidden="true">
        Khaled PA
      </span>

      <div className="bot-burst" aria-hidden="true">
        {bursts.map((b) => (
          <span
            key={b.id}
            style={
              {
                "--bx": `${b.x}px`,
                "--by": `${b.y}px`,
                "--br": `${b.rot}deg`,
              } as React.CSSProperties
            }
          >
            {b.emoji}
          </span>
        ))}
      </div>
    </div>
  );
}
