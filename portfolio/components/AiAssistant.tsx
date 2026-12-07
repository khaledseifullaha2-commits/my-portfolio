"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Robot, { type RobotMood } from "./Robot";
import RobotStage from "./RobotStage";
import { chatQA, site } from "@/data/site";

type Msg = { from: "bot" | "user"; text: string };
type IntroStage = "greet" | "explore" | "done";

/* ─── Copy ───────────────────────────────────────────────────────────── */

const GREETINGS = [
  "Hi there! Hope you're having a good day. 👋",
  "I'm Khaled PA — Khaled's personal assistant, guide, and part-time comedian.",
  "I can walk you through his experience, skills, and selected work in about a minute.",
  "Ready? Let's get you oriented.",
];

const GREETING_MOODS: RobotMood[] = ["wave", "happy", "smile", "wink"];

const EXPLORER_QUESTION =
  "Would you like to explore who Khaled is — or talk to his PA (that's me, waving 👋) about his experience, skills, and projects?";

const CHAT_SEED = [
  "Hi there! Hope you're having a good day. 👋",
  "I'm Khaled PA — Khaled's AI assistant. I know his recruitment background, soft skills, and the projects on this site.",
  "Ask me anything, or tap one of the questions below to get started.",
];

const MOOD_LINES: Array<{ mood: RobotMood; text: string }> = [
  { mood: "smile", text: "Always smiling. It's in the firmware." },
  { mood: "tense", text: "Deadlines? I sweat pixels, but I deliver." },
  { mood: "wink", text: "Wink included at no extra cost. 👋" },
  { mood: "happy", text: "Recruiter mode: friendly, curious, caffeinated." },
  { mood: "tense", text: "A hiring manager once said 'quick chat'. It was 45 minutes." },
];

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

