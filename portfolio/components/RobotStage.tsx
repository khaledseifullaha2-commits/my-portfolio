"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Robot, { type RobotMood } from "./Robot";

type Trick = "jump" | "spin" | "dizzy" | "sleep" | "cool" | "wave" | "peek" | "love" | "wink";

const TRICKS: Trick[] = ["jump", "spin", "dizzy", "sleep", "cool", "wave", "peek", "love", "wink"];

const MOODS: Record<Trick, RobotMood> = {
  jump: "happy",
  spin: "happy",
  dizzy: "dizzy",
  sleep: "sleep",
  cool: "cool",
  wave: "happy",
  peek: "idle",
  love: "love",
  wink: "wink",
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
  wink: 1200,
};

const LINES: Record<Trick | "click" | "greet", string[]> = {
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
  greet: [
    "Hi! I'm Khaled PA — ask me about Khaled's work.",
    "I know every project here. Go on, quiz me.",
    "Click me. I do tricks. 🎪",
  ],
};

export default function RobotStage({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(open);
  const busyRef = useRef(false);
  const resetTimer = useRef<number | null>(null);
  const quipTimer = useRef<number | null>(null);
  const [mood, setMood] = useState<RobotMood>("idle");
  const [action, setAction] = useState<"idle" | Trick>("idle");
  const [quip, setQuip] = useState<string | null>(null);
  const [bursts, setBursts] = useState<Array<{ id: number; x: number; y: number; rot: number; emoji: string }>>([]);
  const [reduced, setReduced] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [greetIndex, setGreetIndex] = useState(0);
  const [showExplorer, setShowExplorer] = useState(false);
  const [jokeTimer, setJokeTimer] = useState<number | null>(null);

  openRef.current = open;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setShowGreeting(true);
    setGreetIndex(0);
  }, []);

  useEffect(() => {
    if (!showGreeting) return;
    const interval = setInterval(() => {
      setGreetIndex((i) => (i + 1) % GREETINGS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [showGreeting]);

  useEffect(() => {
    if (greetIndex === GREETINGS.length - 1) {
      const timeout = setTimeout(() => {
        setShowGreeting(false);
        setShowExplorer(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [greetIndex]);

  useEffect(() => {
    if (jokeTimer) window.clearTimeout(jokeTimer);
    if (open || !showGreeting) {
      setJokeTimer(window.setTimeout(() => {
        setQuip(pick(JOKE_LINES));
      }, 15000));
    }
    return () => window.clearTimeout(jokeTimer);
  }, [open, showGreeting, jokeTimer]);

  // Simple pick
  const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random * arr.length)];

  // ---- Perform tricks ----
  const perform = useCallback(
    (trick: Trick, force = false) => {
      if (!force && busyRef.current) return;
      busyRef.current = true;
      setAction(trick);
      setMood(MOODS[trick]);
      setQuip(pick(LINES[trick]));

      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => {
        setAction("idle");
        setMood("idle");
        busyRef.current = false;
      }, DURATIONS[trick]);
    },
    []
  );

  // ---- Click on bot stage ----
  const handleClick = () => {
    onToggle();
    if (!reduced) {
      perform("jump", true);
      // emit burst
      const stamp = Date.now();
      const items = Array.from({ count: 8 }, (_, i) => ({
        id: stamp + i,
        x: (Math.random() - 0.5) * 110,
        y: -30 - Math.random() * 60,
        rot: (Math.random() - 0.5) * 120,
        emoji: ["💛", "✨", "🤖"][i],
      }));
      // @ts-ignore - simple state update
      setBursts((prev) => [...prev, ...items]);
      setQuip(pick(LINES.click));
    }
  };

  // ---- Greeting display ----
  useEffect(() => {
    if (showGreeting) {
      setQuip(GREETINGS[greetIndex]);
    }
  }, [showGreeting, greetIndex]);

  useEffect(() => {
    if (showExplorer) {
      setQuip(pick(EXPLORER_QUESTIONS));
      setTimeout(() => {
        setShowExplorer(false);
        setOpen(true);
      }, 5000);
    }
  }, [showExplorer]);

  return (
    <div
      ref={stageRef}
      className={`bot-stage act-${action} ${open ? "is-open" : ""} ${reduced ? "is-still" : ""}`}
    >
      {/* Greeting overlay when still at intro */}
      {showGreeting && (
        <div className="bot-bubble ${quip && !open ? "show" : ""}" aria-hidden="true">
          <span className="bot-bubble-badge">Khaled PA</span>
          <p>{quip ?? ""}</p>
          <span className="bot-bubble-tail" />
        </div>
      )}

      {/* Explorer question panel */}
      {showExplorer && (
        <div className="bot-bubble ${quip && !open ? "show" : ""}" aria-hidden="true">
          <span className="bot-bubble-badge">Khaled PA</span>
          <p>{quip ?? ""}</p>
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
          <span
            key={b.id}
            style={{ "--bx": `${b.x}px`, "--by": `${b.y}px`, "--br": `${b.rot}deg` }}>
              {b.emoji}
            </span>
        ))}
      </div>
    </div>
  );
}