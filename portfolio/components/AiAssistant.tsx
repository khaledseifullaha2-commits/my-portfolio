"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Robot from "./Robot";
import RobotStage from "./RobotStage";
import { chatQA, site } from "@/data/site";

type Msg = { from: "bot" | "user"; text: string };

// ---- Greeting flow ----
const GREETINGS = [
  "Hi there! Hope you're having a good day! 👋",
  "Welcome to Khaled's portfolio! I'm Khaled PA, your personal AI assistant.",
  "Hello! Great to see you here. Let me show you around!",
  "Hey there! Ready to explore Khaled's work? I'm your guide.",
];

const EXPLORER_QUESTIONS = [
  "Would you like to explore who Khaled is?",
  "Do you want to talk to his PA which is me — with a wink and a wave? 👋✨",
  "Shall we dive into Khaled's experience and skills?",
  "Want to check out Khaled's projects? I can guide you!",
];

const JOKE_LINES = [
  "Why did the recruiter bring a ladder to work? To reach the high-level candidates! 🪜",
  "I told Khaled a deadline joke... he said he'd finish it 'real soon' — someday! ⏰",
  "My favorite part of the day? When the coffee's hot and the tasks are few! ☕",
  "Deadline stress? I just float by on mybot-halo! 🌟",
];

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<Set<number>>(new Set());
  const [userText, setUserText] = useState("");
  const [showGreeting, setShowGreeting] = useState(true);
  const [greetIndex, setGreetIndex] = useState(0);
  const [showExplorer, setShowExplorer] = useState(false);
  const [jokeTimer, setJokeTimer] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const botSay = (text: string) => {
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text }]);
      setTyping(false);
    }, 700);
  };

  // Simple pick function
  const pick = (arr: any[]) => arr[Math.floor(Math.random * arr.length)];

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
    const match = chatQA.find((qa) => text.toLowerCase().includes(qa.q.toLowerCase().split(" ")[0]));
    botSay(
      match
        ? match.a
        : `Good question! I'm Khaled PA — try one of the quick questions below, or email ${site.email} directly.`
    );
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ---- Intro flow ----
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

  // ---- Bot stage interaction ----
  const handleExplorerClick = () => {
    setShowExplorer(false);
    setOpen(true);
    botSay(pick(EXPLORER_QUESTIONS));
  };

  const [quip, setQuip] = useState<string | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
    <div className="ai-widget">
      {/* ---- Full-screen greeting overlay ---- */}
      {showGreeting && (
        <div
          className="greeting-overlay"
          onClick={() => {
            setShowGreeting(false);
            setShowExplorer(true);
          }}
        >
          <div className="greeting-content">
            <p className="greeting-text">{GREETINGS[greetIndex]}</p>
            <p className="greeting-sub">I'm Khaled PA — your guide to this portfolio.</p>
            <button className="greeting-start" onClick={() => setShowExplorer(true)}>
              Let's start →
            </button>
          </div>
        </div>
      )}

      {/* ---- Explorer question panel ---- */}
      {showExplorer && (
        <div className="explorer-panel">
          <p className="explorer-question">{pick(EXPLORER_QUESTIONS)}</p>
          <div className="explorer-buttons">
            <button onClick={() => handleExplorerClick()} className="btn-yes">
              Yes, guide me!
            </button>
            <button onClick={() => setShowExplorer(false)} className="btn-no">
              Not now
            </button>
          </div>
        </div>
      )}

      <div className={`ai-chat ${open ? "open" : ""}`} role="dialog" aria-label="AI assistant chat" aria-hidden={!open}>
        <div className="ai-header">
          <div className="ai-header-info">
            <div className="ai-avatar">
              <Robot className="robot-avatar" mood="happy" />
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

        <div className="ai-messages" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="ai-msg bot">{pick(GREETINGS)}</div>
          ) : (
            messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.from}`}>{m.text}</div>
            ))
          )}
          {typing ? (
            <div className="ai-msg bot">
              <span className="ai-typing">
                <span />
                <span />
                <span />
              </span>
            </div>
          ) : null}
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

      <RobotStage open={open} onToggle={() => setOpen((v) => !v)} />
    </div>
  );
}