/* ─── Component ──────────────────────────────────────────────────────── */

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [intro, setIntro] = useState<IntroStage>("greet");
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<Set<number>>(new Set());
  const [userText, setUserText] = useState("");
  const [mood, setMood] = useState<RobotMood>("smile");
  const [moodLine, setMoodLine] = useState(MOOD_LINES[0].text);
  const scrollRef = useRef<HTMLDivElement>(null);
  const introMood: RobotMood = intro === "explore" ? "wink" : GREETING_MOODS[Math.min(step, 3)];

  const botSay = useCallback((text: string, delay = 700) => {
    setTyping(true);
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text }]);
      setTyping(false);
    }, delay);
  }, []);

  /* ── Typewriter for the intro ── */
  useEffect(() => {
    if (intro !== "greet") return;
    const full = GREETINGS[step];
    setTyped("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) window.clearInterval(id);
    }, 26);
    return () => window.clearInterval(id);
  }, [intro, step]);

  /* ── Auto-advance greetings, then ask the explorer question ── */
  useEffect(() => {
    if (intro !== "greet") return;
    const t = window.setTimeout(() => {
      if (step < GREETINGS.length - 1) setStep((s) => s + 1);
      else setIntro("explore");
    }, 4200);
    return () => window.clearTimeout(t);
  }, [intro, step]);

  /* ── Chat open/close ── */
  const seededRef = useRef(false);
  const startChat = useCallback(() => {
    setIntro("done");
    setOpen(true);
    if (seededRef.current) return;
    seededRef.current = true;
    CHAT_SEED.forEach((text, i) => {
      window.setTimeout(() => {
        setMessages((cur) => [...cur, { from: "bot", text }]);
      }, 450 + i * 850);
    });
  }, []);

  const dismissIntro = () => {
    setIntro("done");
    setMessages((prev) =>
      prev.length
        ? prev
        : [{ from: "bot", text: "No problem — I'll be right here in the corner. Wave at me anytime. 👋" }]
    );
  };

  /* ── Scroll + keyboard ── */
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (intro === "explore") dismissIntro();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [intro]);

  /* ── Mood rotation while chatting ── */
  useEffect(() => {
    if (!open) return;
    let i = 0;
    const id = window.setInterval(() => {
      i = (i + 1) % MOOD_LINES.length;
      setMood(MOOD_LINES[i].mood);
      setMoodLine(MOOD_LINES[i].text);
    }, 7000);
    return () => window.clearInterval(id);
  }, [open]);

  const ask = (index: number) => {
    const qa = chatQA[index];
    if (!qa || asked.has(index)) return;
    setAsked((prev) => new Set(prev).add(index));
    setMessages((prev) => [...prev, { from: "user", text: qa.q }]);
    botSay(qa.a);
  };

  const submitFreeText = () => {
    const text = userText.trim();
    if (!text) return;
    setUserText("");
    setMessages((prev) => [...prev, { from: "user", text }]);
    const match = chatQA.find((qa) =>
      text
        .toLowerCase()
        .split(/\s+/)
        .some((word) => word.length > 3 && qa.a.toLowerCase().includes(word))
    );
    botSay(
      match
        ? match.a
        : `Good question! I'm still learning that one — try a quick question below, or email ${site.email} directly.`
    );
  };

  const overlayOpen = intro !== "done";

  return (
    <div className="ai-widget">
      {/* ═══ Full-screen introduction ═══ */}
      {overlayOpen && (
        <div
          className={`pa-intro ${intro === "explore" ? "pa-intro--explore" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Khaled PA introduction"
        >
          <div className="pa-intro-card">
            <p className="pa-intro-kicker">
              <span className="pa-intro-dot" />
              Khaled PA · AI portfolio assistant
            </p>

            <div className="pa-intro-stage">
              <span className="pa-intro-halo" aria-hidden="true" />
              <span className="pa-intro-ring pa-intro-ring-a" aria-hidden="true" />
              <span className="pa-intro-ring pa-intro-ring-b" aria-hidden="true" />
              <span className="pa-intro-spark pa-intro-spark-a" aria-hidden="true">✦</span>
              <span className="pa-intro-spark pa-intro-spark-b" aria-hidden="true">✦</span>
              <div className="pa-intro-bot">
                <Robot className="pa-intro-bot-svg" mood={introMood} />
              </div>
            </div>

            <div className="pa-intro-bubble">
              <span className="pa-intro-bubble-tail" aria-hidden="true" />
              <p className="pa-intro-text">
                {intro === "greet" ? typed : EXPLORER_QUESTION}
                {intro === "greet" && <span className="pa-caret" aria-hidden="true" />}
              </p>

              {intro === "greet" ? (
                <>
                  <p className="pa-intro-sub">
                    Guide to Khaled&apos;s work · recruitment nerd · occasional comic
                  </p>
                  <div className="pa-intro-actions">
                    <button type="button" className="pa-btn pa-btn-primary" onClick={startChat}>
                      Let&apos;s start <span aria-hidden="true">→</span>
                    </button>
                    <button type="button" className="pa-btn pa-btn-ghost" onClick={() => setIntro("explore")}>
                      Skip intro
                    </button>
                  </div>
                  <div className="pa-intro-dots" aria-hidden="true">
                    {GREETINGS.map((g, i) => (
                      <span key={g} className={i === step ? "on" : ""} />
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <p className="pa-intro-sub">
                    One click and I&apos;ll walk you through his experience, skills, and projects.
                  </p>
                  <div className="pa-intro-actions">
                    <button type="button" className="pa-btn pa-btn-primary" onClick={startChat}>
                      Yes, guide me <span aria-hidden="true">👋</span>
                    </button>
                    <button type="button" className="pa-btn pa-btn-ghost" onClick={dismissIntro}>
                      Not now
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ═══ Chat panel ═══ */}
      <div
        className={`ai-chat ${open ? "open" : ""}`}
        role="dialog"
        aria-label="AI assistant chat"
        aria-hidden={!open}
      >
        <div className="ai-header">
          <div className="ai-header-info">
            <div className="ai-avatar">
              <Robot className="robot-avatar" mood={mood} />
            </div>
            <div>
              <p className="ai-name">Khaled PA</p>
              <p className="ai-status">Online · Portfolio Assistant</p>
            </div>
          </div>
          <button className="ai-close" onClick={() => setOpen(false)} aria-label="Close chat">
            ✕
          </button>
        </div>

        <p className="pa-mood-line" aria-live="polite">
          <span aria-hidden="true">“</span>
          {moodLine}
          <span aria-hidden="true">”</span>
        </p>

        <div className="ai-messages" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="ai-msg bot">{CHAT_SEED[0]}</div>
          ) : (
            messages.map((m, i) => (
              <div key={`${i}-${m.from}`} className={`ai-msg ${m.from}`}>
                {m.text}
              </div>
            ))
          )}
          {typing && (
            <div className="ai-msg bot">
              <span className="ai-typing">
                <span />
                <span />
                <span />
              </span>
            </div>
          )}
        </div>

        <div className="ai-questions">
          {chatQA.map((qa, i) => (
            <button key={qa.q} className="ai-q-btn" disabled={asked.has(i)} onClick={() => ask(i)}>
              {qa.q}
            </button>
          ))}
        </div>

        <div className="ai-input-row">
          <input
            value={userText}
            onChange={(e) => setUserText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submitFreeText()}
            placeholder="Ask me anything…"
            className="ai-input"
            aria-label="Type a question"
          />
          <button onClick={submitFreeText} className="ai-send" aria-label="Send message">
            ➤
          </button>
        </div>
      </div>

      <RobotStage open={open} onToggle={() => setOpen((v) => !v)} hidden={overlayOpen} />
    </div>
  );
}
