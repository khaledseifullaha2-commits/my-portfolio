"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Robot, { type RobotMood } from "./Robot";
import RobotStage from "./RobotStage";
import { chatQA, site } from "@/data/site";

type Msg = { from: "bot" | "user"; text: string };
type IntroStage = "greet" | "explore" | "done";
type NavTarget = { href: string; label: string };

/* ─── Copy ───────────────────────────────────────────────────────────── */

const GREETINGS = [
  "Hi there! Hope you're having a good day. 👋",
  "I'm Khaled PA — his assistant, guide and part-time comedian.",
  "I can walk you through his experience, skills and selected work in about a minute.",
  "Ready? Let's get you oriented.",
];

const GREETING_MOODS: RobotMood[] = ["wave", "happy", "smile", "wink"];

const EXPLORER_QUESTION =
  "Would you like to explore who Khaled is — or talk to his PA (that's me, waving 👋) about his experience, skills, and projects?";

const CHAT_SEED = [
  "Hi there! Hope you're having a good day. 👋",
  "I'm Khaled PA. Ask me anything — or pick a question and I'll answer it, then take you to the right page.",
];

const MOOD_LINES: Array<{ mood: RobotMood; text: string }> = [
  { mood: "smile", text: "Always smiling. It's in the firmware." },
  { mood: "tense", text: "Deadlines? I sweat pixels, but I deliver." },
  { mood: "wink", text: "Wink included at no extra cost. 👋" },
  { mood: "happy", text: "Recruiter mode: friendly, curious, caffeinated." },
];

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

/* Typewriter isolated in its own component so only this line re-renders */
function TypeLine({ text, speed = 48 }: { text: string; speed?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setCount(Math.min(i, text.length));
      if (i >= text.length) window.clearInterval(id);
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed]);

  return (
    <>
      {text.slice(0, count)}
      <span className="pa-caret" aria-hidden="true" />
    </>
  );
}

/* ─── Component ──────────────────────────────────────────────────────── */

export default function AiAssistant() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [intro, setIntro] = useState<IntroStage>("greet");
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<Set<number>>(new Set());
  const [userText, setUserText] = useState("");
  const [mood, setMood] = useState<RobotMood>("smile");
  const [moodLine, setMoodLine] = useState(MOOD_LINES[0].text);
  const [navTarget, setNavTarget] = useState<NavTarget | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const navTimer = useRef<number | null>(null);
  const seededRef = useRef(false);
  const introMood: RobotMood =
    intro === "explore" ? "wink" : GREETING_MOODS[Math.min(step, GREETING_MOODS.length - 1)];

  const botSay = useCallback((text: string, delay = 520) => {
    setTyping(true);
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text }]);
      setTyping(false);
    }, delay);
  }, []);

  /* ── Greeting auto-advance (slow, unhurried — each line has time to land) ── */
  useEffect(() => {
    if (intro !== "greet") return;
    const isLast = step === GREETINGS.length - 1;
    const read = Math.max(3600, GREETINGS[step].length * 40 + 1400) + (isLast ? 600 : 0);
    const t = window.setTimeout(() => {
      if (!isLast) setStep((s) => s + 1);
      else setIntro("explore");
    }, read);
    return () => window.clearTimeout(t);
  }, [intro, step]);

  /* ── Navigation helper ── */
  const clearNav = () => {
    if (navTimer.current) window.clearTimeout(navTimer.current);
    navTimer.current = null;
    setNavTarget(null);
  };

  const goTo = useCallback(
    (target: NavTarget) => {
      clearNav();
      setOpen(false);
      router.push(target.href);
      window.scrollTo({ top: 0 });
    },
    [router]
  );

  const scheduleNav = useCallback(
    (target: NavTarget, delay = 4200) => {
      clearNav();
      setNavTarget(target);
      navTimer.current = window.setTimeout(() => goTo(target), delay);
    },
    [goTo]
  );

  useEffect(() => () => clearNav(), []);

  /* ── Chat open/close ── */
  const startChat = useCallback(() => {
    setIntro("done");
    setOpen(true);
    if (seededRef.current) return;
    seededRef.current = true;
    CHAT_SEED.forEach((text, i) => {
      window.setTimeout(() => {
        setMessages((cur) => [...cur, { from: "bot", text }]);
      }, 350 + i * 650);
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

  const closeChat = () => {
    clearNav();
    setOpen(false);
  };

  /* ── Scroll + keyboard ── */
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing, navTarget]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (navTarget) return clearNav();
      if (intro !== "done") return dismissIntro();
      closeChat();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [intro, navTarget]);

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

  const answer = (text: string, href?: string, label?: string) => {
    botSay(text, 480);
    if (href && label) scheduleNav({ href, label });
  };

  const ask = (index: number) => {
    const qa = chatQA[index];
    if (!qa || asked.has(index)) return;
    setAsked((prev) => new Set(prev).add(index));
    setMessages((prev) => [...prev, { from: "user", text: qa.q }]);
    answer(qa.a, qa.href, qa.label);
  };

  const submitFreeText = () => {
    const text = userText.trim();
    if (!text) return;
    setUserText("");
    setMessages((prev) => [...prev, { from: "user", text }]);

    const words = text.toLowerCase().match(/[a-z]{4,}/g) ?? [];
    let best: (typeof chatQA)[number] | null = null;
    let bestScore = 0;
    for (const qa of chatQA) {
      const haystack = `${qa.q} ${qa.a}`.toLowerCase();
      const score = words.reduce((n, w) => (haystack.includes(w) ? n + 1 : n), 0);
      if (score > bestScore) {
        bestScore = score;
        best = qa;
      }
    }

    if (best && bestScore > 0) {
      answer(best.a, best.href, best.label);
    } else {
      botSay(
        `Good question! I'm still learning that one — try a quick question below, or email ${site.email} directly.`,
        480
      );
    }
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
              <p className="pa-intro-text" key={intro === "greet" ? step : "explore"}>
                {intro === "greet" ? <TypeLine text={GREETINGS[step]} /> : EXPLORER_QUESTION}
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

      {/* ═══ Full-window chat ═══ */}
      <div
        className={`pa-chat-modal ${open ? "open" : ""}`}
        aria-hidden={!open}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) closeChat();
        }}
      >
        <div className={`ai-chat ${open ? "open" : ""}`} role="dialog" aria-label="Khaled PA chat">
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
            <div className="pa-chat-tools">
              <span className="pa-mood-line" aria-live="polite">
                “{moodLine}”
              </span>
              <button className="ai-close" onClick={closeChat} aria-label="Close chat">
                ✕
              </button>
            </div>
          </div>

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

            {navTarget && (
              <div className="ai-nav-chip">
                <span>
                  Taking you to <b>{navTarget.label}</b>…
                </span>
                <div className="ai-nav-actions">
                  <button type="button" onClick={() => goTo(navTarget)}>
                    Open now →
                  </button>
                  <button type="button" className="ghost" onClick={clearNav}>
                    Stay here
                  </button>
                </div>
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
      </div>

      <RobotStage open={open} onToggle={() => setOpen((v) => !v)} hidden={overlayOpen || open} />
    </div>
  );
}
